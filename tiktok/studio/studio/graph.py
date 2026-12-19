"""Graphe orienté des agents (LangGraph).

ORCHESTRATOR ─► RESEARCHER ─► STRATEGIST ─► STORYWRITER ─┬─► DIALOGUE ──────────┬─► VIDEO PRODUCER ─► CRITIC
                                                          └─► CREATIVE DIRECTOR ─┘                       │
        ┌──────────────── score < 8 ou problème critique (≤ 3 cycles) ◄──────────────────────────────────┤
        ▼                                                                                                 │ tout ≥ 8
  FEEDBACK ROUTER ─► agent responsable le plus en amont (+ tout l'aval se recalcule)                      ▼
        ▲                                                                                         QUALITY CONTROL
        └──────────── rejet QC (≤ 2) ◄───────────────────────────────────────────────────────────────────┤ approuvé
  ORCHESTRATOR (escalade) ◄── cycles épuisés / rejet final                                               ▼
                                                                                                     FINALIZE
"""
import json
import time

from langgraph.graph import END, START, StateGraph

from . import agents as A
from .checks import run_checks
from .schemas import CATEGORIES
from .state import StudioState


class Studio:
    def __init__(self, cfg, llm, log=print):
        self.cfg, self.llm, self.log = cfg, llm, log
        self.q = cfg["quality"]

    # ---------- appel générique d'un agent ----------
    def _call(self, agent, state):
        tools = self.cfg.get("tools", {}).get(agent, [])
        model = self.cfg["models"][agent]
        self.log(f"→ {agent} ({model}){' [révision]' if (state.get('active_feedback') or {}).get(agent) else ''}")
        data, meta = self.llm(agent, A.system_prompt(agent), A.context(agent, state, self.cfg),
                              A.schema(agent), model, tools)
        self.log(f"  ✓ {agent} {meta.get('seconds', 0)} s, {meta.get('cost_usd', 0):.3f} $")
        return data, meta

    def _over_budget(self, state):
        return state.get("calls", 0) >= self.cfg["runtime"]["max_agent_calls"]

    # ---------- nœuds ----------
    def orchestrator_start(self, state):
        return {"status": "running", "revision": 0, "qc_rounds": 0, "bonus_cycle_used": False,
                "active_feedback": {}, "calls": 0, "cost_usd": 0.0,
                "objective": state.get("objective") or self.cfg["project"]["objective"],
                "messages": [{"from": "orchestrator", "to": "researcher", "type": "assignment",
                              "content": f"Nouvelle vidéo. Consigne : {state.get('brief') or 'libre'}", "t": time.time()}]}

    def make_worker(self, agent):
        def node(state):
            data, meta = self._call(agent, state)
            n = sum(1 for v in state.get("versions", []) if v["agent"] == agent) + 1
            msgs = [{"from": agent, "to": d, "type": "deliverable", "content": f"{A.OUTPUT_KEY[agent]} v{n}",
                     "t": time.time()} for d in A.DOWNSTREAM[agent]]
            if agent == "dialogue" and data.get("notes_for_storywriter", "").strip():
                msgs.append({"from": "dialogue", "to": "storywriter", "type": "note",
                             "content": data["notes_for_storywriter"], "t": time.time()})
            # active_feedback n'est écrit que par le routeur (les branches parallèles ne s'y marchent pas dessus)
            return {A.OUTPUT_KEY[agent]: data, "messages": msgs, "calls": 1, "cost_usd": meta.get("cost_usd", 0.0),
                    "versions": [{"agent": agent, "version": n, "revision": state.get("revision", 0),
                                  "meta": meta, "output": data}]}
        node.__name__ = agent
        return node

    def _passes(self, scores, issues):
        low = {c: s for c, s in scores.items() if s < self.q["min_score"]}
        crit = [i for i in issues if i["severity"] == "critical"]
        return not low and not crit, low, crit

    def critic(self, state):
        data, meta = self._call("critic", state)
        ok, low, crit = self._passes(data["scores"], data["issues"])
        if data["verdict"] == "pass" and not ok:
            data["justification"] += f" [Verdict corrigé par l'orchestrateur : notes < {self.q['min_score']} {low} / critiques {len(crit)}]"
        passed = ok and data["verdict"] == "pass"
        rev = state.get("revision", 0)
        if passed:
            nxt = "quality_control"
        elif self._over_budget(state):
            nxt = "finalize"
        elif rev < self.q["max_revisions"]:
            nxt = "feedback_router"
        else:
            nxt = "orchestrator_escalate"
        self.log(f"  CRITIQUE cycle {rev} : {'PASS' if passed else 'FAIL'} {data['scores']} → {nxt}")
        return {"critiques": [{**data, "revision": rev, "passed": passed}], "calls": 1,
                "cost_usd": meta.get("cost_usd", 0.0), "route": {"from": "critic", "next": nxt},
                "messages": [{"from": "critic", "to": i["target"], "type": "feedback", "content": i["fix"],
                              "t": time.time()} for i in data["issues"]],
                "status": "budget_exhausted" if nxt == "finalize" else state.get("status", "running")}

    def feedback_router(self, state):
        """Regroupe les retours par agent et choisit qui relancer (le plus en amont ; l'aval suit par les arêtes)."""
        src = state["route"]["from"]
        if src == "critic":
            issues = state["critiques"][-1]["issues"]
        elif src == "quality_control":
            issues = state["qc_reports"][-1]["issues"]
        else:  # orchestrator
            e = state["escalations"][-1]
            # La consigne de synthèse va à l'agent ciblé ET à tout son aval (sinon l'aval ne la voit pas).
            todo, seen = [e["target"]], []
            while todo:
                a = todo.pop(0)
                if a in A.TIER and a not in seen:
                    seen.append(a); todo += A.DOWNSTREAM.get(a, [])
            issues = [{"severity": "critical", "target": a, "problem": "Consigne de synthèse de l'orchestrateur (escalade)",
                       "fix": e["instruction"]} for a in seen]
        fb = {}
        for i in sorted(issues, key=lambda i: ["critical", "major", "minor"].index(i["severity"])):
            fb.setdefault(i["target"], []).append({k: i[k] for k in ("severity", "problem", "fix")})
        if not fb:  # échec sans problème listé : on renvoie les notes basses au producteur
            fb = {"video_producer": [{"severity": "major", "problem": "Notes sous le seuil sans détail.",
                                      "fix": "Renforce le rythme, le hook et la précision du plan de production."}]}
        top = min(A.TIER[t] for t in fb)
        nxt = sorted(t for t in fb if A.TIER[t] == top)
        self.log(f"  ROUTEUR ({src}) → {nxt}  | retours pour {list(fb)}")
        return {"active_feedback": fb, "route": {"from": "feedback_router", "next": nxt},
                "revision": state.get("revision", 0) + (1 if src == "critic" else 0),
                "messages": [{"from": "feedback_router", "to": t, "type": "revision_request",
                              "content": f"{len(v)} point(s) à corriger", "t": time.time()} for t, v in fb.items()]}

    def quality_control(self, state):
        checks = run_checks(state, self.cfg)
        data, meta = self._call("quality_control", {**state, "checks": checks})
        issues = data["issues"] + checks
        ok, low, crit = self._passes(data["scores"], issues)
        sections_ok = all(s["ok"] for s in data["sections_check"])
        approved = ok and sections_ok and data["approved"]
        rounds = state.get("qc_rounds", 0) + (0 if approved else 1)
        if approved:
            nxt = "finalize"
        elif self._over_budget(state):
            nxt = "finalize"
        elif rounds < self.q["max_qc_rounds"]:
            nxt = "feedback_router"
        else:
            nxt = "orchestrator_escalate"
        self.log(f"  QC : {'APPROUVÉ' if approved else 'REJETÉ'} {data['scores']} auto={len(checks)} → {nxt}")
        return {"qc_reports": [{**data, "issues": issues, "approved_final": approved, "round": rounds}],
                "checks": checks, "qc_rounds": rounds, "calls": 1, "cost_usd": meta.get("cost_usd", 0.0),
                "route": {"from": "quality_control", "next": nxt}, "final_scores": data["scores"],
                "status": "approved" if approved else state.get("status", "running")}

    def orchestrator_escalate(self, state):
        src = state["route"]["from"]
        last = (state["critiques"] if src == "critic" else state["qc_reports"])[-1]
        ctx = {"raison": "cycles de révision épuisés" if src == "critic" else "rejet du contrôle qualité",
               "problemes_non_resolus": last["issues"], "notes": last["scores"],
               "historique_notes": [c["scores"] for c in state.get("critiques", [])],
               "cycle_bonus_deja_utilise": state.get("bonus_cycle_used", False),
               "appels_restants": self.cfg["runtime"]["max_agent_calls"] - state.get("calls", 0)}
        data, meta = self._call("orchestrator", {**state, "escalation_ctx": ctx})
        act = data["action"]
        if act == "reroute" and (state.get("bonus_cycle_used") or data["target"] == "none" or self._over_budget(state)):
            act = "accept_with_reservations"
        upd = {"escalations": [{**data, "applied": act, "from": src}], "calls": 1, "cost_usd": meta.get("cost_usd", 0.0)}
        if act == "reroute":
            upd.update(bonus_cycle_used=True, route={"from": "orchestrator", "next": "feedback_router"})
        elif act == "accept_with_reservations":
            upd["reservations"] = [i["problem"] for i in last["issues"]]
            upd["route"] = {"from": "orchestrator", "next": "quality_control" if src == "critic" else "finalize"}
        else:
            upd.update(status="aborted", route={"from": "orchestrator", "next": "finalize"})
        self.log(f"  ORCHESTRATEUR : {data['action']} → appliqué {act} ({data['justification'][:120]})")
        return upd

    def finalize(self, state):
        st = state.get("status", "running")
        if st == "running":
            st = "rejected"
        return {"status": st, "messages": [{"from": "orchestrator", "to": "user", "type": "delivery",
                                            "content": f"Statut final : {st}", "t": time.time()}]}

    # ---------- construction du graphe ----------
    def build(self):
        g = StateGraph(StudioState)
        g.add_node("orchestrator_start", self.orchestrator_start)
        for a in A.OUTPUT_KEY:
            g.add_node(a, self.make_worker(a))
        for name in ("critic", "feedback_router", "quality_control", "orchestrator_escalate", "finalize"):
            g.add_node(name, getattr(self, name))
        g.add_edge(START, "orchestrator_start")
        g.add_edge("orchestrator_start", "researcher")
        for src, dsts in A.DOWNSTREAM.items():   # flux de production (parallèle après le scénariste)
            for d in dsts:
                g.add_edge(src, d)
        route = lambda s: s["route"]["next"]
        g.add_conditional_edges("critic", route, ["quality_control", "feedback_router", "orchestrator_escalate", "finalize"])
        g.add_conditional_edges("feedback_router", route, list(A.OUTPUT_KEY))
        g.add_conditional_edges("quality_control", route, ["finalize", "feedback_router", "orchestrator_escalate"])
        g.add_conditional_edges("orchestrator_escalate", route, ["feedback_router", "quality_control", "finalize"])
        g.add_edge("finalize", END)
        return g.compile()


def mermaid(cfg=None):
    from .llm import ClaudeCLI  # noqa: F401  (pas d'appel)
    return Studio(cfg or {"quality": {}, "runtime": {}}, llm=None).build().get_graph().draw_mermaid()


def summary_scores(state):
    s = state.get("final_scores") or (state.get("critiques") or [{}])[-1].get("scores") or {}
    return {c: s.get(c) for c in CATEGORIES}


def dumps(x):
    return json.dumps(x, ensure_ascii=False, indent=2, default=str)
