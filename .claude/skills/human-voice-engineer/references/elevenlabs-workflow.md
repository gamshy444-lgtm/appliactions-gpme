# Workflow ElevenLabs — principes documentés

## Ce que les informations publiques permettent d'affirmer

ElevenLabs décrit publiquement plusieurs briques :
- La synthèse TTS transforme un texte en audio avec intonation, rythme et expressivité.
- Le traitement du texte comprend normalisation et analyse linguistique; la prosodie contribue à l'accentuation et au rythme.
- Les descriptions publiques de clonage vocal évoquent l'extraction de caractéristiques telles que hauteur, timbre, prosodie et respiration, puis une représentation de locuteur (speaker embedding) utilisée par un modèle de synthèse pré-entraîné.
- Voice Design crée une voix à partir d'une description textuelle et peut générer plusieurs propositions.
- Une architecture de conversation peut séparer reconnaissance vocale, modèle de langage et synthèse vocale.

Ces éléments sont des explications générales publiées par ElevenLabs. Ils ne révèlent pas les corpus privés, les hyperparamètres, les détails d'entraînement ni l'architecture complète de ses modèles commerciaux.

## Choisir une méthode

### Voice Design
À utiliser pour explorer une voix fictive qui n'existe pas dans la bibliothèque. Décrire précisément langue/variété, genre, tranche d'âge fictive, qualité audio, persona, émotion, timbre, rythme et style de diction. Générer plusieurs propositions, comparer et sélectionner celle qui convient.
La documentation indique que la qualité peut varier et recommande une Professional Voice Clone adaptée lorsqu'une qualité de production et une cohérence maximales sont nécessaires.

### Professional Voice Clone
À réserver à une voix source autorisée. Obtenir et conserver le consentement explicite et vérifier les exigences de la plateforme. Une source propre, cohérente et représentative améliore la qualité; éviter les enregistrements bruyants ou fortement traités.

### Text to Speech
Sélectionner un modèle qui correspond au besoin : narration, expressivité, dialogue, multilingue ou faible latence. Vérifier les fonctions prises en charge par la version choisie, notamment balises audio, vitesse et réglages de voix.

## Prompt Voice Design — structure recommandée

Utiliser cette structure, puis l'adapter :

Native [langue et variété]. [Genre vocal], [tranche d'âge fictive]. [Qualité audio].
Persona: [2–5 mots]. Emotion: [2–3 adjectifs].
[1–2 phrases décrivant timbre, rythme, proximité, diction et intention.]

Exemple de voix fictive adulte :
"Native French, France. Female, young adult. Studio quality.
Persona: friendly, spontaneous, confident. Emotion: warm, playful, sincere.
A clear, medium-high voice with a soft warm texture and natural conversational phrasing. Speaks at a relaxed, variable pace, with light emphasis on key words and genuine-sounding sentence endings."

Exemple de voix masculine adulte :
"Native French, France. Male, young adult. Studio quality.
Persona: relaxed, approachable, witty. Emotion: warm, lightly amused, confident.
A medium-low, warm voice with clear articulation and subtle texture. Natural conversational rhythm, varied intonation, unforced pauses and restrained expressiveness."

Ne pas demander d'imiter une personne réelle. Ne pas spécifier une voix mineure pour un usage ambigu; si un personnage de 17 ans est demandé, rester dans une représentation non sexualisée, fictive et adaptée à son âge.

## Réglages TTS — règles de prudence

Les noms et plages de paramètres changent selon les modèles et les versions. Vérifier la documentation de l'interface/API avant chaque usage.

Sur les réglages classiques qui les exposent :
- **Stability** : contrôle la stabilité et la variabilité entre générations. Une valeur trop haute peut réduire l'expressivité; une valeur plus basse peut donner plus de variation mais aussi moins de constance.
- **Similarity** : contrôle l'adhérence à la voix de référence. Une valeur élevée sur une source de mauvaise qualité peut aussi reproduire ses défauts.
- **Style exaggeration** : accentue le style de la voix; peut rendre le résultat moins stable et augmenter le coût de calcul/latence. La documentation ElevenLabs recommande généralement de le laisser à 0, sauf besoin démontré.
- **Speaker boost** : renforce la similarité à la voix d'origine sur les modèles compatibles; peut augmenter la latence.
- **Speed** : vitesse relative; 1.0 correspond à la vitesse neutre dans les réglages qui l'exposent. Éviter les extrêmes qui dégradent l'articulation.

Valeurs de départ : la documentation produit cite comme point de départ courant environ Stability 50, Similarity 75, Style 0; ce n'est pas une garantie ni une règle universelle. Ajuster à l'oreille et au modèle. Ne pas recopier ces chiffres sur un modèle qui n'expose pas ces paramètres.

## Balises audio et ponctuation

Si le modèle choisi prend en charge les balises audio, consulter sa documentation spécifique. Ne pas supposer que les balises d'un modèle fonctionnent sur un autre. Utiliser les balises avec parcimonie et vérifier le rendu.

## API et automatisation

Si l'utilisateur demande une intégration :
1. Identifier la version actuelle de l'API et le SDK officiel.
2. Utiliser les endpoints et schémas documentés.
3. Garder les clés API dans des variables d'environnement ou un gestionnaire de secrets; ne jamais les écrire en clair dans le Skill.
4. Vérifier les limites de compte, crédits, droits de voix et formats audio.
5. Gérer les erreurs, délais, quotas et reprises.
6. Ne pas envoyer de données vocales sensibles sans autorisation.

## Liens officiels à vérifier à chaque mise à jour

- Text to Speech: https://elevenlabs.io/docs/overview/capabilities/text-to-speech
- Voice Design: https://elevenlabs.io/docs/eleven-creative/voices/voice-design/
- Text to Speech product guide: https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech
- Voice settings API: https://elevenlabs.io/docs/api-reference/voices/settings/update
- Voice cloning explainer: https://elevenlabs.io/blog/what-is-voice-cloning
- Public explanation of TTS: https://elevenlabs.io/blog/how-text-to-speech-technology-works
- Interaction architecture: https://elevenlabs.io/blog/interaction-models

Toujours vérifier que les pages et réglages sont encore actuels avant de fournir des valeurs précises.
