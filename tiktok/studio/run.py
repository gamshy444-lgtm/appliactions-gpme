#!/usr/bin/env python3
"""Lance le studio multi-agents.

  python3 run.py --brief "une histoire avec un chat qui ment"      # production réelle (agents = appels claude -p)
  python3 run.py --graph                                            # affiche le graphe (Mermaid)
"""
import argparse
import json
import sys
import time
import tomllib
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from studio.graph import Studio, dumps  # noqa: E402
from studio.llm import AgentError, ClaudeCLI  # noqa: E402
from studio.render import package_md  # noqa: E402


def load_cfg(path):
    return tomllib.loads(Path(path).read_text())


def run(brief, cfg, llm, out_dir, log=print):
    out_dir.mkdir(parents=True, exist_ok=True)
    logf = open(out_dir / "run.log", "a")

    def L(msg):
        line = f"{time.strftime('%H:%M:%S')} {msg}"
        log(line); logf.write(line + "\n"); logf.flush()

    studio = Studio(cfg, llm, log=L)
    app = studio.build()
    state = {"brief": brief, "objective": cfg["project"]["objective"]}
    events = open(out_dir / "events.jsonl", "a")
    final = None
    try:
        for mode, chunk in app.stream(state, {"recursion_limit": cfg["runtime"]["recursion_limit"]},
                                      stream_mode=["updates", "values"]):
            if mode == "updates":
                for node, upd in chunk.items():
                    events.write(json.dumps({"t": time.time(), "node": node, "update": upd}, ensure_ascii=False, default=str) + "\n")
                events.flush()
            else:
                final = chunk
                (out_dir / "state.json").write_text(dumps(final))   # sauvegarde à chaque étape
    except AgentError as e:
        L(f"ERREUR AGENT : {e}")
        final = {**(final or {}), "status": "error", "error": str(e)}
    (out_dir / "state.json").write_text(dumps(final))
    (out_dir / "PACKAGE.md").write_text(package_md(final))
    L(f"FIN : statut={final.get('status')} appels={final.get('calls')} coût={final.get('cost_usd', 0):.2f} $ → {out_dir / 'PACKAGE.md'}")
    return final


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--brief", default="", help="thème ou consigne pour la vidéo (vide = libre)")
    ap.add_argument("--config", default=str(HERE / "config" / "studio.toml"))
    ap.add_argument("--out", default=None, help="dossier de sortie (défaut runs/<horodatage>)")
    ap.add_argument("--graph", action="store_true", help="affiche le graphe en Mermaid et quitte")
    a = ap.parse_args()
    cfg = load_cfg(a.config)
    if a.graph:
        print(Studio(cfg, llm=None).build().get_graph().draw_mermaid()); return
    r = cfg["runtime"]
    out = Path(a.out) if a.out else HERE / "runs" / time.strftime("%Y%m%d-%H%M%S")
    final = run(a.brief, cfg, ClaudeCLI(r["cli"], r["timeout_s"], r["retries"]), out)
    sys.exit(0 if final.get("status") == "approved" else 2)


if __name__ == "__main__":
    main()
