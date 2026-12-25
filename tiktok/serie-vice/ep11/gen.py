import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../engine"))
from genlib import make, Q, close, mid, stamp
D = os.path.dirname(os.path.abspath(__file__))
WIDE = {"pos": [0.2, 4.4, 11.5], "pos2": [0.0, 4.0, 9.6], "tgt": [0, 3.0, 0.2], "fov": 42}
S = [
 ("H1", "cite", ("Cookie dans", 0), {"reineCite": Q(hips=True, raiseAt="queen")}, {"on": "reineCite", "a": [0.6, -0.1, 9.0], "b": [0.3, -0.3, 4.0], "dy": 0.45},
  [{"type": "hook", "at": 0, "lines": ["DANS MA VILLE…", "*C'EST MES RÈGLES.*"], "y": 300, "until": "règle"}, {"type": "crown", "at": "queen", "who": "reineCite"},
   stamp("règle", "RÈGLE N°3 ☝️", "#ffd23f", -0.06, 110, until="personne"), stamp("personne", "PERSONNE TOUCHE À MON EX 🚫", "#ff2d55", 0.05, 80)], {"city": True, "sfx": [["lux_hit", "queen", -4, 1]]}),
 ("S1", "fenetre", ("Et hier", 0), {"sabW": {"phone": 1, "look": 0.2, "nod": 0.08}}, close("sabW", 3.6, 0.45),
  [{"type": "tag", "at": "sabrina", "who": "sabW", "text": "SABRINA"}, {"type": "sms", "at": "story", "fromName": "Sabrina 💜 (story)", "avatar": "#b89ae8", "status": "avec Ryan 🤍", "text": "Mon cœur m'a emmenée au grec 🥙❤️"}], {"sfx": [["lux_notif", "story", -4, 0]]}),
 ("C1", "chambre", ("Au Grec", 0), {"reineCh": Q(tilt=-0.1, phone=0.8)}, close("reineCh", 3.4, 0.55), [stamp("grec", "AU GREC ?! 🥙", "#ffb02e", 0.05, 120), stamp("bouffonne", "LA BOUFFONNE 🤡", "#ff2d55", -0.05, 110)], {"shake": True}),
 ("G1", "grec", ("Donc j'ai", 0), {"reineG": Q(hips=True, walk={"from": [-5.5, 3.0], "to": [-1.6, 0.9], "dur": 2.2, "ry": [0.9, 0.5]})}, WIDE,
  [stamp("cité", "TOUTE LA CITÉ 👀", "#ffd23f", -0.05, 110)], {"crowd": {"look": "reineG", "at": "débarqué"}, "sfx": [["slam", "débarqué", -6, 0]]}),
 ("R1", "grec", ("J'ai pris", 0), {"rolandeG": Q(hips=True, look=0.2)}, close("rolandeG", 3.8, 0.55), [{"type": "tag", "at": "gilet", "who": "rolandeG", "text": "MME ROLANDE"}, stamp("rate", "ELLE RATE PAS ÇA 🍿", "#ffd23f", 0.05, 100)], {"crowd": {"look": "reineG", "at": 0}}),
 ("G2", "grec", ("Sabrina t'as", 0), {"reineG": Q(bothAt="pleurer", tilt=-0.1)}, close("reineG", 3.6, 0.55),
  [stamp("cassé", "RÈGLE N°3 ❌", "#ff2d55", -0.06, 120, until="ryan"), stamp("ex", "C'EST MON EX 💔", "#ff8ac0", 0.05, 110, until="pleurer"), stamp("pleurer", "VA PLEURER CHEZ TA DARONNE 😭", "#ff2d55", -0.05, 70)], {"shake": True, "crowd": {"look": "reineG", "at": 0}}),
 ("Y1", "grec", ("Cookie on", 0), {"ryanG": Q(look=0.1)}, close("ryanG", 3.8, 0.6),
  [{"type": "tag", "at": "cookie", "who": "ryanG", "text": "RYAN"}, stamp("jamais", "JAMAIS SORTIS ENSEMBLE 💀", "#7ad7ff", -0.05, 90, until="vent"), stamp("vent", "UN VENT EN 4E 🌬️", "#ffffff", 0.05, 110)], {"crowd": {"look": "ryanG", "at": 0}, "sfx": [["record_scratch", "jamais", -4, 0]]}),
 ("K1", "grec", ("Mais la honte", 0), {"kenzaG": Q(hips=True, look=-0.2)}, close("kenzaG", 3.8, 0.55), [stamp("honte", "LA HONTE 😭😭", "#ff8ac0", -0.06, 130)], {"crowd": {"look": "reineG", "at": 0}, "sfx": [["laugh_crowd", "honte", -8, 0]]}),
 ("E1", "grec", ("Règle numéro 5", 0), {"reineG": Q(hips=True, tilt=0.12, raiseAt="queen")}, close("reineG", 3.6, 0.55),
  [stamp("règle", "RÈGLE N°5 👑", "#ffd23f", -0.05, 120, until="ryan"), {"type": "crown", "at": "queen", "who": "reineG"}, stamp("samedi", "T'ES LIBRE SAMEDI ? 😏", "#ff8ac0", 0.05, 100, until="parlé")], {"crowd": {"look": "reineG", "at": 0}}),
 ("E2", "cite", ("La queen a parlé", 0), {"reineCite": Q(hips=True)}, {"on": "reineCite", "a": [0.2, -0.2, 3.6], "b": [0.1, -0.2, 3.0], "dy": 0.45},
  [{"type": "crown", "at": "queen", "who": "reineCite"}, stamp("parlé", "LA QUEEN A PARLÉ. 👑", "#ffd23f", -0.04, 100), {"type": "sub", "at": "parlé", "d": 0.6}], {"city": True, "sfx": [["lux_hit", "parlé", -6, 1]]}),
]
make(D, S, "Mes règles (Partie 2)", "« C'est mes règles » + règle n°3 : personne touche à mon ex",
     {"cite": ["city_people", -3], "chambre": ["room_tone", -4], "fenetre": ["night_city", -5], "grec": ["city_people", -12]},
     fix={"coeur": "cœur", "emmené": "emmenée"}, fixp=[("Cookie dans", 0, [""])])
