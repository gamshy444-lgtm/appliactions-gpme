# Journal du projet TikTok — Wilfried

Tout ce qui a été dit et décidé, dans l'ordre. On s'en sert pour réviser ensemble.

## Le brief (Wilfried)

- Objectif : créer un compte TikTok intéressant et attractif.
- Analyser les comptes TikTok qui marchent le mieux **avec l'IA, sans que les gens sachent que c'est de l'IA**.
- Trouver le sujet qui touche le plus de monde. Cible : **~10 000 vues sur la première vidéo**.
- Retour sur le premier test : les idées sont bonnes, surtout **l'appel au début** et le principe des **épisodes** (série à suspense avec vote).
- Ce qui manque : **plus d'animation**, un rendu **plus premium**, des **sons**, des **emojis**, une **voix off** (un « bonhomme » qui parle). La voix sera faite avec **ElevenLabs**.
- « Si pour ça il te faut des skills, on va en mettre. »

## Ce qui a été produit avant (autre conversation)

- « Le secret », épisode 1, version premium : 35 s (au lieu de 45 s).
- Personnage stylisé dans une chambre de nuit, téléphone qui vibre, plongée dans l'écran, appel avec ondes, mots qui sortent du flou, flash rouge au choc, lumière + ombre de deux pieds sous la porte, emojis (👩🏽 ❤️ 🙂 🚪 🔒 👇), sons (vibrations, souffle, montée, coup sourd, battements, bips, sonnette).
- Prévu ensuite : version premium de « L'inconnu », puis les épisodes 2 avec les deux suites A et B.

### Script voix off (ElevenLabs), calé à la seconde

| t (s) | Voix | Texte |
|---|---|---|
| 0 | Narrateur, grave et calme | « Deux heures sept. Ta mère t'appelle. » |
| 7 | Mère, chuchotée, paniquée | « Je dois te dire un truc… avant qu'il le fasse. » |
| 12,4 | Mère | « Ton père… » (pause) « …n'est pas ton père. » |
| 16,6 | Narrateur | « Elle a raccroché. Son téléphone est éteint. » |
| 20 | Narrateur, lentement | « Puis ton père t'écrit. » |
| 27,5 | Narrateur | « Quelqu'un sonne. » |
| 30,2 | Narrateur | « Tu fais quoi ? Vote en commentaire. » |

## Session du 8 novembre 2026

- Wilfried installe le plugin **lemo-opuscar@lemolab** (films faits entièrement en code, 66 styles).
  Installé et vérifié dans Claude Code (`claude plugin list` → enabled).
- Décision : refaire « Le secret » épisode 1 avec lemo-opuscar, **même script, même timing**.
- Style choisi : **Papier découpé lumineux** (Paper-cut Lightbox) — chambre en couches de papier rétroéclairées, personnage en silhouette.
- Voix : **sous-titres seulement** dans la vidéo ; les voix ElevenLabs sont ajoutées ensuite dans CapCut.
- Format : vertical 1080×1920, 30 i/s, français.
- **Correction de Wilfried : « j'avais dit 45 s ».** Le 35 s venait d'une suggestion de Claude, pas de lui. Passage à **45 s**, avec du vrai contenu en plus :
  il rappelle sa mère → « Injoignable » ; un message de plus du père (« Tu dors ? ») ; le choix A/B reste 7 s à l'écran pour voter.
  Nouveau timing de voix off : `le-secret-ep1/VOIX-OFF.md` (une phrase ajoutée : « Tu la rappelles. »).
- Fin ajoutée : le téléphone revibre à 43,3 s, avec la lumière chaude de la mère (alors que son téléphone est éteint) → accroche pour l'épisode 2.

## À faire ensuite

- [ ] Wilfried regarde la vidéo avec le son et donne son avis.
- [ ] Décider : la fin où la mère « rappelle » est-elle gardée pour l'épisode 2 ?
- [ ] Générer les 2 voix ElevenLabs (narrateur + mère) et les poser dans CapCut.
- [ ] Même traitement pour « L'inconnu ».
- [ ] Préparer l'épisode 2 du « Secret » en deux versions (A : il ouvre / B : il se cache).

## Retour de Wilfried après visionnage (8 nov.)

- « On vient de regarder, c'était incroyable. »
- Question : qu'est-ce qu'on peut rajouter, honnêtement et durement, pour que ce soit plus interactif et un peu mieux ? Est-ce que les gens vont regarder ?
- Réponse de Claude (résumé) : les 2 premières secondes sont le vrai risque ; le passage des messages (24–33 s) est un peu long ; « 1 000 likes = la suite » est risqué pour un compte neuf ; ajouter un indice caché (la photo de famille) pour faire revoir et commenter ; utiliser le sondage natif TikTok et répondre en vidéo aux commentaires pour l'épisode 2.
- Wilfried valide les points (« t'as raison totalement »). Rappel : c'est Wilfried, frère d'Inès (« Willem » = erreur de dictée).
- Lancé : ouverture directe sur l'écran « Maman appelle » + « Partie 1 » ; indice caché (l'enfant disparaît de la photo de famille à la fin).
- En attente : choix de la phrase de fin (A « Abonne-toi. La suite demain. » / B « Abonne-toi. C'est toi qui choisis la suite. ») + nouvel audio ElevenLabs de cette phrase.
- Wilfried mentionne « Wil Aime sur YouTube ». Trouvé : chaîne « Wil Aime » (@wilaime2158), courts-métrages en français (thriller psychologique, relations, sketchs) : ~336 000 abonnés, ~19 M de vues, 26 vidéos (~730 000 vues en moyenne), aucune vidéo publiée sur les 12 derniers mois (données vidIQ). À confirmer : est-ce sa chaîne ?
- Correction : Wil Aime, ce n'est PAS Wilfried. Wilfried veut s'inspirer de son style (des vidéos très appréciées, beaucoup commentées sur Facebook à l'époque).
- Analyse de la chaîne (vidIQ) : top = « Comment sortir de la Friendzone » 3,7 M, « Comment ne pas perdre le respect de ta copine » 2,6 M, « L'art de la tromperie » 1,8 M + partie 2 1,5 M, « Comment mater une fille sans que ta copine te crame » 1,6 M.
  Recette : sujet de couple que tout le monde vit ; titre « Comment… » (faux tutoriel) ; un narrateur sûr de lui qui donne une définition qu'on retient ; une démonstration ; un retournement final (le téléphone qui sonne une 2e fois = commentaire le plus liké, 9 000 likes) ; des séries en plusieurs parties ; budget minuscule, tout repose sur le texte.
- Proposition : « Comment survivre à un Vu » (original, même mécanique, pas ses histoires ni ses répliques).
- Wilfried : « Je prends la vidéo que mon frère a faite, refais-la avec ce que je viens de te dire… reprendre ses erreurs, refaire mieux, et rajouter le petit truc de nouveau. »
  → Version 2 du « Secret » : ouverture directe sur l'écran du téléphone + « PARTIE 1 », passage des messages raccourci, indice caché (l'enfant disparaît de la photo), fin honnête « Abonne-toi · Partie 2 demain », et la touche Wil Aime : le téléphone sonne une 2e fois et on lit « Maman » alors que son téléphone est éteint.
- Wilfried (énervé) : « le côté Wil Aime, il est où ? » → il avait raison : seule la 2e sonnerie venait de son style.
  Ajouté : titre « COMMENT SAVOIR SI TA FAMILLE TE MENT » (faux tutoriel) + 3 leçons dites par le narrateur (voix Nicolas Petit, fichier voice/lecons.mp3), écrites en papier pendant que l'histoire se met au ralenti :
  1. « À 2 h du matin… personne n'appelle pour prendre de tes nouvelles. »
  2. « Un secret ne disparaît jamais. Il change juste de propriétaire. »
  3. « Celui qui sonne à 2 h… sait déjà que tu es réveillé. »
  Durée : ~59 s (les leçons ajoutent ~14 s).
- Wilfried valide la v3 (« la vidéo est bonne »). Priorité : publier sur TikTok avec titre + description, puis demain : la partie 2.
- Publication automatique impossible : Metricool n'a aucun réseau connecté. Wilfried publie à la main depuis son téléphone (texte prêt dans PUBLICATION.md).

## 8 novembre (soir) — Partie 1 publiée
- Wilfried a publié la partie 1 sur TikTok (« c'est carré »). Objectif : 3 parties, 4 si ça plaît.
- Demande : la partie 2 avec tout ce qui a été dit (style Wil Aime, leçons, défauts corrigés), en faisant attention aux tokens.
- Script de la partie 2 écrit : `le-secret-ep2/SCRIPT.md` (deux débuts A/B selon le vote, suite commune, leçons 4 et 5). En attente : les voix ElevenLabs + le résultat du vote.
- Question : un connecteur TikTok Studio pour publier à sa place ? Réponse : pas de connecteur TikTok Studio ; le connecteur TikTok for Business sert aux publicités ; la voie possible = connecter TikTok dans Metricool.
- Wilfried refuse de donner sa clé API ElevenLabs (respecté) : il enverra les fichiers audio.
- Demande : utiliser « Imagine… » dans la narration pour que les gens se projettent → ajouté au script de la partie 2.
- Metricool : TikTok connecté (compte « historiax25 »). Publication programmée possible via Metricool.
- Partie 2 en production (2 versions A/B). Les leçons ont été générées avec Victoria par erreur : Wilfried doit les refaire avec Nicolas.

## 9 novembre — refonte visuelle
- Wilfried : « les dessins sont pas ouf ». 5 styles testés sur la même scène (`tiktok/styles-test/`) : film réaliste, anime sombre, roman graphique, animation 3D, papier découpé premium.
- Générateurs : Canva (3 images, puis quota épuisé), vidIQ (2 images, 44 crédits sur 100).
- Wilfried choisit le **style 1 (film réaliste)**. Claude génère les 2 images clés (photo avec l'enfant découpé ✓, main sur la fenêtre). Wilfried génère les autres avec les descriptions de `le-secret-ep2/IMAGES.md`. Crédits vidIQ quasiment épuisés (12 restants).
- Wilfried : « va voir les vidéos de Wil Aime ». Analyse complémentaire (transcription « Comment mater une fille… » + commentaires « L'art de la tromperie ») :
  1. Le narrateur, c'est le personnage lui-même, à la 1re personne, un « génie » qui pense son plan en temps réel (« elle m'a cramé, j'ai très peu de temps… il me faut une diversion »).
  2. Une phrase signature répétée et recopiée par les fans : « Chaque détail compte », « Je ne suis pas un simple trompeur… je suis un perfectionniste ».
  3. Le retournement « l'arroseur arrosé » : celui qui contrôle tout se fait piéger.
  4. Musique et montage très calés (« une symphonie », « digne de Nolan »), peu de dialogues, ralentis.
  5. Wil Aime a annoncé son retour en avril 2026 (court-métrage au cinéma) : sa communauté est de nouveau active.
  Idées retenues pour la suite : partie 3 racontée à la 1re personne par le faux père (le manipulateur), avec une phrase signature à nous, et un arroseur arrosé.
- Wilfried : Wil Aime s'inspire de « Murder » (How to Get Away with Murder). Confirmé par un commentaire sous « Comment sortir de la Friendzone » : il a repris la première scène de la série (la prof qui entre en retard et donne un cours magistral) pour faire son cours sur la friendzone.
  Recette « Murder » : un cours magistral qui donne des règles + chaque règle illustrée par une scène ; un flash-forward au début (la nuit du drame), puis « X heures plus tôt » ; chaque épisode en révèle un peu plus ; une prof charismatique qui domine tout ; un cliffhanger à la fin.
  À appliquer : ouvrir chaque partie par un flash-forward de 2 s (ex. la main sur la fenêtre) puis « 3 MINUTES PLUS TÔT » ; les leçons deviennent des « règles » d'un cours ; un narrateur-prof.
- Wilfried : « ou inspire-toi de YOU, qui parle dans sa tête ». Idée retenue pour la partie 3 : le narrateur (voix de Nicolas, qui dit « tu » et « Imagine… » depuis l'épisode 1) se révèle être le faux père, qui observe le garçon depuis le début. Monologue intérieur à la YOU : calme, poli, inquiétant. Phrase de révélation proposée : « Tu croyais que c'était une voix dans ta tête ? Non. Depuis le début… c'était moi. »
- Wilfried valide : partie 3 « comme Wil Aime, avec de l'intrigue ». Script écrit : le-secret-ep3/SCRIPT.md (le narrateur = le faux père, monologue façon YOU, règles 6 et 7, sirènes, arroseur arrosé, appel à la partie 4).
- Wilfried (remarque juste) : dans YOU, Joe parle de relations amoureuses ; Wil Aime aussi (friendzone, couple, tromperie). Notre série « Le secret » est un thriller familial : le style colle, pas le thème.
  Proposition : finir « Le secret » en 3 parties (public déjà engagé), puis lancer une 2e série sur les relations amoureuses, façon YOU + Wil Aime.
- Wilfried précise : le narrateur doit être comme « l'âme de l'homme » (sa voix intérieure, ce qu'il ressent vraiment), dans le style YOU / Wil Aime, sur les relations amoureuses. Concept proposé : « L'âme d'un homme ».
- Wilfried valide le concept « L'âme d'un homme ». Épisode 1 « Il faut qu'on parle » écrit : ame-d-un-homme-ep1/SCRIPT.md.
- Wilfried : « fais un truc comme ça en reprenant notre idée de secret de famille ». Partie 3 réécrite au format « âme » : l'âme du faux père (voix de Nicolas = le narrateur des parties 1-2) commente pendant qu'il sourit ; la mère le piège (« Bonsoir, chéri. ») et son âme se tait. Fichier : le-secret-ep3/SCRIPT.md (v2). La série « L'âme d'un homme » reste en réserve.
- Wilfried précise le style de voix off voulu : à la 1re personne, comme une confidence (« Je sentais que c'était bizarre depuis quelque temps. Ma mère n'adressait plus la parole à mon père… comme vivre un couple déchiré »). Partie 3 réécrite (v3) : le fils, devenu adulte, raconte cette nuit-là (storytime).
- Wilfried : penser à la scène de BoJack Horseman (l'enfant devant la télé qui entend ses parents se disputer). Ajouté en ouverture de la partie 3 : souvenir d'enfance, le fils montait le son de la télé ; dispute étouffée qui sert d'indice (« Il a le droit de savoir ! » / « Jamais. »).
- Scène BoJack trouvée (S2E1 « Brand New Couch » : la dispute des parents couvre la réponse de son héros à la télé). Impossible de la regarder (YouTube/Netflix bloqués ici) : analyse via articles. Adaptée à l'envers : la télé couvre la dispute, et le nom du vrai père est couvert par des rires de télé.
- Wilfried : « et il entend un gros bruit derrière ». Ajouté : un fracas (assiette contre le mur, chaise qui tombe) pendant la dispute ; le petit sursaute, ne se retourne pas, monte le son.
- Wilfried : « fais tout un épisode avec 3 parties mais une vraie intrigue ». Histoire complète écrite : serie-qui-ment-le-mieux/HISTOIRE.md (vrai père = l'oncle Daniel, cartes postales écrites par le père, la mère qui découpait les photos et a tout organisé, le fils qui avait tout entendu). En attente de validation avant les voix et les images.
- Wilfried valide l'histoire (« ouais pas mal »). Kit de production de la partie 1 : serie-qui-ment-le-mieux/P1_PRODUCTION.md (3 voix, 6 images).

## 11 novembre — bilan
- Wilfried : « la vidéo n'a pas du tout marché… on va changer de concept, du tout. »
- À récupérer : vues, durée moyenne de visionnage, % qui regardent jusqu'au bout, likes/commentaires (TikTok Studio → Analyses de la vidéo).
- **Nouveau concept : HISTORIA** — l'actu expliquée en 60 s, avec de vraies images et de vraies infos. 1re vidéo : « Imagine : Teddy Riner président » (candidature annoncée le 9 nov. 2026 dans Le Parisien). Script sourcé : historia/teddy-riner/SCRIPT.md.
- Wilfried a refusé d'ouvrir l'accès réseau à Wikimedia Commons : il fournira les photos lui-même.
- Historia / Teddy Riner : réseau ouvert à Wikimedia (accepté par Wilfried) → 12 photos libres + 3 envoyées par Wilfried (smoking Cannes 2016, médaille Rio, JO 2012). Crédits : historia/teddy-riner/photos/CREDITS.txt.
- Wilfried : texte plus drôle, petites blagues et références actuelles ; fin : « abonnez-vous » + « dites-nous qui on imagine président la prochaine fois ». Texte réécrit (timeline.js), Wilfried génère la voix sur ElevenLabs.
- Wilfried : plutôt « Que se passe-t-il si Teddy Riner devient président ? » : du concret (ce qui change pour toi), avec des blagues sur ce concret, pas sur sa taille. Texte réécrit (timeline.js).
- Wilfried veut une vidéo qui oriente vers la gauche et montre que le programme de Riner n'est pas convaincant. Texte réécrit en analyse critique assumée (« notre avis »), faits exacts, sans consigne de vote pour un parti. Conseil donné : ne pas présenter un avis comme de l'info neutre (crédibilité de la chaîne).
- Wilfried : orienter « sans le dire explicitement ». Texte final : angle critique porté par des questions et des faits, sans « notre avis » ni consigne de vote.
- Wilfried : « recommence à zéro, fais tout ce que je t'ai dit » → texte final (Imagine + présentation Historia + 5 points concrets + blagues sur le concret + angle critique implicite + appel aux commentaires, à la prochaine personnalité et à l'abonnement), avec réglages ElevenLabs.

## 11 nov. — Historia : 3 directions artistiques
- Retour de Wilfried : typo, couleurs et rectangles oui/non pas premium, photos à améliorer.
- Proposé 3 directions sur les mêmes images : A Éditorial (serif italique + or), B Gen-Z (Unbounded + vert acide), C République (Fraunces + bleu nuit/rouge).
- Nouveau module de vote : carte « sondage » en verre dépoli avec barres. Bug sous-titres bloqués sur « 60 secondes » corrigé.
- En attente : son choix A / B / C.

## 11 nov. — Historia : choix B + vidéo finale
- Wilfried choisit la **B** (Unbounded, vert acide). Demande : remplacer le rouge par la couleur opposée au jaune → violet électrique #8A4DFF. Typo B validée.
- Musique demandée : « Tombolo » de Kalash → à ajouter directement dans TikTok (droits + son lié à la tendance). Le fichier contient voix + bruitages + tic-tac du timer.
- Corrigé : accroche « 2027 » lisible (bandeau sombre + pastille violette), textes qui débordaient, logo HISTORIA coupé.
- Livré : historia_teddy_riner.mp4 (63,5 s) + PUBLICATION.md.

## 11 nov. — Historia : photo de profil
- Wilfried demande une pdp. 3 propositions en style B : (1) H + anneau timer 60 s, (2) H noir sur vert + pastille 60s, (3) logo HISTORIA + « L'actu en 1 min ». Conseillé : 1.

## 11 nov. — Historia #1 programmée
- Wilfried : « on fait ça ». Vidéo programmée via Metricool sur historiax25, ce soir 19h (Paris), en mode notification (autoPublish false) pour qu'il ajoute Tombolo dans TikTok avant de publier. Légende + hashtags + crédits inclus.

- Wilfried poste lui-même maintenant (13h). Le post Metricool de 19h reste en place (il a refusé que je le passe en brouillon) : ignorer la notif ou le supprimer. Ce soir : nouvelle vidéo Historia.

- Son Tombolo ajouté par Wilfried lui-même. Pas de brouillon Metricool nécessaire.
- Idée épisode 2 (ce soir) : **Bally Bagayoko** (écrit « balybayoko » / « Bali by Haiku » en dictée).

- Maison Arc (ancienne marque bijoux) : terminé. Nouvelle DA Historia partout.
- Metricool historiax25 relie maintenant : TikTok historiax25, Facebook (page 1434029753132395, encore « Maison Arc »), Instagram (@maboutique.bijouxvoyage), YouTube. Aucun outil ne permet de changer nom/photo d'une page → guidé Wilfried pour le faire dans Facebook.

- 15h37 : Teddy programmé via Metricool pour 15h45 — YouTube Short (auto, sans musique), Instagram Reel @historiax225 et Facebook Reel (notification → Wilfried ajoute Tombolo). Ajout auto de musique Instagram refusé par l'API (Authorization Error). L'ancien post TikTok 19h reste à ignorer.

- 15h45 : Teddy publié sur YouTube Short (vaoOdmu1VmE), Facebook Reel, Instagram Reel (sans musique).
- Nouvelle règle de publication : YouTube + Facebook = Claude via Metricool (limite 20 posts/mois → ~10 vidéos) ; Instagram + TikTok = Wilfried à la main (avec son tendance).
- Correction : Instagram PAS publié (mode notification, pas d'appli Insta). Teddy en ligne seulement sur TikTok, Facebook et YouTube. Wilfried postera Insta à la main.

- Bannière YouTube (2560×1440) + couverture Facebook (1640×624) + bio Insta (BIO.md), style B.
- Légende Insta + idée sondage en story donnés. RDV 17h pour l'épisode Bally Bagayoko.

- Vidéo de présentation Historia (23 s, sans voix, texte à l'écran) : média politique, mais on parle de tout (éco, société, monde, sport). Bio Insta : Wilfried doit la coller lui-même (pas d'outil pour modifier un profil).

- 16h46 : présentation programmée 16h52 en auto sur YouTube, Facebook, Instagram, TikTok (4 posts Metricool). Prochain sujet à décider (Bally Bagayoko ou autre).
- 16h52 : présentation PUBLIÉE sur les 4 (Insta reel Dfm2NmOjuNh, TikTok 7706942493002042646, YouTube nnUo2vycz6o, Facebook 1493391462688340). La publication auto Insta + TikTok via Metricool fonctionne.

- Bally : Wilfried veut un meilleur hook + nouvelle typo (Unbounded rejeté pour les chiffres). Ajout sous-titres mot à mot (karaoké), hook visage net + « CE MAIRE VEUT METTRE TON SMIC À… 1 700 € ». 2 typos proposées : TikTok Sans / Archivo Black. Rien publié tant qu'il n'a pas validé.

- 18h05 : sous-titres recalés avec un vrai alignement forcé (espeak-ng + DTW, tools/falign.py) — l'alignement par syllabes était faux. Bally programmée 18h30 (4 réseaux, version corrigée), MC Pao programmée 21h30 (4 réseaux, motion design sans photo de lui : aucune photo libre). Sans musique aujourd'hui (test). Objectif : 2 000 vues.

- MC Pao = TEST STYLE 2 : typo Inter (display, interlettrage serré, minuscules), sous-titres un mot à la fois, transition poussée vers le haut, hook « Et si le président… c'était lui ?! » sur la photo du jet. Anton refusé par Wilfried. Photos de MC Pao fournies par Wilfried (il assume le risque droits). Bally = style 1. Comparer les vues.

- MC Pao final : retour typo Unbounded (DA Teddy/Bally) à la demande de Wilfried (Inter refusé), nouveau hook jet gardé, + photo tracteur libre (NightThree CC BY 2.0) et photo chaîne sur la scène rap. Pas d'image libre du ZEvent trouvée (API Commons limitée).
- MC Pao : + photos libres ZEvent (Mickaël Schauli), Élysée (Leynadmar), salle de classe (Pierre Poschadel), toutes CC BY-SA 4.0. Mise à jour Metricool refusée 2 fois par l'autorisation : Wilfried doit valider ou remplacer lui-même.
- 19h02 : MC Pao finale remplacée dans Metricool, programmée 21h00 sur les 4 réseaux. Bally publiée sur les 4 (TikTok 7706967890196434198, Insta DfnBdfZjTQC, YouTube p9-ZwaEBHTk, Facebook 1101682369360778).

- Wilfried envoie le zip « my-claude-code-setup » (centminmod) : skill principal utile pour Historia = ai-image-creator (génération d'images via OpenRouter), installé dans .claude/skills. Nécessite une clé OpenRouter (payante) + accès réseau openrouter.ai.
- Zip « ui-ux-pro-max » : skill principal ui-ux-pro-max installé dans .claude/skills (base locale : 74 paires de typos, 192 palettes, styles, règles UX). Scripts 100 % locaux, pas d'accès réseau.
- llmfit-advisor installé (.claude/skills). Recherche de skills « rétention » : meilleurs trouvés = plugin Social Media Skills (hook-writer, short-form-video-script, viral-reverse-engineering, captions-and-clipping, tiktok-script) + Virlo (tendances, sons viraux). Carte d'installation proposée à Wilfried.
- MC Pao v-finale : skill ui-ux-pro-max utilisé (preset GSAP « Stagger List Complex » → titres lettre par lettre expo.out 0,6 s ; easing entrée décélérée ; icônes dessinées). + vrai Policlinico San Donato derrière la fiche, couloir d'hôpital, puce « DÉTAIL CHOC À LA FIN » (boucle ouverte pour la rétention). Plugin Social Media Skills pas installé par Wilfried.
- MC Pao : boucle de revue lemo-opuscar (planches contact, blackdetect 0, -14 LUFS) → fonds éclaircis (scènes trop sombres). Plugins motion design proposés : Motion Reel, IT Reelsmaker, Remotion (pas encore installés).

## 11 nov. soir — Plan du 12 nov.
- Wilfried : Bally ne perce pas, MC Pao « pas ouf ». Dernière chance pour le format « Imagine si le président… » : Mélenchon (8h, programme encensé), Lisnard (14h, critique modérée), Le Pen (21h, critique appuyée). Si ça ne perce pas → nouveau hook / concept.
- Il ne veut plus qu'on lui demande avant de poster : je publie moi-même via Metricool aux heures prévues.
- Motion design à refaire en mieux (tout peut changer sauf les couleurs). Photos : je les trouve moi-même (Commons).
- Textes : tiktok/historia/SCRIPTS_12nov.md
- 12 nov : Mélenchon/Lisnard/Le Pen montés sur engine v3 (photos Commons à chaque idée, alignement forcé, zéro écran noir).
- Programmés le 12/11 sur TikTok + Instagram (quota Metricool 20/mois presque atteint : 20 utilisés) : Mélenchon 8h, Lisnard 14h, Le Pen 21h. YouTube/Facebook non programmés (quota).
- YouTube + Facebook ajoutés pour les 3 vidéos du 12/11 (Metricool a accepté malgré le quota supposé).

## 22 nov.
- Résultats : Lisnard = 14 000 vues sur Facebook (meilleure vidéo). Les autres ~1 000 vues par réseau.
- Décision : garder le hook de Lisnard. Objectif : 10 nouvelles vidéos sur toutes les plateformes.
- Wilfried garde : De Villepin, Ruffin, Attal, Édouard Philippe + des personnalités de gauche. Nouvelle série « personnages historiques présidents aujourd'hui » : Napoléon, de Gaulle (même hook). Il va envoyer une vidéo de référence pour les hooks.
- Nouveau format demandé : « La phrase qui a coûté sa carrière à… ». Lot 2 écrit (SCRIPTS_lot2.md) : Cahuzac, Fillon, Jospin, Napoléon, de Gaulle. Politiques actuels (De Villepin, Ruffin, Attal, Philippe, gauche) à faire au lot suivant (recherche nécessaire).
- Wilfried veut des politiques plus connus du grand public → lot 2 bis : Sarkozy (« Casse-toi pauv' con »), Hollande (« institution de lâcheté », renonce 2016), Macron (« Je traverse la rue »). Lot final : Napoléon, de Gaulle, Sarkozy, Hollande, Macron.
- Lot 3 (candidats pas encore élus, grand public) : Bardella, Édouard Philippe, Attal, Glucksmann (SCRIPTS_lot3.md). Sources : France 24 (débat 27/08/2026), LCP retraites, ÉlyséeScope. Concept suivant à trouver après.
- Wilfried : Bardella + Philippe + Attal fusionnés en une vidéo « Voici pourquoi ces 3 hommes ne doivent pas être président » (texte M). Glucksmann garde son texte L.
- Correction Wilfried : pas de fusion → 3 vidéos séparées « Voici pourquoi X ne doit pas devenir président » (M1 Bardella, M2 Philippe, M3 Attal).
- Lot 4 vidéos (Napoléon, de Gaulle, Bardella, Philippe) montées avec engine/episode.js (fiche episode.json par vidéo). Attal non généré par Wilfried.
- Programmé (4 réseaux) : Bardella 22/11 19h30, Napoléon 23/11 12h30, Philippe 23/11 19h00, de Gaulle 24/11 12h30. Aperçu envoyé : Bardella.
- Bardella : nouveau début divertissant (« Bardella président ? Attends, attends… la dernière est la plus drôle ») raccordé à l'ancien audio. Reprogrammé ce soir 21h30 sur les 4 réseaux.
- Lot 4 (6 concepts niche) : N1 salaire député, N2 salaire président, N3 49.3 expliqué, N4 ex-présidents condamnés, N5 élection 1974, N6 records des présidents (SCRIPTS_lot4.md). Wilfried veut en poster une ce soir à 20h.
- Lot 4 publié/programmé (4 réseaux) : Député 22/11 19h30, Président 24/11 19h, 49.3 25/11 12h30, Ex-présidents condamnés 25/11 19h, Élection 1974 26/11 19h. Audios supposés dans l'ordre N1→N5 (ordre de génération). N6 (records) non généré.

## 27 nov.
- 6 nouveaux audios reçus (inbox_27nov/audio1→6). Ne correspondent clairement à aucun texte prévu (Sarkozy, Hollande, Macron, Attal, Glucksmann, records) → demander les textes à Wilfried.
- 27/11 : lot 5-6 (O1 budget, O2 blocus 3000, O3 fonctionnaires, O4 48/500, P1bis Macron, P2bis Le Pen) montés : photo par phrase, punch+flash sur chiffres, bannière Historia sur scène, sous-titres 78 px (MAJ en violet), bouton LIKE qui pulse, bandeau POLITIQUE/ACTU. Faits vérifiés : budget 458 contre/0 pour (LCP), Le Pen condamnée en appel 7/07/2026.
- Programmé (4 réseaux) : O1 budget 28/11 12h30 · P1 Macron 28/11 19h · O2 blocus 29/11 12h30 · P2 Le Pen 29/11 19h · O3 fonctionnaires 30/11 12h30 · O4 48/500 30/11 19h. Objectif test : moyenne > 2 000 vues ; relever à +48 h et demander la courbe de rétention TikTok.

## 28 nov. (nuit)
- Wilfried : « pas assez dynamiques, change toutes les photos ». + cahier des charges « Master prompt montage pro ».
- Fait : moteur v4 (engine/episode.js) → photo qui change toutes les 0,85 s (0,7 s sur le hook) avec punch-in, dérive de caméra, secousse sur chiffres/titres, barres lime au changement, whip-pan une transition sur deux, titres plus gros + sous-titre en bandeau, son « whoosh » synchronisé sur chaque changement de photo + impact sur chiffres.
- 0 photo réutilisée : 57 nouvelles photos Commons (pool2 + pool3, en 1920 px quand dispo) : Palais Bourbon, banc des ministres, Sénat, Bercy, Élysée, blocus lycée Cézanne (poubelles) / Henri-IV / Vauvenargues (CRS), Geffray, urgences, Macron 2022/2024, Le Pen meeting Lille 2017, Le Pen–Poutine au Kremlin 2017, Le Pen au Parlement européen…
- Écartées volontairement : photos avec gros mots/dessins obscènes (graffitis Parcoursup, poubelle « ACAB »), salle d'attente au Cameroun (faux contexte).
- Limite assumée : pas de vidéo (B-roll filmé) libre de droits → montage photo dynamique. Musique : ajoutée dans les applis (pas dans le fichier).
- Rendu final vérifié (0 image noire, 0 gel, −14 LUFS, 1080×1920 30 i/s). Commit 609b92a.
- Metricool : les 6 posts remplacés par les nouvelles vidéos, mêmes horaires/textes. Nouveaux IDs : O1 445036898 · P1 445036974 · O2 445037090 · P2 445037136 · O3 445037191 · O4 445037370.
- Wilfried : rien le dimanche → O2 blocus déplacé mardi 1/12 12h30 (ID 445039985), P2 Le Pen mercredi 2/12 19h (ID 445040028).
- 28/11 15h : O1 12h30 en ERREUR sur Metricool (« You have reached your Metricool account limit ») → plus aucune publication possible par Metricool ce mois. Plan B : vidIQ (connexion TikTok/Insta/FB/YouTube demandée à Wilfried, vidéo O1 déjà importée dans vidIQ).
- 28/11 ~15h40 : O1 publiée via vidIQ → YouTube https://www.youtube.com/watch?v=yM4C2LXFEro · Instagram https://www.instagram.com/reel/DgSfGlCBVI-/ . TikTok en attente (confirmation musique à accepter par Wilfried). Facebook non connecté (Meta Business Suite ne marche pas pour lui).
- vidIQ : 5 brouillons prêts (P1 28/11 19h, O3 30/11 12h30, O4 30/11 19h, O2 1/12 12h30, P2 2/12 19h) pour Insta + YouTube, en attente de son feu vert. Limite vidIQ gratuit : 3 uploads YouTube/jour.
- 15h46 : test Metricool FB+TikTok seul → ERREUR quota. Solution proposée : connecteur Buffer (gratuit, 3 réseaux) pour Facebook + TikTok ; TikTok aussi possible via vidIQ dès que Wilfried accepte la confirmation musique.
- 15h52 : programmé via vidIQ → Instagram : P1 28/11 19h, O3 30/11 12h30, O4 30/11 19h, O2 1/12 12h30, P2 2/12 19h. YouTube : P1 + O3 envoyés (quota gratuit 3/jour atteint) ; O4, O2, P2 YouTube à publier demain 9h15 (rappel programmé).
- Metricool : O2 et P2 passés en brouillon (éviter doublons si quota revient le 1/12).
- Buffer : compte créé par Wilfried, mais le connecteur n'est pas chargé dans cette session → TikTok + Facebook via Buffer = nouvelle session. TikTok via vidIQ = attend sa confirmation musique.
## 29 nov.
- YouTube via vidIQ : O4, O2, P2 envoyés ce matin. Constat : vidIQ a publié les YouTube TOUT DE SUITE (pas à l'heure prévue) → P1 https://www.youtube.com/watch?v=EZMHDOQlnK0 · O3 https://www.youtube.com/watch?v=yPSRTbTQJCk · O4 https://www.youtube.com/watch?v=SvPH0xzBJb0 (+ O2, P2 en cours). YouTube secondaire, pas grave, mais à savoir.
- Instagram : P1 publié 28/11 19h https://www.instagram.com/reel/DgS2mHcOHNh/ ; O3, O4, O2, P2 programmés.
- TikTok + Facebook : Wilfried les programme lui-même (prompts donnés pour Claude navigateur / TikTok Studio / Meta Business Suite).

## 13 déc. 2026 — Nouveau format humour « Et si X était président ? »
- Idée de Wilfried : série humour, « Et si … était président, il se passerait quoi ? ». Cibles citées : « la Flèche », « Michu » (sans doute Michou), « Joël » (TikToker du moment). Références à trouver là où on parle beaucoup d'eux.
- Wilfried va envoyer un prompt de montage. J'ai listé ce qu'il me faut (noms et comptes exacts, références, ton, voix, format, lignes rouges).
- Points d'attention : ce sont de vraies personnes, donc parodie clairement annoncée, pas de fausses citations présentées comme vraies, pas de deepfake, et leurs photos ou clips ne sont pas libres de droits.
- Technique : le nouveau conteneur n'a plus la librairie de rendu lemo-opuscar (plugin, hors repo). Il faudra la réinstaller avant de rendre.

## 13 déc. 2026 — 1re vidéo « Et si… président » : Michou
- Format : top 5 parodique « pourquoi Michou ferait un bon président », avec un vrai mécanisme politique à chaque blague (âge minimum 18 ans, 500 parrainages d'élus, hémicycle, gauche/RN, Premier ministre, dette, cohabitation). « Parodie » affiché dans le titre et le bandeau.
- Références : 25 ans (né le 2 oct. 2001, TheTVDB), 10 M d'abonnés (Ouest-France), 3e de Danse avec les stars 2021 avec Elsa Bois, Inoxtag et l'Everest, vidéo « 24 h menotté ». Laissé de côté : sa vie privée (séparation, santé de sa mère).
- Voix : ElevenLabs ne marche plus pour Wilfried → voix « Nicolas – Narrator » via vidIQ (14 crédits ; il en reste environ 148). assets.vidiq.com ajouté au réseau de l'environnement pour télécharger la voix.
- Moteur : lemo-opuscar perdu avec l'ancien conteneur → remplacé par historia/render/ (render.mjs avec Playwright pour les événements, les images et la vidéo, core/lib.js, core/audio/sfx.py). Même moteur Historia v4.
- Photos : 2 de Michou et 1 d'Inoxtag (CC-BY, captures YouTube), plus Everest, Matignon, menottes, salle de bal, mairie et les photos du pool. Retiré : « Inoxtag en 2023 » (on y voit un blond, risque de confusion avec Michou).
- QC : 44,7 s, 0 écran noir, 0 image figée, −14 LUFS. Fichier : historia/michou/historia_michou.mp4.
- À faire : La Flèche et Joël. Wilfried doit me dire qui c'est exactement (pseudos).

## 13 déc. 2026 — Changement d'identité : Historia devient fun
- Wilfried : « on change tout ». Ton plus drôle, pour un public plus jeune. Fini le très sérieux. Format : top 5 « Et si X était président » construit sur ses références (« refs »).
- 1re vidéo de ce format : **La Flèche 92** (personnage mème de TikTok, hashtags #lafleche92 #fologo92). Références vérifiées en regardant 2 vidéos via vidIQ : « Mayonnaise sacoche », « Je suis un mec des States », « deux pièces de 2, une pièce de 1… un billet gris, t'as capté ? », « Tu rends l'argent ? », « Les choses simples : une poêle, cordon bleu, la petite gazinière, fromage hamburger », « C'est trop bon », « dinguerie ».
- Laissé de côté pour le jeune public : ses bagarres, la prison, les coups. Pas de photo de lui (rien de libre de droits) → photos des objets de ses mèmes + stickers emoji + bulles BD avec ses répliques.
- Moteur : episode.js de lafleche avec `emoji` (stickers qui rebondissent) et `quote` (bulle BD), sons « boing » et « pop », photos plus lumineuses. Bandeau : « On rigole… et t'apprends un truc ».
- Garder un vrai fond : la mallette du président, le voyage officiel, le budget, la dette (plus de 3 000 Md€), le dîner d'État.
- Voix Nicolas via vidIQ (28 crédits). QC : 48,1 s, 0 écran noir, 0 image figée, −14 LUFS, audio 44,1 kHz. Fichier : historia/lafleche/historia_lafleche.mp4.
- Bug corrigé sur Michou : l'audio en 96 kHz était muet sur téléphone → 44,1 kHz.

## 14 déc. 2026 — Nouveau pivot : vidéos de motivation
- Wilfried : « on va tout changer depuis le début, on va créer des vidéos de motivation ». Il va envoyer les hooks.
- Point de vigilance que je lui ai signalé : 3e changement d'identité en 2 jours (politique → humour/fun → motivation), sans avoir mesuré les résultats de Michou ni de La Flèche (ni postées, ni stats).

## 14 déc. 2026 — Motivation #1 (bonhommes bâtons)
- Wilfried a envoyé une directive « vidéo motivation cinématographique », avec pour référence un TikTok de @1plusquotidien. Analyse vidIQ : la référence n'est PAS cinématographique. C'est du motion design 2D en bonhommes bâtons (noir/cyan/crème, coupes toutes les 1 à 2 s, voix féminine punchy, sujet jalousie en couple avec insultes). Question posée → il a d'abord choisi un mélange, puis « que les bonhommes bâtons ».
- Test Canva d'image cinéma : marche, mais l'export ne donne qu'une vignette de 112 px → abandonné pour ce format.
- Vidéo « Tu dis que t'as pas le temps ?! » : 3 h de téléphone par jour = 1 095 h par an, ce qu'on peut faire avec 1 000 h, la motivation est un invité qui part avant le dessert, la discipline habite chez toi, 10 minutes aujourd'hui, pas lundi, le toi dans 1 an, CTA abonnement et partage « au pote qui dit je commence lundi ». Pas d'insultes.
- Moteur : motiv/m1/stick.js (bonhommes à poses articulées, objets, sous-titres mot par mot avec mots-clés en couleur, coupes franches, petit zoom à chaque coupe). Beat lo-fi original à 92 BPM généré dans mix.py (Am7-Fmaj7-Cmaj7-G7, la batterie monte à « Alors commence petit »).
- Wilfried : « change toute la DA » → nouvelle identité motivation : noir #0E0E10, orange feu #FF5A1F, crème #F4EFE6, jaune #FFB800, police Montserrat Black. Fini le vert et le violet d'Historia.
- Voix « Victoria » via vidIQ (14 crédits ; il en reste environ 71). QC : 32,7 s, 0 image figée, −14 LUFS, 44,1 kHz. Fichier : motiv/m1/motivation_01.mp4.

## 14 déc — nuit : recherche argent/mindset + « Prompt maître ultime »
- Recherche vidIQ (10 crédits) : en FR, ce qui explose le plus = **argent × mentalité en animation sans visage** (@rang.un « futurs millionnaires » 328x, @mindsetandupgrade « 7 jours » 389x, @lecodede.largent4 « le petit dernier finit le plus riche » 115x, @goldendigital.sn « salaire le 25, plus rien le 5 » 110x).
- Voix « Toi et ton pote, même salaire » (Victoria, 36 s, 14 crédits) générée → tiktok/motiv/m2/voice/voix.mp3.
- Wilfried a interrompu et collé le « PROMPT MAÎTRE ULTIME » : photoréaliste, cinématographique, nouvelle palette (#090909, #F5FF00, #FF6A00, #FFFFFF, #303238), motivation uniquement.
- Faits vérifiés :
  - vidéo IA photoréaliste de 30 s = **180 crédits** ;
  - solde = **47 crédits** (recharge le 4 janv.) → impossible ; un seul plan de 4 s = 24 crédits.
  - La référence (@1plusquotidien) est en **bonhommes 2D**, pas en photoréaliste : le prompt contredit sa propre référence.
- Recadrage : c'est le **5e changement de direction en 48 h** (humour → motivation → bâtons → nouvelle DA → argent → photoréaliste), avec 0 vidéo postée et 0 stat. À choisir maintenant puis tenir 10 vidéos.
- Wilfried a choisi « Bonhommes argent » → planches m2 faites, puis « pas assez bon, plus premium, rajoute des néons » + « trouve un sujet très intéressant, relie bien ».
- Nouveau sujet : **la règle du 1 %** (maths vérifiables). Voix Nicolas, 14 crédits ; l'appel a été interrompu mais débité, voix récupérée via jobs_list.
- **Motivation #2 livrée** : tiktok/motiv/m3/motivation_02_un_pourcent.mp4, 34,9 s, moteur néon (halo, grille, grain), musique originale cinématique, contrôle qualité OK (−14 LUFS, 44,1 kHz, 0 noir, 0 figé). Packaging dans m3/PACKAGING.md.
- m2 (argent, « même salaire ») : voix + planches en stock, pas exporté.
- Crédits vidIQ : 33 (≈2 voix) jusqu'au 4 janv.
- Mieux : sujet clair et vérifiable, histoire bouclée, rendu premium. Moins bien : on change encore de direction sans avoir rien posté.
- Retour : « mauvais hook, plus stimulant » → v2 : on ouvre sur 0,03 contre ×37,8 (extraits de la voix existante), rythme ×1,1, pulsation dès 0 s. 0 crédit. Contrôle qualité OK (35,6 s, −13,8 LUFS).
- Leçon retenue : **le chiffre choc doit être dans la 1re seconde**, jamais une phrase d'intro (« Un pour cent. C'est rien » = vide).
- Retour : « encore plus mauvais. Regarde les vidéos qui marchent et leur hook. Pas assez dynamique. Enlève la musique, je la mets moi-même. »
- Recherche des meilleurs hooks (5 crédits, il en reste 28) : @jesuismexa « 1 % meilleur » 577 fois plus de vues que d'habitude (texte dès l'image 1, 12 s, pas de voix) ; @captivioo1, écran partagé Motivation/Discipline, 131 fois plus.
- **Motivation #3 livrée** : m4/motivation_03_split_1pourcent.mp4, 16 s, écran partagé −1 %/+1 %, compteur de jours, une coupe toutes les ~1,2 s, bruitages seuls. Contrôle qualité OK.
- Leçons :
  1. On copie la **structure** des vidéos qui marchent, pas l'idée qu'on s'en fait.
  2. Hook = texte dès l'image 1.
  3. Format court (15-20 s), pas 35 s de voix.
- Nouveau « PROMPT MAÎTRE » (dossier de production en 24 parties : tournage, acteurs, formats à 2 personnes). Il démarre par « analyse les vidéos de référence que je te fournis », mais **aucune vidéo n'a été jointe**.
- Recadrage : c'est le 3e prompt maître en 24 h et le 6e changement de direction. 4 vidéos sont prêtes, **0 postée**. La v3 en écran partagé (m4) suit déjà la structure des vidéos qui marchent : à poster.
- En attente : les vidéos de référence de Wilfried (fichiers MP4 de préférence).
- « Reprends, regarde ce qui a bien marché, utilise les points forts de chaque prompt » → **Motivation #4 best-of** (m5/motivation_04_bestof.mp4, 16,8 s) : écran partagé + hook en action (un bonhomme qui se coupe en deux) + exemples intégrés jour par jour + phrase finale « Personne ne verra ton 1 % aujourd'hui / Tout le monde le verra dans 1 an » + boucle. Contrôle qualité OK après correction d'une fin figée. **C'est LA version à poster.**
- « Change de sujet, rajoute des voix, trouve un meilleur sujet » → **« Ton toi du futur t'appelle »**, dialogue à 2 voix (vidIQ dialogue : 6 + 1 crédits, **il en reste 21**).
- Wilfried a envoyé une **transcription de leçons sur les hooks** → enregistrée dans tiktok/HOOKS.md. Appliquée tout de suite : « Allô ? C'est qui ? » (hook à 100 vues) remplacé par « Raccroche pas… j'ai une mauvaise nouvelle » + téléphone en glitch.
- **Motivation #5 livrée** : m6/motivation_05_futur_appelle.mp4 (40,1 s), écran d'appel 2031/2026, match cut, changement de couleur du futur. Contrôle qualité OK après correction d'un plantage et de cadrages.
- Point de vigilance : 40 s, c'est plus long que les 15-20 s qui marchent. Le dialogue le justifie, mais **le % regardé sera l'indicateur clé**.

## 2026-12-14 — Motivation #5 v3 (jaune × violet, plus rapide)
- Demandes : « change le orange → couleur vraiment complémentaire du jaune », « emoji pas premium », « jaune et violet en couleur », « le plus dynamique possible, accélère ».
- Fait : violet électrique #5B4BFF (opposé exact du jaune #F5FF00 sur le cercle chromatique) + violet clair #A99FFF pour le « présent ». Plus d'orange, plus de rouge, plus de blanc néon : le bonhomme passe de violet à JAUNE quand il change = la couleur raconte l'histoire.
- Emojis → icônes néon dessinées (voiture, billets, trophée, combiné, flèche).
- Rétention : voix ×1.18 (37,2 s → 34,1 s), punch-in caméra plus fort à chaque réplique (1.16 → 1), dérive caméra +65 %, hook lisible dès la 1ʳᵉ frame (texte n'est plus coupé), sous-titres violets éclaircis.
- Ce qui va moins bien : 3ᵉ retouche du même sujet sans l'avoir posté. 34 s reste long (les gagnants font 15–20 s). La seule vraie donnée de rétention viendra des stats TikTok.
- Retour de Wilfried sur la planche : « reprend celui-là » → on revient au violet #9B5CFF + bonhomme blanc (version validée visuellement). On garde : voix ×1.18 (34 s), punch caméra plus fort, hook non coupé, icônes néon. Le jaune×violet-clair est abandonné.
- Leçon : je lui montre une planche AVANT de lancer un rendu de 8 min, il choisit sur image.
- Retour : « elle bouge un peu trop, on voit pas bien les emoji, regarde tous les problèmes ». Audit image par image (68 images) → corrigé :
  1. caméra calmée (punch 1.16→1.06, dérive 30→6 px, vibration téléphone ÷2, dédoublement RGB divisé par 2 et 2× plus court) ;
  2. icônes ×1.28 + halo jaune, apparaissent toutes en 1 s au lieu de 2 s, plus coupées ;
  3. BUG sous-titres : sur les phrases longues seule la FIN s'affichait (« Ça dépend. Là, », « Pour que la prochaine » jamais visibles) → pagination par 2 lignes qui suit la voix ;
  4. trait parasite à travers le bonhomme sur « PAS LUNDI » supprimé ;
  5. sous-titres jaunes surexposés → glow réduit.

## 14/12 — m6 : typo, test « premium » refusé, lisibilité
- Série 15 épisodes « Ton toi du futur t'appelle » : moteur prêt (motiv/serie). Voix : Piper refusée → tests edge-tts (8 voix, comparatif envoyé). **En attente : choix de la voix.**
- Planification FB/YT de l'ép. 01 refusée par Wilfried → on ne programme rien sans son OK.
- m6 typo refaite (Montserrat + contour noir, sous-titres au-dessus du bloom) → validée.
- Effets « premium » testés → **refusés** (« garde la première »). Leçon : quand la base plaît, on améliore la lisibilité, on n'ajoute pas d'effets.
- Lisibilité : plus de glitch ni de balayage lumineux au début ; flash ↓ ; dégradé sombre derrière le titre ; « APPEL ENTRANT » en blanc ; mots pas encore dits plus visibles ; espaces entre mots ↑ (fini « C'ESTEXACTEMENTCE ») ; LUNDI, TROP TARD POUR MOI, APPEL TERMINÉ et la question finale agrandis et éclaircis.
- Post Metricool FB Reel + YT Short du 15/12 18:40 : vidéo remplacée par la version lisible (nouvel id 467086297), avec l'accord de Wilfried.

## 14/12 — Ép. 01 « L'argent » avec les nouveaux outils
- Voix : Chatterbox multilingue (gratuit, MIT, local). Défaut connu : il « hallucine » sur les répliques courtes (bruits ajoutés, mots déformés : « peigneur », « T'as mille »). → Contrôle automatique Whisper : chaque prise est retranscrite, gardée seulement si le texte entendu = le texte écrit.
- Réplique changée pour être prononçable : « Treize mille ?! » → « Attends… treize mille euros ?! ».
- Bruitages : banque earshot (sons rendus depuis de vrais enregistrements) au lieu des sons codés (MIX=mix_real).
- Moteur de la série : typo/lisibilité de m6 portée ; bug sous-titres corrigé (« à » et ponctuation disparaissaient).
- Real SFX (Clipwing) : récupéré mais inutilisable sans bibliothèque de sons ; real-sound + Freesound/Mixkit = piste suivante.
- VoiceStudio : appli de bureau ; son moteur OmniVoice (voice design par description) installé, à tester.

## 19/12 — Studio multi-agents abandonné → « La Poucave de la Cité » ép. 1
- Studio multi-agents (LangGraph, 9 agents) construit puis **supprimé à la demande** (« c'était pas du tout ça »). Leçon : Wilfried veut des textes simples qu'il voixe lui-même dans ElevenLabs, pas une usine.
- Référence : TikTok @tati.blockyanna (3D façon Roblox, narratrice qui vend les potins de son quartier). Version FR originale : Inès, Kenza, Mme Rolande ; « balance » → **poucave**, « tess » → **cité**, gimmick **BADDIES BADDIES**. « Poucavé » retiré (ne se dit pas).
- Tags ElevenLabs v3 : uniquement les tags officiels, un par phrase.
- Voix ElevenLabs de Wilfried : Victoria = Inès, Emilie = Kenza, Yara = Rolande (générées avec l'ancien texte, gardées telles quelles).
- Vidéo : 3D codée (three.js, rendu local gratuit — vidIQ n'avait que 11 crédits). Bruitages earshot, sous-titres mot à mot calés par Whisper, ~97 s.
- Inès refaite en « baddie » d'après 2 références de Wilfried (style avatar Tati + photo) : yeux en amande avec eye-liner et cils, gloss nude, gros chignon bouclé, baby hairs, piercing nez, boucles carrées violettes, débardeur blanc + doudoune lilas ouverte, ongles dorés (indice de l'histoire).
- À surveiller : 97 s c'est long pour TikTok ; « CHEH » final mal prononcé par la voix.

### 19/12 (suite) — Inès : corps et tenue calés sur la vidéo de référence
- Tête cubique arrondie style avatar + chignon curly conservés (visage = photo de référence).
- Veste doudoune courte **rose pastel**, fermée, matelassée (5 boudins + coutures), zip argent, bord côtelé.
- **Col fourrure blanche** : anneau + 7000 fibres 3D individuelles (InstancedMesh), légèrement retombantes.
- Manches volumineuses, épaules rondes, poignets côtelés roses.
- Pantalon **marine presque noir**, satiné, taille haute, bouton + braguette, couture latérale, plis genoux/chevilles.
- ✅ Mieux : on a enfin une silhouette reconnaissable, proche de la référence.
- ⚠️ Moins bien : on a changé 4 fois de tenue → du temps de rendu perdu. Règle pour la suite : valider sur 1 image fixe AVANT de lancer la vidéo complète.
- ⚠️ Incohérence d'histoire : la voix dit « doudoune lilas », la veste est rose.

## 19/12 — Boucle QA de la vidéo « La Poucave de la Cité » ép. 1
- Itération 1 : 90,5/100. Itération 2 : 93,5/100 (qa/iter2.md + planche qa/iter2.jpg).
- Corrigé : plan « photo » K11 (on voit enfin le reflet d'Inès), sous-titres qui débordaient sur le plan suivant, fenêtres de Mme Rolande trop claires, zoom punch-in toutes les 2,5 s, son à -14,8 LUFS.
- Bug trouvé : les aperçus envoyés avec musique étaient MUETS (mauvais format audio) → corrigé.
- Reste : 107 s (idéal ≤ 90 s) → décision de Wilfried : couper du texte ou garder.
- vidIQ : 11 crédits. Analyse vidéo de référence = 10 OU recherche niche = 5 → attendre son choix.

## 19/12 (suite) — Analyse vidIQ + version 40 s
- vidIQ : vidéo de référence analysée (10 crédits, il en reste 1) → la-cite-balance-ep1/REFERENCE_ANALYSE.md.
- v3 (107 s) : cadrage qui change toutes les 1,6 s, sous-titres de 2 mots, bruitage à chaque coupe.
- Demande de Wilfried : plus dynamique, plus clair au début, meilleurs décors, 40 s, nouvelle musique plus basse.
- v40 (38,7 s, 12 plans) : hook de jour (façade en briques) avec des yeux qui épient à chaque fenêtre, trottoir en dalles + route, nouvelle musique (beat2 : drill rebondi, pizzicato, 808 glissée) à -3,5 dB par rapport à avant. Son -14,9 LUFS.
- Coupé : Jessica/Samir/Rolande présentés, la page « 40 000 abonnés », Kenza « Wesh », la carte « 2 semaines plus tôt ». L'histoire reste compréhensible mais va très vite.
