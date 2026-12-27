# Rapport sonore des 4 vidéos (27/12/2026)

Chronologie de chaque seconde : `SON-CHRONOLOGIE.md`. Spectrogrammes : `son-video-1.jpg` à `son-video-4.jpg` (temps en bas, graves en bas de chaque bande, traits bleus = coupes).

## 1. Méthode réelle
**Aucune écoute humaine ni par moi.** Le protocole demandait 20 écoutes par vidéo : non fait, impossible pour moi. À la place : mesures de niveau (ffmpeg), séparation voix / musique (UVR MDX), spectrogrammes examinés, détection d'attaques, tempo, tonalité, deux logiciels de reconnaissance de sons (Zipformer et CED), transcription (Whisper).
CERTAIN = mesuré ou net sur le spectrogramme. PROBABLE = plusieurs indices. INCERTAIN = un seul indice.
Limite : la séparation laisse des restes d'une piste dans l'autre.

## 2. Mesures (sans le jingle TikTok de fin)
| | Vidéo 1 | Vidéo 2 | Vidéo 3 | Vidéo 4 |
|---|---|---|---|---|
| Durée utile | 38,7 s | 51,3 s | 25,3 s | 18,7 s |
| Volume intégré | -13,8 LUFS | -19,6 LUFS | -13,4 LUFS | -14,7 LUFS |
| Variation (LRA) | 2,6 LU | 3,3 LU | 5,5 LU | 6,6 LU |
| Crête vraie | -2,3 dB | -4,1 dB | -0,3 dB | +0,3 dB (dépasse) |
| Voix / musique | voix ~12 dB plus forte | ~13 dB jusqu'à 31 s, puis égalité (la basse) | proches | voix ~16 dB plus forte |
| Hauteur de voix médiane | 160 Hz | 131 Hz | 172 Hz | 120 Hz |
| Tempo | indéterminé | ~118 BPM (ou 59) après 31,9 s, PROBABLE | ~95 BPM, PROBABLE | indéterminé |
| Tonalité | indéterminée | indéterminée | centre sol# / la bémol, PROBABLE | do mineur, PROBABLE |
| Voix | centrée | centrée | centrée | centrée |
| Aigus | coupés vers 12 kHz | idem | idem | idem |
Fichiers AAC 44,1 kHz stéréo, ~57-60 kbit/s : la coupure à 12 kHz vient probablement de la compression. Résolution d'origine en bits : impossible à déterminer.

## 3. Événements importants
### Vidéo 1
| Début | Fin | Son | Rôle | Certitude |
|---|---|---|---|---|
| 0,0 | 38,7 | Voix parlée, au centre | message | CERTAIN |
| ~0,6 | 38,7 | Nappe tenue, très basse en volume | ambiance | CERTAIN (instrument INCERTAIN) |
| 2,9 | 5,4 | Souffle large type foule, sur l'image du match | réalisme | PROBABLE (confirmé par l'écoute de l'utilisateur) |
| ~5,5 | 7,0 | Boom grave et longue résonance, sur « le bon joueur » | contraste | CERTAIN |
| 12,0 | 12,9 | Souffle type foule, image du stade | réalisme | PROBABLE |
| 13,0 | 13,3 | Boom court, pendant les photos en cartes | accent | CERTAIN |
| 16,0 | 30,95 | Grave continu, démarre 0,2 s après la coupe | tension | CERTAIN |
| 19,5 | 21,6 | Souffle type foule, le plus fort | réalisme | PROBABLE |
| 30,95 | 31,35 | Le grave s'arrête | vide avant le choc | CERTAIN |
| 31,35 | 38,7 | Le grave revient d'un coup puis s'éteint lentement | relance | CERTAIN |
| 36,0 | 36,9 | Souffle type foule | réalisme | PROBABLE |

### Vidéo 2
| Début | Fin | Son | Rôle | Certitude |
|---|---|---|---|---|
| 0,0 | 51,2 | Voix, au centre | message | CERTAIN |
| 0,0 | ~31,8 | Nappe tenue, très discrète | ambiance | CERTAIN |
| 5,0 | 5,5 | Boom descendant sur « 20 ANS » | appuie le chiffre | CERTAIN |
| 16,0 | 16,7 | Boom descendant sur « 5 MILLIONS » | appuie le chiffre | CERTAIN |
| 13,5 | 14,1 | Pause de voix | respiration | CERTAIN |
| 31,86 | 51,2 | Basse et kicks entrent d'un coup (+18 dB sur la musique) | « drop » | CERTAIN |

### Vidéo 3
| Début | Fin | Son | Rôle | Certitude |
|---|---|---|---|---|
| 0,0 | 2,4 | Voix seule, presque aucun fond | accroche | CERTAIN |
| 2,44 | 18,55 | Piano, arrive avec la rafale « YOU » | émotion | CERTAIN (piano PROBABLE) |
| 2,5 | 5,0 | Plus de voix, piano seul | laisse les images | CERTAIN |
| 5,0 | 18,3 | Voix sur piano | message | CERTAIN |
| 18,6 | 19,6 | Musique coupée, voix seule : « Why not you? » | vide avant le choc | CERTAIN |
| 19,65 | 24,9 | Basse et kicks, énergie maximale | victoire | CERTAIN |
| 19,7 | 24,6 | Voix chantée dans la musique | émotion | PROBABLE |

### Vidéo 4
| Début | Fin | Son | Rôle | Certitude |
|---|---|---|---|---|
| 0,0 | 18,5 | Voix, au centre | message | CERTAIN |
| 0,1 | ~7,0 | Notes tenues, douces, sans grave | ambiance | CERTAIN (instrument INCERTAIN : saxophone, orgue ou synthé) |
| 7,23 | 16,6 | Boom puis grave continu, sur « ça commence à venir » | bascule | CERTAIN |
| 16,7 | 18,5 | Deuxième boom, grave relancé | relance | CERTAIN |
| 18,5 | 18,7 | Extinction rapide | fin | CERTAIN |

## 4. Coupes et sons : vraie synchro ou hasard ?
Part des coupes à moins de 0,06 s d'une attaque de la musique, comparée à des coupes placées au hasard :
- Vidéo 3 : 56 % contre 21 % au hasard. Synchro réelle (p < 0,01).
- Vidéos 1, 2 et 4 : pas de différence solide avec le hasard. Les coupes suivent la parole ; seuls quelques booms marquent des moments choisis.

## 5. Ce que les quatre ont en commun
1. La voix est au centre et la musique large autour.
2. Le début est léger, presque sans grave.
3. Un grave arrive plus tard et change tout (16,0 s / 31,9 s / 19,65 s / 7,2 s).
4. Très peu d'effets : quelques booms bien placés, pas des dizaines de bruitages détectés.
5. Dans les vidéos 1 et 3, un vide juste avant le retour du grave.

## 6. Recette pour notre vidéo de 20 s (proposition, pas un réglage observé)
| Temps | Son |
|---|---|
| 0-2 s | Voix seule |
| 2 s | Piano ou nappe, au centre de la rafale d'images |
| 2-13 s | Voix, musique ~12 dB plus bas ; un boom sur le chiffre ; un bruit réel lié à l'image |
| 13-14 s | Musique coupée, voix seule : la question |
| 14 s | Boom, basse et kicks à ~95 BPM ; images coupées sur les temps (0,32 s ou 0,63 s) |
| 19-20 s | Coupure nette ou extinction |
Volume final : ~-14 LUFS, crête vraie sous -1 dB. Musique et bruitages libres de droits.

## 7. Ce qui reste inconnu
Titres des musiques, instruments exacts des vidéos 1, 2 et 4, émotion de la voix, réverbération exacte, paroles chantées du final de la vidéo 3, petits bruits masqués par la voix, réglages réels de mixage. Les fiches complètes par son, la psychoacoustique et l'analyse d'harmonie du protocole ne sont pas faites : elles demanderaient une écoute.

## 8. Audit
Erreurs corrigées : j'avais écrit que les coupes de la vidéo 1 tombaient sur les chocs (c'est du hasard) et donné des volumes qui incluaient le jingle TikTok.
