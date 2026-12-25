# Direction visuelle — « Dans ma ville… » 3D Baddies France (25/12)

## Ce que notre moteur sait faire aujourd'hui (pour ne rien promettre de faux)
| Demandé | Chez nous | Statut |
|---|---|---|
| Close-up, medium, wide, dolly-in/out | caméras `on` (sur un perso) et `pos/pos2` (glissement) | ✅ |
| Snap zoom, zoom rapide sur réaction | push-in rapide + `shake` | ✅ |
| Hard cut, reaction cut, jump cut | coupe franche entre plans | ✅ |
| Flash / bass hit | `flash` + `hit` | ✅ |
| Over-the-shoulder | caméra placée derrière un perso | ✅ (à régler plan par plan) |
| Tracking (suivre un perso qui marche) | `walk` + caméra `follow` | ✅ |
| **Whip pan / motion blur / speed ramp** | n'existe pas encore | ❌ **à créer** (flou directionnel sur 6 images) |
| **Object wipe / doorway** | n'existe pas | ❌ à créer plus tard (pas prioritaire) |
| **Lip sync précis** | la bouche s'ouvre/ferme quand le perso parle, pas de phonèmes | ⚠️ basique |
| Expressions | normal, triste (`sad`), énervée (`angryTex`), hochement, tête penchée | ⚠️ limité (pas de choc/rire) |
| Bruitages | whoosh, hit, boom, record scratch, pop, notif, rires foule, huées, riser, porte qui claque, caisse, shutter | ✅ — **manquent** : boing cartoon, pas (footsteps), sting dramatique |
| Musique | instrumentaux originaux faits maison (pas de musique protégée) | ✅ |
| Cheveux lisses, polo, jean déchiré, sneakers montantes (style 2017) | n'existent pas encore | ❌ à créer |

**Adaptation** : le prompt cite des quartiers américains ; notre univers est français → **cité française** (bâtiments, parking, grec, salle des fêtes, chambre, hall d'immeuble), comme le demande le master prompt n°2.

## Direction artistique globale
- **Identité** : « baddie 2017 dans une cité française en Roblox de luxe » — persos cubiques très brillants, décors propres et colorés, néons roses.
- **Palette** : fuchsia #e0408a (Cookie) · bleu roi #1f4fd8 · rose bébé #ff9ec8 (Kenza) · lilas #b89ae8 (Sabrina) · or #e8c27a (bijoux, textes) · nuit violette #1a0f2e (scènes du soir).
- **Lumière** : jour = soleil chaud et doux ; intérieur = lumière chaude + reflets ; soir = néons et bloom léger.
- **Textes** : hook en carte noire bord rose/or ; « stamps » jaunes ou rouges ; sous-titres mot à mot.
- **Continuité** : une tenue par perso et par épisode, définie une seule fois dans `ep.js` → elle ne peut pas changer entre deux plans.

## Décors (existants ✅ / à créer 🆕)
- ✅ **Cité de jour** : façade avec voisins aux fenêtres, arbres, voitures garées.
- ✅ **Chambre de Cookie** : murs moulurés, lit, coiffeuse, téléphone.
- ✅ **Salle des fêtes** : arche de ballons, néon prénom, rideau lumineux, invités.
- ✅ **Parking** : bitume, places peintes, voitures.
- ✅ **Fenêtre de nuit** (persos au téléphone).
- 🆕 **Le grec** (script 1) : comptoir inox, broche qui tourne, menu lumineux « GREC · FRITES · SAMOURAÏ », tabourets hauts, néon « OUVERT ».
- 🆕 **Tonton Momo en Clio** (script 2) : petite voiture grise en double file, warnings orange qui clignotent.
- 🆕 **Chambre de Shaïna** (script 3) : ring light, mur de LED violettes, téléphone sur trépied, linge qui sèche.

---

## STORYBOARD 1 — « La millionnaire en 4 fois » (~50 s)
Musique : trap légère et rebondie à 140 BPM, **-18 dB** sous la voix, coupée net à 40 s (silence avant la punchline), reprise sur « sans frais ».

| # | Durée | Décor | Persos | Action | Angle | Mouvement | Transition entrante | Bruitage | Musique | Dialogue | Expression |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0-3 s | Cité, devant l'immeuble | Lina | Pose ses lunettes sur la tête, ralenti | Plan moyen contre-plongée | Dolly-in rapide | — (ouverture) | bass hit sur « millionnaire » | démarre fort | COOKIE (off) : « Dans ma ville, y a une meuf, elle dit qu'elle est millionnaire… » | Lina sûre d'elle, menton haut |
| 2 | 3-5 s | Idem | Lina | Gros plan sur son téléphone « fissuré » | Très gros plan | Snap zoom | **Snap zoom** | pop | continue | « …son téléphone, il est encore en paiement en quatre fois. » | — |
| 3 | 5-10 s | Salle des fêtes (anniv Kenza) | Lina, Kenza, invités | Lina entre, sac « de luxe », la foule se retourne | Large | Travelling qui suit Lina | Hard cut | porte qui claque à l'entrée + « ooooh » foule | baisse à -22 dB | « Lina. Elle débarque à l'anniv de Kenza avec son sac de luxe. Enfin… de "luxe". » | Kenza bouche ouverte |
| 4 | 10-13 s | Idem | Lina | Lève la main, fait la star | Plan moyen | Léger push-in | Reaction cut | — | — | LINA : « Les filles, je peux pas rester longtemps, mon chauffeur m'attend. » | Lina regard en l'air, snob |
| 5 | 13-16 s | Idem | Cookie | Mange une part de gâteau, regard caméra | Gros plan | Fixe puis micro-zoom | **Jump cut comique** | record scratch court | coupe 1 s | COOKIE : « Ton chauffeur, c'est ton tonton en Clio, brah. » | Cookie blasée, sourcil levé |
| 6 | 16-24 s | Idem, table | Lina, Kenza | Lina pose son téléphone au centre de la table | Plongée sur la table | Dolly-in vers le téléphone | Hard cut | pose du téléphone (clack) | reprend | LINA : « Regardez, le nouveau, il est sorti hier. » | Lina fière |
| 7 | 24-28 s | Idem | — | Notif géante « ⚠️ Échéance 3/4 refusée — 287,50 € » | Très gros plan écran | Snap zoom | **Snap zoom** | notification + **bass hit** | **stop net** | — | — |
| 8 | 28-31 s | Idem | Kenza | Se penche vers l'écran | Gros plan | Zoom rapide | Reaction cut | pop | silence | KENZA : « Jure… 287 balles ? » | Kenza yeux écarquillés, bouche ouverte |
| 9 | 31-35 s | Idem | Lina | Récupère le téléphone, panique | Plan moyen | Caméra qui tremble | Hard cut | whoosh (geste) | silence | LINA : « C'est une arnaque, c'est un SMS frauduleux ! » | Lina paniquée, sourire forcé |
| 10 | 35-40 s | Idem | Lina | Le téléphone sonne : « TONTON 🚗 » | Gros plan écran | Fixe | Hard cut | sonnerie | silence | TONTON MOMO : « Lina, descends, la Clio elle est en double file ! » | — |
| 11 | 40-44 s | Parking, Clio grise warnings | Lina, Tonton | Lina court vers la Clio, sac sous le bras | Large | Travelling latéral | **Whip pan** 🆕 | whoosh + pas rapides 🆕 + bip warnings | silence | — | Lina honteuse |
| 12 | 44-50 s | Salle des fêtes | Cookie | Croque le gâteau, regard caméra | Gros plan | Dolly-out comique | Hard cut | « crunch » + rires foule | **reprend sur « sans frais »** | COOKIE : « Millionnaire, oui. Mais en quatre fois sans frais. » | Cookie satisfaite, mini sourire |

## STORYBOARD 2 — « Mes règles (Partie 2) » (~50 s)
Musique : instrumental hip-hop « boss » à 90 BPM, -18 dB ; riser de 25 à 32 s ; **silence total** sur la réplique de Ryan ; reprise ironique au final.

| # | Durée | Décor | Persos | Action | Angle | Mouvement | Transition | Bruitage | Musique | Dialogue | Expression |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0-3 s | Cité | Cookie + voisins aux fenêtres | Claque des doigts, tout le monde se tait | Plan moyen | Dolly-in | — | claquement + bass hit | démarre | COOKIE : « La règle numéro trois de ma ville ? Personne touche à mon ex. Brah. » | Cookie menton haut |
| 2 | 3-7 s | Chambre de Cookie | Cookie | Regarde la story de Sabrina sur son téléphone | Over-the-shoulder | Push-in sur l'écran | Hard cut | notif | -22 dB | « Et hier, Sabrina elle poste une story. Avec Ryan. » | — |
| 3 | 7-10 s | Écran story | Sabrina, Ryan | Main dans la main devant le grec | Plein écran story | Fixe | Snap zoom | pop | — | SABRINA : « Mon cœur m'a emmenée au grec 🥰 » | Sabrina mielleuse |
| 4 | 10-13 s | Chambre | Cookie | Pose le téléphone lentement | Gros plan | Zoom rapide | Reaction cut | record scratch | coupe 1 s | « Au grec. Elle se prend pour qui ? » | Cookie énervée (angry) |
| 5 | 13-20 s | Cité | Cookie + toute la cité | Cookie marche, tout le monde la suit | Large de face | Travelling arrière | **Whip pan** 🆕 | pas en groupe 🆕 | reprend fort | « Donc j'ai débarqué au grec. Avec toute la cité. » | Cookie déterminée |
| 6 | 20-24 s | Fenêtre de Rolande | Mme Rolande | Enfile son gilet et sort | Plan moyen | Fixe | Hard cut | porte qui claque | — | ROLANDE : « J'ai pris mon gilet, ma fille, je rate pas ça. » | Rolande excitée |
| 7 | 24-32 s | Le grec 🆕 | Cookie, Sabrina, Ryan, foule | Face à face au comptoir | Champ / contrechamp | Push-in lent + riser | Doorway (porte du grec) | porte + riser | riser | COOKIE : « Sabrina, t'as cassé la règle numéro trois. Ryan, c'est mon ex. » | Cookie sûre, Sabrina inquiète |
| 8 | 32-37 s | Le grec | Ryan | Mâche, lève les yeux | Gros plan | Fixe | Reaction cut | **silence soudain** | **silence** | RYAN : « …Cookie. On est jamais sortis ensemble. Tu m'as mis un vent en quatrième. » | Ryan calme, sourcils levés |
| 9 | 37-40 s | Le grec | toute la foule | Tout le monde se tourne vers Cookie | Large | Snap zoom sur Cookie | Snap zoom | bass hit + « ooooh » | — | — | foule choquée |
| 10 | 40-43 s | Le grec | Kenza | Se cache derrière son téléphone | Gros plan | Fixe | Reaction cut | pop | — | KENZA : « Mais… la honte. » | Kenza gênée |
| 11 | 43-50 s | Le grec | Cookie | Immobile, puis sourire | Très gros plan | Dolly-out comique | Hard cut | record scratch → rires | reprise ironique | « Règle numéro cinq : la queen a toujours raison. … Ryan, t'es libre samedi ? » | Cookie gênée puis charmeuse |

## STORYBOARD 3 — « Les 40k de Shaïna » (~45 s)
Musique : pop Y2K pétillante à 120 BPM, -18 dB ; baisse pendant la liste des abonnés ; silence sur « 👁 2 ».

| # | Durée | Décor | Persos | Action | Angle | Mouvement | Transition | Bruitage | Musique | Dialogue | Expression |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0-3 s | Chambre de Shaïna 🆕 | Shaïna | Pose devant sa ring light | Plan moyen | Dolly-in | — | flash appareil photo | démarre | COOKIE : « Shaïna, elle dit qu'elle a quarante mille abonnés… » | Shaïna moue de star |
| 2 | 3-6 s | Cité | Shaïna, passants | Marche en star, personne ne la regarde | Large | Travelling | Hard cut | pas + vent | — | « …et personne la connaît dans la cité. » | passants indifférents |
| 3 | 6-10 s | Cité | Shaïna | S'arrête, main sur la hanche | Plan moyen | Push-in | Reaction cut | pop | — | SHAÏNA : « Vous pouvez pas comprendre, moi je suis une personnalité publique. » | Shaïna hautaine |
| 4 | 10-13 s | Chambre de Cookie | Cookie | Regard caméra | Gros plan | Micro-zoom | Jump cut | record scratch | coupe 1 s | COOKIE : « Elle a fait une collab avec un kebab. Payée en frites. » | Cookie blasée |
| 5 | 13-22 s | Écran (liste d'abonnés) | — | Défilement user84736, user84737… « followers pas cher » | Plein écran | Défilement qui accélère | Snap zoom | tics de scroll + bass hit sur « pas cher » | baisse -24 dB | « Donc j'ai regardé ses abonnés… Y en a un, il s'appelle "followers pas cher". » | — |
| 6 | 22-30 s | Chambre de Shaïna | Shaïna | Lance un live « 40K 🎉 » | Gros plan | Fixe | Hard cut | bip « live » | reprend | « Mais elle a lancé un live pour fêter ses quarante mille. » | Shaïna très excitée |
| 7 | 30-33 s | Écran live | — | Compteur 👁 2 | Très gros plan | Snap zoom | Snap zoom | **silence** + tic | **silence** | — | — |
| 8 | 33-38 s | Écran live | (Rolande en commentaire) | Commentaire qui pop | Plein écran | Fixe | — | notif | silence | ROLANDE (texte) : « Shaïna ma fille, rentre le linge, il pleut. » | — |
| 9 | 38-40 s | Chambre de Shaïna | Shaïna | Son sourire se fige | Très gros plan | Zoom rapide | Reaction cut | record scratch | — | — | Shaïna figée |
| 10 | 40-45 s | Chambre de Cookie | Cookie | Regard caméra | Gros plan | Dolly-out | Hard cut | rires foule | reprend | COOKIE : « Quarante mille abonnés. Deux spectateurs. Et un des deux, c'est sa mère. » | Cookie qui retient un rire |

---

## Sound design : règles communes
- **Une vanne = un son**, jamais plus de 2 effets dans la même seconde.
- **Silence avant chaque punchline** (0,3 à 1 s) : c'est le plus efficace.
- Bass hit au moment exact de la révélation (début du son 80 ms avant l'image).
- Voix toujours devant : musique entre -18 et -24 dB, coupée pendant les révélations.
- Volume final : -14 à -16 LUFS (norme TikTok).

## Montage : règles communes
- Un plan dure 2 à 5 s, jamais plus de 7 s.
- 2 transitions spéciales maximum par vidéo (whip pan, snap zoom) ; le reste en coupes franches.
- Un changement de décor ou d'angle toutes les 4-6 s.
- Chaque réplique a une réaction visible (gros plan sur celui qui écoute).

## Contrôle qualité : sur papier seulement
⚠️ **Aucun de ces 3 storyboards n'est encore rendu en vidéo** : je ne peux donc rien affirmer sur le résultat final. Les 10 vérifications ci-dessous portent sur les plans écrits ; je les referai pour de vrai sur les images et le son une fois rendus.

| # | Vérification | Résultat sur papier | Correction faite |
|---|---|---|---|
| 1 | Cohérence des décors | 3 décors nouveaux, chacun avec un rôle dans l'histoire | grec et Clio ajoutés, pas de décor gratuit |
| 2 | Qualité visuelle | dépend des décors 🆕 | à vérifier sur images fixes avant tout rendu |
| 3 | Continuité des vêtements | une tenue par perso, définie une fois | ✅ |
| 4 | Continuité des persos | Cookie présente dans les 3 (narratrice) | ✅ |
| 5 | Caméras | aucun plan fixe de plus de 5 s | plan 7 du script 2 découpé en champ/contrechamp |
| 6 | Transitions | max 2 spéciales par vidéo | retiré une transition en trop dans le script 3 |
| 7 | Bruitages | 3 sons manquent (boing, pas, sting) | à fabriquer avec make_sfx.py |
| 8 | Musique | 3 ambiances différentes, originales | à composer |
| 9 | Lip sync | ⚠️ bouche basique | dit honnêtement, pas corrigeable sans nouveau système |
| 10 | Rythme | une info ou une vanne toutes les 3-5 s | ✅ sur papier |

## Ce qu'il faut construire avant de tourner (par ordre d'utilité)
1. Transition **whip pan** (flou de mouvement) : sert dans toutes les vidéos.
2. **Bruitages manquants** : pas, boing, sting.
3. **Décor « grec »**.
4. Écrans de téléphone en plein cadre : story, liste d'abonnés, live avec compteur, notif d'échéance.
5. Vêtements 2017 : cheveux lisses, polo, jean déchiré, sneakers montantes.
6. Expressions : choc (bouche ouverte), rire, gêne.
