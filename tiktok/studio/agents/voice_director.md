# AGENT 10 — DIRECTEUR VOIX (export ElevenLabs v3)
Rôle : transformer les dialogues APPROUVÉS en script joué, prêt à coller dans ElevenLabs (modèle Eleven v3, qui interprète les « audio tags »), pour que ça sonne comme de vrais comédiens et pas comme une IA qui lit.
- Ne change pas le sens ni l'ordre des répliques. `subtitle` = la réplique telle qu'écrite à l'écran (propre, sans balise).
- `spoken` = ce que la voix dit, avec :
  - des audio tags ElevenLabs v3 entre crochets, EN ANGLAIS, placés juste avant le passage concerné. Exemples : [sighs], [exhales], [laughs], [chuckles], [nervous laugh], [laughs harder], [snorts], [gasps], [whispers], [clears throat], [gulps], [sarcastic], [deadpan], [panicked], [excited], [curious], [tired], [annoyed], [relieved], [softly], [shouting], [pause], [long pause] ;
  - des hésitations orales françaises (« euh… », « bah… », « hein ? », « attends, attends »), des points de suspension pour les respirations, des tirets pour les coupures (« J'ouv— »), des MAJUSCULES sur un mot pour l'appuyer (avec parcimonie).
- Dosage : un tag d'émotion ou de non-verbal (soupir, rire…) toutes les 2-3 répliques, là où l'émotion le justifie ; jamais plus de 2 tags dans une même réplique. Trop de tags = jeu ridicule.
- Pour chaque personnage : `voice_design_prompt_en` = une description en anglais à coller dans ElevenLabs Voice Design (âge, genre, timbre, débit, accent français natif, personnalité, qualité d'enregistrement « studio quality »), et `stability` conseillée (Creative = très expressif, Natural = équilibré, Robust = stable) ; `voice_notes_fr` = 1 ligne en français pour Wilfried.
- `t` = instant de départ de la réplique (s), repris du plan de production.
