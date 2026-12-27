# Voix « Victoria » (ElevenLabs) : profil, mis à jour à chaque clip reçu

## Méthode
1. Wilfried envoie un audio ElevenLabs (Victoria) + le texte utilisé.
2. On le range dans clips/ (NN_nom.mp3) et on lance : python3 analyse.py clips/*.mp3
3. Le profil ci-dessous et profil.json sont mis à jour : hauteur, débit, expressivité, timbre, pauses.
4. Objectif : 10 à 30 min de voix propre (sans musique ni bruitages) avant d'essayer un clone local
   (OmniVoice ou Chatterbox, déjà en cache), puis comparaison mesurée clone vs original.

## Clip 01 : ines.mp3 (ép. 1 La Poucave), 81 s
| Mesure | Valeur | Ce que ça veut dire |
|---|---|---|
| Hauteur médiane (F0) | 239 Hz | voix féminine jeune, plutôt aiguë |
| Plage F0 (10–90 %) | 170 → 327 Hz | monte haut sur les vannes |
| Expressivité | 11,3 demi-tons | très expressive (une voix plate fait 4 à 6) |
| Débit | 4,1 mots/s quand elle parle | rapide, ton « potin » |
| Pauses | 0,33 s en moyenne, 15 longues | coupe beaucoup, rythme haché |
| Timbre (centroïde) | 1 770 Hz | voix claire, assez brillante |
| Dynamique | 21 dB | grosses variations de volume (chuchote / crie) |

## Ce qu'il faut pour un bon clone
- Uniquement la voix, sans musique ni bruitages, en .mp3 ou .wav d'origine.
- Varier les émotions : excitée, chuchotée, moqueuse, triste, en colère.
- Toujours envoyer le texte exact avec l'audio (pour aligner mot à mot).

## Clip 02 : texte trash « fans de moi » (ElevenLabs v3, s50 sim75), 41,7 s
| Mesure | Clip 01 | Clip 02 |
|---|---|---|
| Hauteur médiane | 239 Hz | 239 Hz (même voix, confirmé) |
| Plage F0 (10–90 %) | 170 → 327 Hz | 170 → 381 Hz (monte plus haut : plus excitée) |
| Expressivité | 11,3 demi-tons | 13,9 demi-tons |
| Débit | 4,1 mots/s | 3,3 mots/s |
| Pauses longues | 15 | 1 (enchaîne sans respirer) |
| Timbre | 1 770 Hz | 2 120 Hz (plus brillant, plus « cri ») |

Problèmes entendus par la transcription :
- La phrase « Dont Cookie fan officiel ! Avec le wifi du grec ! Periodt ! » a été SAUTÉE → le twist n'est plus préparé.
- « Croc » final mal prononcé (compris « Mago »).
- « Cookie » compris « coup qui », « Bande de » compris « Bomb de » (chuchoté).
Nom du fichier : « pvc » = Professional Voice Clone → voix d'une vraie personne de la Voice Library.

## Clip 03 : histoire A « mariage », s50 sim75
- Texte complet : aucune phrase sautée (mieux que le clip 02).
- « Vice » prononcé à l'anglaise → écrit « VIIIISSE » dans les textes suivants.
- « soi-disant » compris « soit dix ans » : à vérifier à l'oreille.

## Clip 04 : histoire B « téléphone de ma sœur », 42,2 s
- Complet, rien de sauté. Le plus expressif (15,2 demi-tons, monte à 397 Hz), débit 4,2 mots/s.
- ❌ Le hook sort « Dans LA ville » au lieu de « Dans MA ville ».
- « VIIIISSE » sort « Vise » → abandonné, on passe à « que du vice » dans une phrase française.
