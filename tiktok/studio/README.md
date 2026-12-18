# Studio TikTok multi-agents

Ce studio produit le paquet complet d'une vidéo TikTok française de storytelling en animation 3D. Le format est vertical 9:16, pour 45 à 60 secondes.

Neuf agents spécialisés collaborent dans un graphe orienté. Ils se renvoient le travail jusqu'à ce que chaque critère qualité atteigne au moins 8/10, avec un nombre de révisions limité.

## Lancer

```bash
cd tiktok/studio
pip install langgraph pytest        # une fois
python3 run.py --brief "ton thème ou ta consigne"   # production réelle
python3 run.py --graph              # affiche le graphe (Mermaid)
python3 -m pytest -q tests          # tests du routage (sans appel modèle)
```

Chaque lancement crée un dossier `runs/<horodatage>/` qui contient :

| Fichier | Contenu |
|---|---|
| `PACKAGE.md` | Le livrable : les 15 sections, le rapport qualité et l'historique des révisions. |
| `state.json` | L'état partagé complet, avec toutes les versions de chaque agent. |
| `events.jsonl` | Chaque mise à jour du graphe, nœud par nœud. |
| `run.log` | Le journal lisible : qui a travaillé, combien de temps, à quel coût, avec quelles notes. |

Le code de sortie vaut 0 si la vidéo est approuvée, et 2 sinon.

## Architecture

```mermaid
flowchart TD
  O0["ORCHESTRATOR (démarrage)"] --> R["01 RESEARCHER"]
  R --> S["02 STRATEGIST"] --> W["03 STORYWRITER"]
  W --> D["04 DIALOGUE"] & C["05 CREATIVE DIRECTOR"]
  D --> P["06 VIDEO PRODUCER"]
  C --> P
  P --> K["07 CRITIC"]
  K -->|"toutes notes ≥ 8 et 0 critique"| Q["08 QUALITY CONTROL"]
  K -->|"échec, cycle ≤ 3"| F["FEEDBACK ROUTER"]
  K -->|"3 cycles épuisés"| O["09 ORCHESTRATOR (escalade)"]
  F -.->|"agent responsable le plus en amont"| R & S & W & D & C & P
  Q -->|approuvé| Z["FINAL VIDEO PACKAGE"]
  Q -->|"rejet ≤ 2"| F
  Q -->|"rejet final"| O
  O -->|"reroute (1 fois)"| F
  O -->|"accepter avec réserves"| Q
  O -->|abandon| Z
```

Ce graphe reprend ton schéma (Orchestrator → … → Critic → score ≥ 8 ? → Feedback Router / Quality Control) avec quatre ajouts :

- **Dialogues et visuels en parallèle.** Les deux agents partent de l'histoire et ne dépendent pas l'un de l'autre.
- **Routeur plus large.** Il peut renvoyer à n'importe quel agent fautif, y compris le Stratège et le Producteur. Il relance l'agent le plus en amont parmi les fautifs, puis l'aval se recalcule automatiquement. Par exemple, un retour au Scénariste relance aussi le Dialogue, le Directeur créatif et le Producteur. Un retour au Dialogue seul ne relance que le Dialogue et le Producteur.
- **Le Contrôle qualité peut rejeter.** Il renvoie alors dans la même boucle de correction.
- **L'Orchestrateur décide en cas de blocage.** Quand les révisions sont épuisées, il choisit de réessayer une seule fois avec une consigne de synthèse, d'accepter avec réserves ou d'abandonner.

### Fichiers

| Fichier | Rôle |
|---|---|
| `config/studio.toml` | Modèles par agent, seuils, nombre de révisions, budget, timeouts, outils. |
| `agents/*.md` | Les instructions individuelles des 9 agents, plus les règles communes (`_commun.md`). |
| `studio/schemas.py` | Le schéma JSON de sortie de chaque agent, imposé au modèle. |
| `studio/state.py` | L'état partagé : livrables, versions, messages, critiques, rapports QC, escalades, compteurs. |
| `studio/agents.py` | Ce que chaque agent reçoit : seulement la partie de l'état utile à son rôle. |
| `studio/graph.py` | Les nœuds, le routage conditionnel, les boucles, les limites et l'orchestration. |
| `studio/checks.py` | Les contrôles automatiques, sans modèle. Voir la section Qualité. |
| `studio/llm.py` | L'exécution réelle d'un agent, avec reprises sur erreur et timeout. |
| `studio/render.py` | L'assemblage du paquet final en 15 sections. |
| `run.py` | Le lanceur : sauvegarde l'état à chaque étape et gère les erreurs. |
| `tests/test_graph.py` | Les 9 tests du routage, de la boucle, des limites et des pannes. |

### Ce qui est réellement exécuté (pas de simulation)

Chaque agent est un appel modèle séparé, un processus `claude -p` indépendant :

- son propre prompt système, sans mémoire partagée avec les autres ;
- sa sortie contrainte par son schéma JSON (`--json-schema`) ;
- seulement ses propres outils : le Chercheur a la recherche web, les autres n'ont aucun outil ;
- une isolation complète (`--setting-sources=`, `--strict-mcp-config`, `--no-session-persistence`, dossier de travail vide) : aucun hook ni réglage de la session principale n'est hérité.

Les agents ne se parlent pas en direct. Ils communiquent par l'état partagé :

- livrables versionnés ;
- messages `from` / `to` : livrable, retour, demande de révision, et note du Dialogue au Scénariste ;
- `active_feedback`, que le routeur remplit par agent.

C'est ainsi que les retours du Critique arrivent chez le bon agent. L'agent qui reçoit un retour passe en mode **RÉVISION** : il reçoit sa version précédente et la liste des points à corriger, puis doit expliquer ses changements dans `changelog`.

À chaque cycle, le Critique reçoit ses retours précédents. Il doit vérifier point par point s'ils sont corrigés, pour éviter de répéter les mêmes retours.

### Qualité et limites d'exécution

- **Notation.** Sept critères sont notés de 1 à 10 : hook, cohérence de l'histoire, dialogues, cohérence des personnages, qualité visuelle, potentiel d'engagement, prêt pour la production.
- **Règle de passage appliquée par le code.** Il faut toutes les notes ≥ 8 et aucun problème critique. Si le Critique dit « pass » avec une note de 7, le code requalifie le verdict en échec.
- **Contrôles automatiques avant le QC**, sans modèle :
  - durée entre 45 et 60 s, avec des timecodes continus ;
  - mêmes numéros de scène chez tous les agents ;
  - une fiche visuelle par personnage, recopiée mot pour mot dans les prompts ;
  - les 15 sections remplies.
- **Limites :**
  - 3 cycles de révision maximum (Critique) ;
  - 2 rejets QC maximum ;
  - 1 relance bonus par l'Orchestrateur ;
  - 45 appels d'agents maximum ;
  - limite de récursion LangGraph à 120 ;
  - timeout et 2 reprises par appel.
- **Panne d'un agent.** L'état est sauvegardé, le statut passe à `error` et le paquet partiel est écrit.

### Limites connues

- Le studio produit le **paquet de production** : scénario, dialogues, prompts d'images, plan caméra, voix, sous-titres et montage. Il ne génère pas encore les images, les voix ni la vidéo finale. C'est l'étape suivante, branchable sur le moteur de rendu `historia/render` et sur les voix OmniVoice.
- Une note de 8/10 est un jugement de modèle, pas une mesure d'audience. Le système n'invente pas de statistiques et ne promet aucune viralité.
- Le Chercheur utilise la recherche web quand elle est disponible. Sinon, il doit signaler que ses tendances ne sont pas vérifiées.
- Coût indicatif : quelques dizaines de centimes à 1-2 $ par vidéo selon le nombre de révisions. Le Critique, le QC et l'Orchestrateur tournent sur le modèle le plus fort ; les autres agents tournent sur un modèle plus rapide.
