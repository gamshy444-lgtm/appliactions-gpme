# Vidéo Ngannou, version 2 (27/12/2026)

## Ce que l'utilisateur a dit de la version 1
- Texte bien placé, mais typographie et couleurs pas bonnes ; veut un dégradé comme la vidéo Eto'o.
- Bande-son et transitions moins bonnes que dans ses modèles.
- Veut une boucle de contrôle qui cherche ce qui ne va pas.
- Rose/orange/jaune : « il y a le dégradé, mais c'est pas les bonnes couleurs », veut plus premium et en rapport avec la vidéo.

## Ce qui a changé
- Police type Helvetica (TeX Gyre Heros Bold), très serrée.
- Dégradé rouge sang > cuivre > champagne, qui fonce sur les zones claires. Or réservé à « champion ».
- Chemise désaturée pour ne plus concurrencer le texte.
- Transitions : il reste détouré devant pendant que l'image change derrière, puis sort ; ou il entre en glissant ; entre deux illustrations, on traverse l'image.
- Rafale : pile de photos posées une par une dans un studio gris, sujets en relief.
- Son : vrais enregistrements (piano, cordes, cor, tambours) à la place du synthétiseur, effets calés sur chaque coupe.

## Boucle de contrôle
`python controle.py video.mp4` (volume, équilibre du son, images figées, flashs), puis reconnaissance de la voix, puis planche d'images.
Défauts trouvés et corrigés : grondement 12 % > 1,2 % ; photos trop zoomées ; plan trop sombre ; détourage coupé à l'oreille ; « est devenu » illisible ; voix couverte par la musique.

## Limites
- Son contrôlé par mesures, jamais à l'oreille.
- Reconnaissance vocale encore hésitante sur « à chaque fois il fallait recommencer » (version « pas de stylo ») et sur « pas d'amis » : à vérifier à l'oreille.
