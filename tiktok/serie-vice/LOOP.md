# La boucle « série vice » : refaire une vidéo de la même DA

DA de base : la vidéo postée (`la-cite-balance-ep1/video_ep1_47s_premium.mp4`). On garde :
- les sous-titres Anton 138 px, à y = 1400 (zone sûre TikTok), 1 à 2 mots, mot prononcé en rose qui saute ;
- le plongeon sur la cité au début (« Dans ma ville »), avec le SLAM à 1,3 s ;
- le petit zoom d'arrivée sur chaque plan, les micro-coupes toutes les 1,6 s (large → serré → décalé) ;
- le punch-in, le flash et la secousse sur les mots forts (`hit`) ;
- les tampons qui claquent (CLOCK IT, QUE DU VICE, MAGOOOO), les bulles de nom au-dessus des têtes ;
- l'image premium : anti-crénelage 4x, étalonnage + vignette, ombres 4096, crf 16 ;
- le son : bruitages seuls (pas de musique, tu poses le son tendance dans TikTok), -16 LUFS.

## Les 6 étapes pour un nouvel épisode

1. **Audio** : tu génères la voix (Victoria, ElevenLabs) et tu me l'envoies. Je la copie dans `serie-vice/epXX/voix.mp3`.
2. **Mots + temps** : `python3 engine/transcribe.py epXX` → `words.json`.
3. **Découpage** : `epXX/episode.json`. On y met les plans (début/fin en secondes, décor), les corrections de mots
   (`fix`, par ex. « China » → « Shaïna ») et les éléments d'écran posés sur un mot :
   `stamp`, `tag`, `sms`, `clock`, `crown`, `poll`, `sub`, `hit`, `flash`. Les bruitages se calent tout seuls.
4. **Casting + tenues** : `epXX/ep.js`. On copie l'épisode précédent. Ensuite on change les tenues (obligatoire à chaque vidéo),
   les décors qui changent et les caméras par plan.
   - Meufs : `makeGirl` (tête de Cookie : yeux en amande, eye-liner, cils, gloss, baby hairs).
     Paramètres : peau, yeux, lèvres, taches de rousseur, cheveux (`bun` = Cookie, `curls` = boucles métisses), tenue.
   - Mecs : `makeBoy` (style basketteur fashion : grand, twists aux pointes décolorées, tatouages cou et mains, chaîne cubaine, perles, diamants).
4b. **Contrôle : 7 analyses minimum** avant le rendu complet.
   - `engine/qa.sh epXX itN` : planche du casting (plein pied face + dos + gros plans visages).
   - `EP=epXX node engine/render.js stills …` : images dans les vrais décors.
   - À chaque passage, je note 6 critères sur 10 dans `epXX/qa/scores.json` (tenues, coupe, proportions, visages, décors, cadrage), puis je trace le graphique `qa/graph_qualite.png`.
   - On ne lance le rendu que si la moyenne atteint au moins 7,5 et qu'aucun critère n'est sous 7.
5. **Rendu** : `engine/render_ep.sh epXX` → `epXX/epXX_final.mp4` (4 morceaux en parallèle, ~10 min).
6. **QC** : 1080x1920, 30 i/s, durée 37–45 s, son -16 LUFS, sous-titres lisibles, rien sous les boutons TikTok. Je note les défauts dans le journal.

## Tenues déjà utilisées (ne pas refaire la même)

| Épisode | Cookie / la reine | Autres |
|---|---|---|
| Vidéo postée | doudoune courte matelassée bleu nuit, col fourrure blanche, top côtelé rose, pantalon satiné, baskets rose et blanc | — |
| ep01 (v1, refusée) | robe bustier rouge + étole | costume crème « boîte » : jugé pas pro |
| ep01 (v2) | corset satin rouge baleiné, mini-jupe drapée, manteau court fourrure blanche, sac matelassé noir chaîne or, collier diamants, talons rouges | Shaïna : corset ivoire bordé de perles, longue jupe satin champagne drapée, collier. Rayan : varsity cuir noir à manches crème + patch R, tee blanc, cargo noir, baskets chunky, tresses collées, cubaine |
| ep01 (v3, actuelle) | mini-robe en sequins argent glacé qui scintillent, encolure Bardot en plumes blanches, ourlet en plumes, ceinture en strass, gants opéra satin noir à mi-bras, mini-sac matelassé noir, talons argent | inchangés |

## Proportions
Personnages à taille réelle : environ 6,5 têtes de haut, cou fin, jambes longues (`makeGirl` et `makeBoy` par défaut). Le style ancien à grosse tête reste disponible avec `toon: 1`.

## Kit premium (v3) : à garder pour tous les épisodes
- **UI** (`engine/src/core.js`) : cartes en verre fumé avec bord dégradé et reflet qui passe. Tampons en pilule. SMS façon iMessage sombre (avatar à anneau dégradé, « en train d'écrire… », bulle dégradée bleu-violet, « Lu 00:01 »). Sondage avec titre « SONDAGE », barres dégradées lumineuses, coche verte et compteur de votes. Carte horloge. Bouton « ABONNE-TOI » dégradé.
- **Sons** (`engine/make_sfx.py` → `sfx/lux_*.wav`) : whoosh filtré sur les coupes, impact avec souffle inversé + sub + réverbe sur les tampons, pop rond sur les étiquettes, 2 notes marimba pour les SMS, arpège scintillant pour la couronne et l'abonnement, tic-tac, montée + pops pour le sondage. Faits en code : quelqu'un doit les écouter une fois.
- **Sondage** : placer `y` ≈ 1010, sous le visage.
- **Robes** : un profil de jupe doit aller de bas en haut (sinon les faces sont tournées vers l'intérieur et l'avant devient invisible).

## Défauts connus à corriger au fil des épisodes
- Têtes « boîte » : c'est le style avatar de la DA, on le garde. Mais les mecs ont la mâchoire carrée exprès.
- Les figurants du fond sont encore les anciens bonhommes simples (blocs). À remplacer petit à petit par makeGirl/makeBoy.
- Néon : la cédille de « Fiançailles » ne sort pas dans la police italique.

## Journal
- ep01 v2 rendue : `ep01/ep01_final.mp4` (1080x1920, 30 i/s, 43,0 s, -16,2 LUFS, 102 Mo). 7 analyses, moyenne de 5,0 à 7,8 (voir `ep01/qa/graph_qualite.png`).
  - Ce qui est mieux : la tenue de la reine (manteau fourrure + corset rouge), les tresses de Rayan, les proportions réelles, le cadrage buste.
  - Ce qui va moins bien : les figurants en blocs, les bras encore un peu « mannequin » au coude, le néon sans cédille, la tenue de Shaïna encore simple.
- **ep01 v3** (2026-12-19) : nouvelle tenue de la reine, UI et sons premium. 11 analyses (moyenne 7,2 → 8,2). Corrigés en route : jupe invisible devant, ongles qui dépassaient des gants, ligne à la taille, sondage qui cachait le visage, étiquette coupée au bord, icônes grises. Les épaules en boule ne sont pas réglées en géométrie : elles sont cachées par l'étole.
- Voix : pas de [curious] ni [mischievously] ; Cookie dynamique, beaucoup d'énergie (25/12).
- Textes : plus de « brah » (25/12). Gimmick de Cookie : « C'est ZINZIN ! » sur le twist + signature finale « La queen a parlé. » ; 1-2 insultes TikTok-safe.
- 25/12 : photos réelles + prompt « Baddies 2017 » reçus → visages et logos réels refusés ; à faire APRÈS les rendus ep10-13 : tenues 2017 (crop tee, skinny déchiré, polo, baskets montantes, cheveux longs lisses, piercing nez) sur persos inventés.
- **25/12 (soir), nouvelles règles de Wilfried** : plus de « C'est ZINZIN » (fait gamin) ni de « La queen a parlé ». Retour de « Clock it ! » et « Period ! », + gimmick simple « Suivant ! ». Ton plus trash (connasse, bâtard, merde ; « va te faire en… » avec un bip). Chaque vidéo ouvre par une phrase que les gens peuvent reprendre en son : « Dans ma ville, c'est mes règles ! Tu me fais X ? Je te fais Y ! Clock it ! ». Fin : question qui divise (« en tort ou pas ? »).
- Voix : plus de crédits ElevenLabs → `voix/jouer.py` (OmniVoice, local, gratuit), voix originales dans `voix/casting/`. Pas de clone de Victoria (vraie personne).
- **25/12, casting voix de Cookie** : la première voix (339 Hz) est refusée. 3 essais envoyés (`voix/casting/essai_A|B|C.mp3`, graines 7, 88, 57, « female, young adult, low pitch »). Repère, même mesure sur les 14 anciennes voix : 255 à 324 Hz, 10 à 15 demi-tons de variation. Voix originales, pas de clone de Victoria. Ép. 15 à refaire avec la voix choisie.
- **25/12, skill `human-voice-engineer`** (envoyé par Wilfried) installé dans `.claude/skills`. Appliqué à l'ép. 15 : répliques de Cookie réécrites à l'oral, voix A, un seul changement à la fois (référence plus vivante → « Period ! » retrouvé, 3 répliques plus expressives). Reste plus plat que les anciens audios (5 à 10 demi-tons contre 10 à 15).
- **25/12, voix B choisie par Wilfried pour Cookie** (`casting/cookie_B_vive.wav`). 24 prises + gimmicks à part : « Clock it » et « Period » générés en anglais dans une phrase (« Girl, clock it! », « And that's it. Period! ») puis découpés (`casting/gimmick_*.wav`, réutilisables). Référence vivante + 3 prises par ligne = 9 à 16 demi-tons (anciens audios : 10 à 15). Méthode : `voix/prises_B.py`.
- **25/12, voix B jugée « trop robotique »** par Wilfried. Changement de moteur : Qwen3-TTS 1.7B VoiceDesign (gratuit, local, voix originale décrite en anglais avec le jeu voulu), script `voix/casting_qwen.py`. 9 prises, 3 envoyées (`casting/nouveau_moteur_1|2|3.mp3`). Point faible : « Clock it » mal dit sur 1 et 3 (→ le remplacer).
