"""Tests du routage du graphe avec un faux modèle (aucun appel réseau).

Ils vérifient la mécanique (parallélisme, boucles, limites, escalade), pas la qualité créative :
celle-ci se teste avec un vrai lancement (voir README).
"""
import sys
import tomllib
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(HERE))
from run import run  # noqa: E402
from studio.schemas import CATEGORIES  # noqa: E402

CFG = tomllib.loads((HERE / "config" / "studio.toml").read_text())
SHEET = "a 30-year-old woman with short curly red hair, round glasses, yellow raincoat"


def scores(v):
    return {c: v for c in CATEGORIES}


def worker_output(agent):
    scenes = range(1, 7)
    return {
        "researcher": {"formats": [{"name": "f", "why_it_works": "w", "structure": "s"}],
                       "audience": {"core": "18-25", "interests": ["x"], "emotional_triggers": ["y"]},
                       "trends": ["t"], "recommendations": ["r"], "pitfalls": ["p"], "sources": [],
                       "confidence_note": "test", "changelog": []},
        "strategist": {"title": "T", "logline": "L", "target_audience": "18-25", "emotion": "e", "promise": "p",
                       "hook": {"visual": "v", "line": "l", "why": "w"}, "hook_variants": ["a", "b"],
                       "twist_idea": "t", "settings": ["s"], "rejected_ideas": [], "changelog": []},
        "storywriter": {"title": "T", "characters": [{"name": "Lou", "age": "30", "role": "r", "trait": "t",
                                                      "desire": "d", "flaw": "f", "look": "l"}],
                        "settings": [{"name": "s", "description": "d"}],
                        "scenes": [{"n": n, "title": "t", "setting": "s", "duration_s": 9, "action": "a",
                                    "raw_dialogue": [{"speaker": "Lou", "line": "x"}], "purpose": "p"} for n in scenes],
                        "clue": "c", "twist": "t", "ending": "e", "full_story": "histoire", "total_duration_s": 54,
                        "changelog": []},
        "dialogue": {"voices": [{"character": "Lou", "voice_style": "v", "tics": "t"}],
                     "scenes": [{"n": n, "lines": [{"speaker": "Lou", "line": "Salut.", "delivery": "d"}]} for n in scenes],
                     "notes_for_storywriter": "", "changelog": []},
        "creative_director": {"style_bible": {"render_style": "3d", "palette": ["red"], "lighting": "l", "camera_default": "c"},
                              "character_sheets": [{"name": "Lou", "sheet": SHEET}],
                              "setting_sheets": [{"name": "s", "sheet": "x"}],
                              "scene_prompts": [{"n": n, "prompt": f"{SHEET}, scene {n}", "negative_prompt": "blur"} for n in scenes],
                              "changelog": []},
        "video_producer": {"title": "T", "total_duration_s": 54,
                           "scenes": [{"n": n, "start_s": (n - 1) * 9, "end_s": n * 9, "camera": "c", "character_motion": "m",
                                       "animation": "a", "dialogue_timing": [{"t": (n - 1) * 9, "speaker": "Lou", "line": "Salut."}],
                                       "sfx": "s"} for n in scenes],
                           "voice_casting": [{"character": "Lou", "voice": "v", "direction": "d"}], "voice_over": "none",
                           "subtitles": {"style": "s", "rules": ["r"]},
                           "editing": {"rhythm": "r", "transitions": "t", "music": "m", "opening_3s": "o", "ending": "e"},
                           "changelog": []},
    }[agent]


class FakeLLM:
    """critic_script / qc_script : liste de (verdict, note, cible) consommés dans l'ordre."""

    def __init__(self, critic_script, qc_script, escalation="accept_with_reservations"):
        self.critic_script, self.qc_script, self.escalation = list(critic_script), list(qc_script), escalation
        self.calls = []

    def __call__(self, agent, system, user, schema, model, tools=()):
        self.calls.append((agent, "RÉVISION" in user))
        meta = {"cost_usd": 0.0, "seconds": 0}
        if agent == "critic":
            v, s, tgt = self.critic_script.pop(0)
            issues = [] if v == "pass" else [{"severity": "major", "target": tgt, "problem": "faible", "fix": "corrige"}]
            return {"scores": scores(s), "issues": issues, "previous_feedback_check": [], "verdict": v,
                    "justification": "test"}, meta
        if agent == "quality_control":
            ok, tgt = self.qc_script.pop(0)
            issues = [] if ok else [{"severity": "critical", "target": tgt, "problem": "qc", "fix": "corrige"}]
            return {"scores": scores(9 if ok else 6), "sections_check": [{"section": "all", "ok": True, "comment": ""}],
                    "issues": issues, "approved": ok, "report": "rapport"}, meta
        if agent == "orchestrator":
            return {"action": self.escalation, "target": "storywriter", "instruction": "simplifie",
                    "justification": "test"}, meta
        return worker_output(agent), meta


def go(tmp_path, llm):
    return run("test", CFG, llm, tmp_path, log=lambda m: None), [a for a, _ in llm.calls]


def test_happy_path_parallel_and_approved(tmp_path):
    llm = FakeLLM([("pass", 9, None)], [(True, None)])
    final, calls = go(tmp_path, llm)
    assert final["status"] == "approved"
    assert calls[:3] == ["researcher", "strategist", "storywriter"]
    assert set(calls[3:5]) == {"dialogue", "creative_director"}          # branche parallèle
    assert calls[5:] == ["video_producer", "critic", "quality_control"]
    assert (tmp_path / "PACKAGE.md").read_text().count("\n## ") == 15  # 15 sections


def test_feedback_routes_to_responsible_agent_only(tmp_path):
    llm = FakeLLM([("fail", 6, "dialogue"), ("pass", 9, None)], [(True, None)])
    final, calls = go(tmp_path, llm)
    after = calls[calls.index("critic") + 1:]
    assert after[:3] == ["dialogue", "video_producer", "critic"]      # seul le dialogue + l'aval
    assert "creative_director" not in after and "storywriter" not in after
    assert ("dialogue", True) in llm.calls                             # reçu en mode RÉVISION
    assert final["revision"] == 1 and final["status"] == "approved"


def test_upstream_target_reruns_whole_downstream(tmp_path):
    llm = FakeLLM([("fail", 5, "storywriter"), ("pass", 9, None)], [(True, None)])
    final, calls = go(tmp_path, llm)
    after = calls[calls.index("critic") + 1:]
    assert after[0] == "storywriter" and set(after[1:3]) == {"dialogue", "creative_director"}
    assert final["status"] == "approved"


def test_verdict_pass_with_low_score_is_overridden(tmp_path):
    llm = FakeLLM([("pass", 7, None), ("pass", 9, None)], [(True, None)])
    final, _ = go(tmp_path, llm)
    assert final["critiques"][0]["passed"] is False and final["revision"] == 1


def test_max_three_revisions_then_escalation(tmp_path):
    llm = FakeLLM([("fail", 5, "video_producer")] * 6, [(False, "video_producer")] * 2)
    final, calls = go(tmp_path, llm)
    assert calls[:calls.index("orchestrator")].count("critic") == 4   # initial + 3 révisions, puis escalade
    assert final["revision"] == 3                                      # jamais plus de 3 cycles Critique
    assert final["qc_rounds"] == 2 and calls.count("orchestrator") >= 2
    assert final["escalations"][0]["applied"] == "accept_with_reservations"
    assert final["status"] == "rejected" and final["reservations"]


def test_orchestrator_bonus_reroute_only_once(tmp_path):
    llm = FakeLLM([("fail", 5, "dialogue")] * 5 + [("pass", 9, None)], [(True, None)], escalation="reroute")
    final, calls = go(tmp_path, llm)
    assert [e["applied"] for e in final["escalations"]] == ["reroute", "accept_with_reservations"]


def test_qc_rejection_loops_back_then_approves(tmp_path):
    llm = FakeLLM([("pass", 9, None), ("pass", 9, None)], [(False, "creative_director"), (True, None)])
    final, calls = go(tmp_path, llm)
    i = calls.index("quality_control")
    assert calls[i + 1:i + 4] == ["creative_director", "video_producer", "critic"]
    assert final["status"] == "approved" and final["qc_rounds"] == 1


def test_budget_stops_the_graph(tmp_path):
    cfg = {**CFG, "runtime": {**CFG["runtime"], "max_agent_calls": 9}}
    llm = FakeLLM([("fail", 5, "dialogue")] * 10, [(True, None)])
    final = run("test", cfg, llm, tmp_path, log=lambda m: None)
    assert final["status"] == "budget_exhausted" and final["calls"] <= 10


def test_agent_failure_is_reported(tmp_path):
    from studio.llm import AgentError

    def broken(agent, *a, **k):
        raise AgentError("panne simulée")
    final = run("test", CFG, broken, tmp_path, log=lambda m: None)
    assert final["status"] == "error" and (tmp_path / "state.json").exists()


# ---- non-régression des bugs trouvés par l'essai réel essai_01 ----

def test_rerun_without_feedback_keeps_previous_version(tmp_path):
    """Bug 1 : un agent relancé par l'amont, sans retour propre, repartait de zéro."""
    llm = FakeLLM([("fail", 5, "storywriter"), ("pass", 9, None)], [(True, None)])
    seen = []
    orig = llm.__call__

    def spy(agent, system, user, *a, **k):
        seen.append((agent, "MISE À JOUR" in user, "ta_version_precedente" in user))
        return orig(agent, system, user, *a, **k)
    llm.__call__ = spy
    run("test", CFG, spy, tmp_path, log=lambda m: None)
    reruns = [s for s in seen if s[0] == "dialogue"][1:]
    assert reruns and all(upd and prev for _, upd, prev in reruns)


def test_orchestrator_instruction_reaches_downstream(tmp_path):
    """Bug 2 : la consigne de l'orchestrateur n'allait qu'à l'agent ciblé."""
    llm = FakeLLM([("fail", 5, "dialogue")] * 4 + [("pass", 9, None)], [(True, None)], escalation="reroute")
    final, _ = go(tmp_path, llm)
    import json
    routers = [json.loads(l)["update"] for l in open(tmp_path / "events.jsonl") if json.loads(l)["node"] == "feedback_router"]
    bonus = routers[-1]["active_feedback"]
    assert set(bonus) == {"storywriter", "dialogue", "creative_director", "video_producer"}


def test_producer_must_copy_canonical_lines():
    """Bug 3 : pas de source de vérité unique pour les répliques."""
    from studio.checks import run_checks
    st = {k: worker_output(a) for k, a in [("story", "storywriter"), ("dialogue", "dialogue"),
                                           ("visuals", "creative_director"), ("production", "video_producer")]}
    st["concept"] = worker_output("strategist")
    assert not [i for i in run_checks(st, CFG) if "répliques du plan" in i["problem"]]
    st["production"]["scenes"][1]["dialogue_timing"][0]["line"] = "Salut toi, reformulé."
    bad = [i for i in run_checks(st, CFG) if "répliques du plan" in i["problem"]]
    assert len(bad) == 1 and bad[0]["target"] == "video_producer"
