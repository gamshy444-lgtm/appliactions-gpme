# Analyse sonore des 3 vidéos de comparaison (27/12/2026)

Chaque seconde : `SON-3-VIDEOS-CHRONOLOGIE.md`. Images du son : `son-kiffer.jpg`, `son-soleil.jpg`, `son-one-life.jpg`.
V1 = « Trouvez un truc qui vous fait kiffer » (29,79 s). V2 = « Viser le soleil » (35,43 s). V3 = « One life » (30,02 s).

## 1. Méthode réelle
**Aucune écoute.** Les 20 passes demandées « à l'oreille » n'ont pas été faites ainsi. Faits à la place : niveaux (ffmpeg), séparation voix / reste (UVR MDX), spectrogrammes regardés, bandes de fréquences, attaques, tempo, notes, largeur stéréo, reconnaissance de sons (Zipformer, CED), transcription (Whisper) et sous-titres.
CERTAIN = mesuré ou net sur le spectrogramme. PROBABLE = plusieurs indices. INCERTAIN = indice faible.

## 2. Vérification des chiffres fournis
| | V1 | V2 | V3 |
|---|---|---|---|
| Fichier entier | -17,3 LUFS, LRA 6,5 | -11,8 LUFS, LRA 2,5 | -12,6 LUFS, LRA 7,6 |
| **Contenu seul** (sans jingle) | **-18,5 LUFS, LRA 3,1** | **-11,9 LUFS, LRA 2,1** | **-12,8 LUFS, LRA 7,6** |
| Crête vraie, contenu seul | -3,7 dBFS | +0,1 dBFS | +0,2 dBFS |
| Tempo annoncé | 108 : non confirmé | 162 : non confirmé | 162 : non confirmé |
| Tempo trouvé | motif de piano de 1,345 s (grille ~134, ou 89 BPM) | pas de batterie ; accords tous les 5,34 s (90 BPM si 8 temps) | **~96 BPM**, boucle de ~2,5 s |
| Tonalité | fa# majeur ou voisine, PROBABLE | do mineur, INCERTAIN | centre sol# / la bémol, PROBABLE |
| Voix / musique | voix ~7 dB plus forte | ~9 dB | ~12 dB |
| Hauteur de voix médiane | 130 Hz | 153 Hz | 213 Hz |
| Aigus | coupés vers 12 kHz | idem | idem |

## 3. La fin : mystère résolu
Le contenu s'arrête à 25,76 s (V1), 31,40 s (V2) et 26,00 s (V3). Le son fort qui suit, puis le silence à 27,3 / 32,9 / 27,5 s, **appartiennent à l'écran de fin TikTok ajouté au téléchargement**. Ce n'est pas un choix du monteur. CERTAIN (visible à l'image au même instant).
Ce silence est total (zéro numérique). Il ne faut pas le reproduire.
Vraies fins :
- V1 : derniers mots « je kiff trop », la musique s'éteint depuis ~24,4 s. Pas d'impact final.
- V2 : dernier mot « talent », la basse et le synthé s'éteignent entre 31,0 et 31,4 s. Pas d'impact final.
- V3 : dernier mot « out », le piano s'éteint en 0,3 s. Pas d'impact final.

## 4. Vidéo 1 : construction
| Début | Fin | Élément | Fonction | Certitude |
|---|---|---|---|---|
| 0,0 | ~1,8 | Sifflement qui monte de ~4 à ~10 kHz | lance la vidéo | CERTAIN |
| 0,0 | 16,4 | Piano en boucle rapide, motif de 5 notes (2+2+2+3+3) | mouvement | motif CERTAIN, piano PROBABLE |
| 4,6 | 6,4 | Piano plus fort, sur « c'est le problème » | relance | CERTAIN |
| 6,7 | 11,3 | Musique en retrait, « Bah... ça, j'aime » | laisse la voix | CERTAIN |
| 16,48 | 16,75 | Boom descendant, juste après « kiff » | bascule | CERTAIN |
| 16,75 | 23,0 | Basse tenue ~46 Hz, musique plus dense | puissance | CERTAIN |
| 23,0 | 23,6 | Trou de basse, sur « comme un ouf » | attente | CERTAIN |
| 23,63 | 25,4 | 2e boom, basse qui s'éteint | chute finale | CERTAIN |
Pas de batterie repérée.

## 5. Vidéo 2 : construction
| Début | Fin | Élément | Fonction | Certitude |
|---|---|---|---|---|
| 0,02 | 2,6 | Accord de synthé grave et large, puis extinction | choc d'entrée | CERTAIN |
| 2,6 | 5,35 | Presque aucune musique | la voix porte seule | CERTAIN |
| 5,37 / 10,72 / 16,03 / 18,35 | | Nouveaux accords | relancent chaque idée | CERTAIN |
| 21,38 | 31,4 | Basse tenue très grave (~32 Hz puis ~43-48 Hz), calée sur la coupe de 21,36 s | grand moment : « ça demande beaucoup de travail » | CERTAIN |
| 21,4 | 31,0 | Synthé aigu dont les notes glissent | émotion | CERTAIN (instrument exact INCERTAIN) |
Pas de batterie repérée. La voix est forte et presque constante : LRA de 2,1, donc très peu d'écart entre calme et fort. Cela rend la vidéo puissante, mais avec moins de relief. Loudness élevé ne veut pas dire meilleure qualité.

## 6. Vidéo 3 : construction
| Début | Fin | Élément | Fonction | Certitude |
|---|---|---|---|---|
| 0,0 | 0,75 | Voix « One life », au centre | accroche | CERTAIN |
| 0,78 | 5,8 | Musique très large, sans aucun grave, motif découpé et répété | porte la rafale d'images | CERTAIN ; voix chantées PROBABLE |
| 5,8 | 9,2 | Voix « Just one. Why aren't we... », musique presque effacée | concentre sur la question | CERTAIN |
| 9,2 | 10,95 | Notes seules qui montent | passage vers l'émotion | CERTAIN |
| 10,95 | 25,7 | Boucle de piano, ~96 BPM | émotion et élan | boucle CERTAINE, piano PROBABLE |
| 18,0 | 18,4 | Pause de voix après « nuts » | laisse respirer | CERTAIN |
| 20,9 | 25,6 | Petites percussions aiguës, dès « I'd rather you » | montée finale | PROBABLE |
Pas de grosse basse ni de boom, contrairement aux deux autres.
**La même boucle que « Why not you » ?** PROBABLE. Ressemblance de 0,53 entre les deux, contre 0,61 quand on compare la boucle à elle-même et 0,09 à 0,16 avec d'autres musiques. Même compte, même tempo.

## 7. Coupes et sons
Part des coupes à moins de 0,06 s d'une attaque du son :
- V1 : 56 % contre 38 % au hasard, seulement 9 coupes : pas prouvé.
- V2 : 42 % contre 32 % : pas prouvé, sauf la bascule de 21,4 s.
- V3 : **53 % contre 27 % : synchro réelle** (p = 0,003). Dans la rafale : 1,27 / 1,67 / 1,93 / 2,53 / 2,67 / 3,30 / 3,77 / 5,03 / 5,23 s.

## 8. Bilan des 20 passes
| Passe | État |
|---|---|
| 1 Écoute globale | Non faite ; remplacée par spectrogrammes et niveaux |
| 2 Musique | Structure trouvée ; titres inconnus |
| 3 Basses | Faite par mesure |
| 4 Percussions | Faite ; pas de batterie en V1 et V2, légère en V3 |
| 5 Mélodie, harmonie | Partielle : motifs, tonalité approchée, pas d'accords exacts |
| 6 Textures | Partielle |
| 7 Effets | Faite : 1 montée et 2 booms en V1 ; aucun effet isolé sûr en V2 et V3 |
| 8 Voix | Faite : texte, hauteur, pauses ; pas l'émotion |
| 9 Arrière-plan | Partielle ; aucune foule détectée |
| 10 Microsons | Partielle : sous la voix, impossible à garantir |
| 11 Fréquences | Faite |
| 12 Dynamique | Faite |
| 13 Stéréo | Faite : voix au centre, musique large |
| 14 Réverbération, delay | Non mesurable de façon fiable |
| 15 Synchro image | Faite, comparée au hasard |
| 16 Structure | Faite |
| 17 Mixage | Niveaux mesurés ; réglages d'origine inconnus |
| 18 Mastering | Niveaux et crêtes mesurés |
| 19 Reconstruction | Faite ci-dessous, approchée |
| 20 Audit | Fait |

## 9. Reconstruction (approchée, pas exacte)
1. Poser la voix au centre, puis régler la musique 7, 9 ou 12 dB plus bas selon la vidéo.
2. V1 : piano en boucle de 1,345 s ; sifflement montant 0-1,8 s ; boom à 16,48 ; basse 46 Hz ; trou à 23,0 ; boom à 23,63 ; fondu.
3. V2 : accords à 0,02 / 5,37 / 10,72 / 16,03 / 18,35 qui s'éteignent ; à 21,38 basse tenue et synthé glissant ; fondu à 31,0.
4. V3 : voix seule ; à 0,78 musique large coupée sous ~250 Hz, images sur ses attaques ; à 5,8 on la baisse ; notes seules à 9,2 ; boucle de piano à 10,95 ; percussions fines à 20,9 ; fondu court à 25,7.
5. Couper avant l'écran TikTok.

## 10. Inconnu
Titres, instruments exacts, accords, paroles chantées, réverbération, compresseurs et filtres utilisés, sons couverts par la voix. « Reproduire exactement » est impossible sans les pistes d'origine.

## 11. Pronostic de succès (aucune vue connue)
« One life » reste le choix, à ~60 %. Le son va dans ce sens : accroche nue, puis rafale calée sur la musique, puis retour au calme. Cela ne prouve pas la cause du succès.
