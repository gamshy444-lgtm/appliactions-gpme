"""Les 9 agents : prompt système propre + sélection de la partie de l'état utile à chacun."""
import json
from pathlib import Path

from .schemas import BY_AGENT

PROMPTS = Path(__file__).resolve().parent.parent / "agents"
OUTPUT_KEY = {"researcher": "research", "strategist": "concept", "storywriter": "story",
              "dialogue": "dialogue", "creative_director": "visuals", "video_producer": "production"}
DOWNSTREAM = {"researcher": ["strategist"], "strategist": ["storywriter"],
              "storywriter": ["dialogue", "creative_director"], "dialogue": ["video_producer"],
              "creative_director": ["video_producer"], "video_producer": ["critic"]}
TIER = {"researcher": 0, "strategist": 1, "storywriter": 2, "dialogue": 3,
        "creative_director": 3, "video_producer": 4}


def system_prompt(agent):
    return (PROMPTS / "_commun.md").read_text() + "\n\n" + (PROMPTS / f"{agent}.md").read_text()


def _pick(d, *keys):
    d = d or {}
    return {k: d.get(k) for k in keys if k in d}


def _revision_block(state, agent):
    """Retours à traiter + version précédente : l'agent révise au lieu de repartir de zéro."""
    fb = (state.get("active_feedback") or {}).get(agent) or []
    prev = state.get(OUTPUT_KEY[agent])
    if not prev:
        return {}  # première version
    # Retours déjà reçus aux cycles précédents : à NE PAS défaire (évite les régressions).
    past = [{"cycle": c.get("revision"), "probleme": i["problem"], "correction": i["fix"]}
            for c in state.get("critiques", []) for i in c.get("issues", []) if i.get("target") == agent]
    past += [{"cycle": "QC", "probleme": i["problem"], "correction": i["fix"]}
             for r in state.get("qc_reports", []) for i in r.get("issues", []) if i.get("target") == agent]
    base = {"ta_version_precedente": prev, "retours_des_cycles_precedents_a_conserver": past[-8:]}
    if fb:
        return {"MODE": "RÉVISION — corrige chaque point de `retours_a_traiter`, garde ce qui fonctionnait "
                        "et ne défais aucune correction des cycles précédents.", "retours_a_traiter": fb, **base}
    return {"MODE": "MISE À JOUR — l'amont a changé mais aucun nouveau retour ne t'est adressé : pars de ta version "
                    "précédente, aligne-la sur les nouvelles entrées, garde toutes tes corrections passées. Ne repars pas de zéro.",
            **base}


def _messages_to(state, agent):
    return [m for m in state.get("messages", []) if m.get("to") == agent and m.get("type") == "note"][-3:]


def _fmt(state):
    return {"format": "vertical 9:16, français, 45 à 60 secondes", "objectif_du_compte": state.get("objective")}


def context(agent, state, cfg):
    """Ce que chaque agent reçoit — uniquement ce qui sert son rôle."""
    q = cfg["quality"]
    if agent == "researcher":
        c = {"tache": "Produis le brief de recherche.", "consigne_utilisateur": state.get("brief"), **_fmt(state)}
    elif agent == "strategist":
        c = {"tache": "Développe le concept de la vidéo.", "consigne_utilisateur": state.get("brief"),
             "brief_de_recherche": state.get("research"), **_fmt(state)}
    elif agent == "storywriter":
        c = {"tache": "Écris l'histoire complète découpée en scènes.", "concept_valide": state.get("concept"),
             "notes_des_autres_agents": _messages_to(state, "storywriter"), **_fmt(state)}
    elif agent == "dialogue":
        story = state.get("story") or {}
        c = {"tache": "Écris les dialogues définitifs, scène par scène (mêmes numéros de scène).",
             "concept": _pick(state.get("concept"), "title", "target_audience", "emotion", "hook"),
             "personnages": story.get("characters"),
             "scenes": [_pick(s, "n", "duration_s", "action", "raw_dialogue", "purpose") for s in story.get("scenes", [])],
             "twist": story.get("twist")}
    elif agent == "creative_director":
        story = state.get("story") or {}
        c = {"tache": "Écris la bible visuelle et un prompt d'image par scène (mêmes numéros de scène).",
             "concept": _pick(state.get("concept"), "title", "emotion", "settings", "hook"),
             "personnages": story.get("characters"), "decors": story.get("settings"),
             "scenes": [_pick(s, "n", "setting", "action", "duration_s") for s in story.get("scenes", [])]}
    elif agent == "video_producer":
        story, vis = state.get("story") or {}, state.get("visuals") or {}
        c = {"tache": f"Écris le plan de production complet. Durée totale obligatoire : {cfg['project']['min_seconds']}-{cfg['project']['max_seconds']} s.",
             "hook": (state.get("concept") or {}).get("hook"),
             "scenes": [_pick(s, "n", "title", "setting", "duration_s", "action") for s in story.get("scenes", [])],
             "personnages": [_pick(p, "name", "age", "trait") for p in story.get("characters", [])],
             "dialogues": state.get("dialogue"),
             "visuels": {"style_bible": vis.get("style_bible"), "scene_prompts": vis.get("scene_prompts")}}
    elif agent == "critic":
        prev = state.get("critiques", [])
        c = {"tache": f"Évalue le paquet complet (cycle de révision {state.get('revision', 0)}/{q['max_revisions']}). "
                      f"Seuil : chaque note >= {q['min_score']} et aucun problème critique.",
             "paquet": _package(state),
             "tes_retours_precedents": [{"cycle": p["revision"], "issues": p["issues"]} for p in prev[-2:]],
             "rejets_qc_precedents": [r["issues"] for r in state.get("qc_reports", [])[-1:]],
             **_fmt(state)}
    elif agent == "quality_control":
        c = {"tache": "Contrôle final avant publication.", "paquet": _package(state),
             "controles_automatiques": state.get("checks", []),
             "derniere_critique": (state.get("critiques") or [{}])[-1].get("scores"),
             "sections_requises": SECTIONS, **_fmt(state)}
    elif agent == "orchestrator":
        c = state.get("escalation_ctx", {})
    else:
        raise KeyError(agent)
    if agent in OUTPUT_KEY:
        c.update(_revision_block(state, agent))
    return json.dumps(c, ensure_ascii=False, indent=1)


SECTIONS = ["Titre", "Concept original", "Public cible", "Hook d'ouverture", "Histoire complète",
            "Profils des personnages", "Dialogues en français", "Découpage scène par scène",
            "Prompts de génération d'images", "Instructions d'animation", "Directions caméra",
            "Instructions voix", "Instructions sous-titres", "Instructions de montage", "Rapport qualité final"]


def _package(state):
    return {k: state.get(k) for k in ("concept", "story", "dialogue", "visuals", "production")}


def schema(agent):
    return BY_AGENT[agent]
