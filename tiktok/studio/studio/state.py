"""État partagé du studio (LangGraph). Les listes « journal » sont en ajout seul : rien n'est perdu."""
import operator
from typing import Annotated, Any, TypedDict


class StudioState(TypedDict, total=False):
    # Cadre du projet
    objective: str
    brief: str                     # thème / consigne de l'utilisateur pour cette vidéo
    # Livrables courants (dernière version de chaque agent)
    research: dict
    concept: dict
    story: dict
    dialogue: dict
    visuals: dict
    production: dict
    # Mémoire et communication
    versions: Annotated[list, operator.add]     # chaque sortie d'agent, versionnée
    messages: Annotated[list, operator.add]     # messages agent → agent (livrables, retours, notes)
    critiques: Annotated[list, operator.add]    # rapports du Critique
    qc_reports: Annotated[list, operator.add]   # rapports du Contrôle qualité
    escalations: Annotated[list, operator.add]  # décisions de l'Orchestrateur
    reservations: Annotated[list, operator.add]
    active_feedback: dict          # {agent: [problèmes à corriger]} — écrit uniquement par le routeur
    # Contrôle du flux
    revision: int                  # cycles Critique → révision effectués
    qc_rounds: int
    bonus_cycle_used: bool
    route: Any                     # décision de routage du dernier nœud de décision
    calls: Annotated[int, operator.add]
    cost_usd: Annotated[float, operator.add]
    status: str                    # running | approved | rejected | aborted | budget_exhausted
    final_scores: dict
    checks: list                   # contrôles automatiques (durée, cohérence, sections)
    escalation_ctx: dict           # dossier transmis à l’Orchestrateur lors d’une escalade
