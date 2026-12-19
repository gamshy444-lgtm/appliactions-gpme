#!/usr/bin/env python3
"""Étape voix (après approbation) : AGENT 10 Directeur voix → script joué → synthèse OmniVoice.

  python3 voice.py runs/<dossier>            # script + audio
  python3 voice.py runs/<dossier> --script   # script seulement
"""
import json
import subprocess
import sys
import tomllib
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from studio import agents as A  # noqa: E402
from studio.llm import ClaudeCLI  # noqa: E402

OMNI_PY = "/tmp/claude-0/s/591739027846/scratchpad/omni/bin/python"


def direct(run_dir, cfg):
    st = json.loads((run_dir / "state.json").read_text())
    prod = st.get("production") or {}
    ctx = {"tache": "Écris le script joué pour OmniVoice.",
           "personnages": [{k: c.get(k) for k in ("name", "age", "trait")} for c in (st.get("story") or {}).get("characters", [])],
           "casting_vocal_du_producteur": prod.get("voice_casting"),
           "dialogues_approuves": st.get("dialogue"),
           "timing": [{"scene": s["n"], "start_s": s["start_s"], "end_s": s["end_s"], "repliques": s.get("dialogue_timing")}
                      for s in prod.get("scenes", [])]}
    r = cfg["runtime"]
    llm = ClaudeCLI(r["cli"], r["timeout_s"], r["retries"])
    data, meta = llm("voice_director", A.system_prompt("voice_director"), json.dumps(ctx, ensure_ascii=False, indent=1),
                     A.schema("voice_director"), cfg["models"].get("voice_director", "sonnet"))
    (run_dir / "voice_script.json").write_text(json.dumps(data, ensure_ascii=False, indent=2))
    export_elevenlabs(run_dir, data, st)
    print(f"✓ voice_director {meta['seconds']} s {meta['cost_usd']:.3f} $ — {len(data['lines'])} répliques")
    return data


def export_elevenlabs(run_dir, vs, st):
    """Fichier prêt à l'emploi pour ElevenLabs v3 : casting + répliques jouées, dans l'ordre."""
    title = (st.get("production") or {}).get("title") or (st.get("story") or {}).get("title", "")
    L = [f"# Voix ElevenLabs — {title}", "",
         "Modèle : **Eleven v3** (indispensable pour les balises entre crochets [sighs], [laughs]…).",
         "Colle chaque réplique `spoken` telle quelle ; la colonne sous-titre est le texte à l'écran.", "",
         "## Casting (Voice Design)"]
    for c in vs["characters"]:
        L += ["", f"### {c['name']} — stabilité conseillée : {c['stability']}", c["voice_notes_fr"], "", "```", c["voice_design_prompt_en"], "```"]
    L += ["", "## Répliques jouées (dans l'ordre)", ""]
    for i, ln in enumerate(vs["lines"], 1):
        L += [f"**{i:02d} · {ln['speaker']}** · scène {ln['scene']} · {ln['t']} s · _{ln['emotion']}_", "```", ln["spoken"], "```",
              f"Sous-titre : {ln['subtitle']}", ""]
    L += ["## Texte par personnage (pour générer d'un bloc)", ""]
    for c in vs["characters"]:
        L += [f"### {c['name']}", "```"] + [ln["spoken"] for ln in vs["lines"] if ln["speaker"] == c["name"]] + ["```", ""]
    (run_dir / "VOIX_ELEVENLABS.md").write_text("\n".join(L))
    print(f"✓ export → {run_dir / 'VOIX_ELEVENLABS.md'}")


if __name__ == "__main__":
    run_dir = Path(sys.argv[1]).resolve()
    cfg = tomllib.loads((HERE / "config" / "studio.toml").read_text())
    direct(run_dir, cfg)
    if "--omnivoice" in sys.argv:  # par défaut : script ElevenLabs seulement, pas de synthèse
        sys.exit(subprocess.call([OMNI_PY, str(HERE / "studio" / "synth.py"), str(run_dir)]))
