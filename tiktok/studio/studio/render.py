"""Assemble le paquet vidéo final (15 sections) à partir de l'état partagé."""
from .schemas import CATEGORIES

LABEL = {"hook": "Hook", "story_coherence": "Cohérence de l'histoire", "dialogue": "Dialogues",
         "character_consistency": "Cohérence des personnages", "visual_quality": "Qualité visuelle",
         "engagement_potential": "Potentiel d'engagement", "production_readiness": "Prêt pour la production"}


def package_md(s):
    c, st, d = s.get("concept") or {}, s.get("story") or {}, s.get("dialogue") or {}
    v, p = s.get("visuals") or {}, s.get("production") or {}
    qc = (s.get("qc_reports") or [{}])[-1]
    status = {"approved": "✅ APPROUVÉ", "rejected": "❌ NON APPROUVÉ", "aborted": "⛔ ARRÊTÉ",
              "budget_exhausted": "⚠️ BUDGET ÉPUISÉ"}.get(s.get("status"), s.get("status"))
    L = [f"# {p.get('title') or st.get('title') or c.get('title', 'Sans titre')}", "",
         f"**Statut : {status}** · {s.get('calls', 0)} appels d'agents · {s.get('cost_usd', 0):.2f} $ · "
         f"{s.get('revision', 0)} cycle(s) de révision · {s.get('qc_rounds', 0)} rejet(s) QC", ""]
    sec = lambda n, t: L.extend(["", f"## {n}. {t}", ""])
    sec(1, "Titre"); L.append(p.get("title") or st.get("title", ""))
    sec(2, "Concept original"); L += [c.get("logline", ""), "", f"Émotion : {c.get('emotion', '')} · Promesse : {c.get('promise', '')}"]
    sec(3, "Public cible"); L.append(c.get("target_audience", ""))
    h = c.get("hook") or {}
    sec(4, "Hook d'ouverture"); L += [f"**Image :** {h.get('visual', '')}", f"**Phrase :** « {h.get('line', '')} »",
                                      f"**Pourquoi :** {h.get('why', '')}", "", "Variantes : " + " / ".join(c.get("hook_variants", []))]
    sec(5, "Histoire complète"); L += [st.get("full_story", ""), "", f"**Indice :** {st.get('clue', '')}",
                                       f"**Twist :** {st.get('twist', '')}", f"**Fin :** {st.get('ending', '')}"]
    sec(6, "Profils des personnages")
    for ch in st.get("characters", []):
        L.append(f"- **{ch['name']}** ({ch['age']}, {ch['role']}) — {ch['trait']}. Veut : {ch['desire']}. Faille : {ch['flaw']}. Look : {ch['look']}")
    for vo in d.get("voices", []):
        L.append(f"  - Voix de {vo['character']} : {vo['voice_style']} ; tics : {vo['tics']}")
    sec(7, "Dialogues en français")
    for sc in d.get("scenes", []):
        L.append(f"**Scène {sc['n']}**")
        L += [f"- **{l['speaker']}** : {l['line']}  _({l['delivery']})_" for l in sc["lines"]]
    sec(8, "Découpage scène par scène")
    L += ["| # | Scène | Décor | Durée | Action | Rôle |", "|---|---|---|---|---|---|"]
    L += [f"| {x['n']} | {x['title']} | {x['setting']} | {x['duration_s']} s | {x['action']} | {x['purpose']} |" for x in st.get("scenes", [])]
    sec(9, "Prompts de génération d'images")
    sb = v.get("style_bible") or {}
    L += [f"**Bible visuelle :** {sb.get('render_style', '')} · palette {', '.join(sb.get('palette', []))} · "
          f"lumière {sb.get('lighting', '')} · caméra {sb.get('camera_default', '')}", ""]
    L += [f"- Fiche **{x['name']}** : `{x['sheet']}`" for x in v.get("character_sheets", [])]
    L += [f"- Décor **{x['name']}** : `{x['sheet']}`" for x in v.get("setting_sheets", [])]
    for x in v.get("scene_prompts", []):
        L += ["", f"**Scène {x['n']}**", "```", x["prompt"], "```", f"Négatif : `{x['negative_prompt']}`"]
    ps = p.get("scenes", [])
    sec(10, "Instructions d'animation"); L += [f"- {x['start_s']}–{x['end_s']} s (sc. {x['n']}) : {x['animation']} · Mouvements : {x['character_motion']}" for x in ps]
    sec(11, "Directions caméra"); L += [f"- Sc. {x['n']} : {x['camera']}" for x in ps]
    sec(12, "Instructions voix"); L += [f"- **{x['character']}** : {x['voice']} — {x['direction']}" for x in p.get("voice_casting", [])]
    L += ["", f"Voix off : {p.get('voice_over', '')}", "", "**Timing des répliques**"]
    for x in ps:
        L += [f"- {t['t']} s · {t['speaker']} : {t['line']}" for t in x.get("dialogue_timing", [])]
    sub = p.get("subtitles") or {}
    sec(13, "Instructions sous-titres"); L += [sub.get("style", "")] + [f"- {r}" for r in sub.get("rules", [])]
    e = p.get("editing") or {}
    sec(14, "Instructions de montage")
    L += [f"- **3 premières secondes :** {e.get('opening_3s', '')}", f"- **Rythme :** {e.get('rhythm', '')}",
          f"- **Transitions :** {e.get('transitions', '')}", f"- **Musique :** {e.get('music', '')}",
          f"- **Fin :** {e.get('ending', '')}"] + [f"- Sc. {x['n']} SFX : {x['sfx']}" for x in ps]
    sec(15, "Rapport qualité final")
    sc = qc.get("scores") or {}
    L += ["| Critère | Note |", "|---|---|"] + [f"| {LABEL[k]} | {sc.get(k, '–')}/10 |" for k in CATEGORIES]
    L += ["", qc.get("report", "")]
    if qc.get("issues"):
        L += ["", "**Problèmes restants :**"] + [f"- [{i['severity']}] ({i['target']}) {i['problem']}" for i in qc["issues"]]
    if s.get("reservations"):
        L += ["", "**Réserves de l'orchestrateur :**"] + [f"- {r}" for r in s["reservations"]]
    L += ["", "### Historique des révisions", ""]
    for cr in s.get("critiques", []):
        L.append(f"- Critique cycle {cr['revision']} : {'PASS' if cr['passed'] else 'FAIL'} — {cr['scores']} — {cr['justification'][:300]}")
    for e2 in s.get("escalations", []):
        L.append(f"- Escalade : {e2['action']} → {e2['applied']} ({e2['justification'][:200]})")
    return "\n".join(L) + "\n"
