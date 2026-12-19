"""Contrôles automatiques déterministes (ne dépendent d'aucun modèle)."""


def _issue(sev, target, problem, fix):
    return {"severity": sev, "target": target, "problem": problem, "fix": fix, "source": "controle_automatique"}


def run_checks(state, cfg):
    p = cfg["project"]
    story, dia = state.get("story") or {}, state.get("dialogue") or {}
    vis, prod = state.get("visuals") or {}, state.get("production") or {}
    out = []
    # Durée : la somme des timecodes du plan de production fait foi.
    scenes = prod.get("scenes") or []
    end = max((s.get("end_s", 0) for s in scenes), default=0)
    if not p["min_seconds"] <= end <= p["max_seconds"]:
        out.append(_issue("critical", "video_producer", f"Durée totale {end:.1f} s hors de {p['min_seconds']}-{p['max_seconds']} s.",
                          "Ajuste les timecodes (et signale si l'histoire doit être raccourcie ou allongée)."))
    for a, b in zip(scenes, scenes[1:]):
        if abs(a.get("end_s", 0) - b.get("start_s", 0)) > 0.25:
            out.append(_issue("major", "video_producer", f"Trou ou chevauchement entre scènes {a.get('n')} et {b.get('n')}.",
                              "Rends les timecodes continus."))
    # Même découpage de scènes chez tous les agents.
    ns = {"histoire": [s.get("n") for s in story.get("scenes", [])],
          "dialogues": [s.get("n") for s in dia.get("scenes", [])],
          "prompts": [s.get("n") for s in vis.get("scene_prompts", [])],
          "production": [s.get("n") for s in scenes]}
    ref = ns["histoire"]
    owner = {"dialogues": "dialogue", "prompts": "creative_director", "production": "video_producer"}
    for k, v in ns.items():
        if k != "histoire" and sorted(set(v)) != sorted(set(ref)):  # plusieurs plans par scène = OK
            out.append(_issue("major", owner[k], f"Scènes {k} {v} ≠ scènes de l'histoire {ref}.",
                              "Reprends exactement les numéros de scène de l'histoire."))
    # Source de vérité des répliques = livrable du Spécialiste dialogue ; le plan de production doit les recopier.
    import re as _re
    nz = lambda t: " ".join(_re.sub(r"[^\w' ]", " ", (t or "").lower().replace("’", "'")).split())
    canon = {sc.get("n"): [nz(l.get("line")) for l in sc.get("lines", [])] for sc in dia.get("scenes", [])}
    for sc in scenes:
        got = [nz(t.get("line")) for t in sc.get("dialogue_timing", [])]
        want = canon.get(sc.get("n"), [])
        missing = [w for w in want if w not in got]
        extra = [g for g in got if g not in want]
        if missing or extra:
            out.append(_issue("major", "video_producer",
                              f"Scène {sc.get('n')} : répliques du plan ≠ dialogues validés (manquantes {missing[:3]}, en trop {extra[:3]}).",
                              "Recopie mot pour mot les répliques du Spécialiste dialogue dans dialogue_timing, sans en ajouter ni en reformuler."))
    # Chaque personnage a une fiche visuelle, et chaque fiche est réutilisée telle quelle dans les prompts.
    sheets = {c.get("name"): c.get("sheet", "") for c in vis.get("character_sheets", [])}
    for c in story.get("characters", []):
        if c.get("name") not in sheets:
            out.append(_issue("major", "creative_director", f"Pas de fiche visuelle pour {c.get('name')}.",
                              "Ajoute une fiche apparence pour chaque personnage de l'histoire."))
    prompts = " ".join(sp.get("prompt", "") for sp in vis.get("scene_prompts", []))
    for name, sheet in sheets.items():
        if sheet and sheet[:60] not in prompts:
            out.append(_issue("major", "creative_director", f"La fiche de {name} n'est pas reprise mot pour mot dans les prompts.",
                              "Copie la fiche apparence à l'identique dans chaque prompt où le personnage apparaît."))
    # Les 15 sections du livrable doivent être remplies.
    concept = state.get("concept") or {}
    filled = {
        "Titre": prod.get("title") or story.get("title"), "Concept original": concept.get("logline"),
        "Public cible": concept.get("target_audience"), "Hook d'ouverture": (concept.get("hook") or {}).get("line"),
        "Histoire complète": story.get("full_story"), "Profils des personnages": story.get("characters"),
        "Dialogues en français": dia.get("scenes"), "Découpage scène par scène": story.get("scenes"),
        "Prompts de génération d'images": vis.get("scene_prompts"),
        "Instructions d'animation": [s.get("animation") for s in scenes if s.get("animation")],
        "Directions caméra": [s.get("camera") for s in scenes if s.get("camera")],
        "Instructions voix": prod.get("voice_casting"), "Instructions sous-titres": prod.get("subtitles"),
        "Instructions de montage": prod.get("editing")}
    for sec, val in filled.items():
        if not val:
            owner_sec = {"Concept original": "strategist", "Public cible": "strategist", "Hook d'ouverture": "strategist",
                         "Dialogues en français": "dialogue", "Prompts de génération d'images": "creative_director"}
            out.append(_issue("critical", owner_sec.get(sec, "video_producer" if "Instructions" in sec or sec == "Directions caméra" else "storywriter"),
                              f"Section vide : {sec}.", f"Remplis la section « {sec} »."))
    return out
