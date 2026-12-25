import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../engine"))
from genlib import make, Q, close, mid, stamp
D = os.path.dirname(os.path.abspath(__file__))
WIDE = {"pos": [0.2, 4.4, 11.5], "pos2": [0.0, 4.0, 9.6], "tgt": [0, 3.0, 0.2], "fov": 42}
HIDE = ["mamanF"]; NOMAM = {"show": ["reineF", "kenzaF"]}
S = [
 ("H1", "cite", ("Cookie dans", 0), {"reineCite": Q(hips=True, look=-0.1)}, {"on": "reineCite", "a": [0.6, -0.1, 9.0], "b": [0.3, -0.3, 4.0], "dy": 0.45},
  [{"type": "hook", "at": 0, "lines": ["DANS MA VILLE…", "*J'AI MENTI À MA MÈRE.*"], "y": 300, "until": "kenza"}, stamp("kenza", "« JE DORS CHEZ KENZA » 🤥", "#7ad7ff", 0.05, 80)], {"city": True}),
 ("F1", "fete", ("J'étais", 0), {"reineF": Q(hips=True, raiseAt="queen", at=[-0.2, 0.6])}, WIDE,
  [stamp("soirée", "SOIRÉE DE L'ANNÉE 🪩", "#b04aff", -0.05, 100, until="musique"), {"type": "crown", "at": "queen", "who": "reineF"}, stamp("queen", "AU MILIEU 👑", "#ffd23f", 0.05, 110)], {"show": ["reineF", "kenzaF"], "sfx": [["lux_shimmer", "musique", -6, 0]]}),
 ("K1", "fete", ("Cookie T'as", 0), {"kenzaF": Q(phone=1, both=False, look=-0.3)}, close("kenzaF", 3.7, 0.5),
  [{"type": "sms", "at": "snap", "fromName": "Snap Map 📍", "avatar": "#ffd23f", "status": "position en direct", "text": "Cookie 👑 est à : SOIRÉE 🪩 (pas chez Kenza)"}, stamp("snap", "SNAP MAP ACTIVÉE 📍", "#ffd23f", -0.05, 100)], {"show": ["reineF", "kenzaF"], "sfx": [["lux_notif", "snap", -4, 0]]}),
 ("C1", "fete", ("Quoi", 0), {"reineF": Q(tilt=-0.12)}, close("reineF", 3.5, 0.55), [stamp("catastrophe", "T'ES UNE CATASTROPHE 💀", "#ff2d55", 0.05, 90)], {"show": ["reineF", "kenzaF"], "shake": True}),
 ("D0", "fete", ("Et là", 0), {"mamanF": {"walk": {"from": [5.6, 4.2], "to": [3.2, 2.6], "dur": 1.8, "ry": [-1.0, -0.6]}}}, {"pos": [-2.2, 4.4, 12.5], "pos2": [-1.8, 4.2, 11.2], "tgt": [3.0, 3.0, 1.8], "fov": 40},
  [stamp("porte", "LA PORTE S'OUVRE… 🚪", "#ffffff", -0.04, 100)], {"crowd": {"look": "mamanF", "at": "porte"}, "sfx": [["riser", "porte", -10, 1]]}),
 ("D1", "fete", ("Bonsoir", 0), {"mamanF": Q(hips=True, at=[3.2, 2.6], ry=-0.3)}, close("mamanF", 3.8, 0.55),
  [{"type": "tag", "at": "bonsoir", "who": "mamanF", "text": "MAMAN 😱"}, stamp("samoussas", "LES SAMOUSSAS 🥟", "#ffb02e", 0.05, 110)], {"crowd": {"look": "mamanF", "at": 0}}),
 ("C2", "fete", ("Maman", 0), {"reineF": Q(tilt=0.12), "mamanF": {"at": [3.2, 2.6], "ry": -0.3}}, close("reineF", 3.3, 0.55),
  [{"type": "flash", "at": "zinzin"}, {"type": "hit", "at": "zinzin"}, stamp("maman", "MAMAN ?! 😱", "#ff8ac0", -0.05, 110, until="zinzin"), stamp("zinzin", "C'EST ZINZIN ! 🤯", "#ffd23f", 0.06, 130)], {"shake": True, "sfx": [["record_scratch", "zinzin", -4, 0]]}),
 ("D2", "fete", ("C'est la fête", 0), {"mamanF": Q(at=[3.2, 2.6], ry=-0.3, hips=True, tilt=0.1)}, close("mamanF", 3.8, 0.55), [stamp("collègue", "LA FÊTE DE SA COLLÈGUE 💃", "#b04aff", -0.05, 80, until="toi"), stamp("toi", "T'ES PAS CHEZ KENZA ? 🤨", "#7ad7ff", 0.05, 90)], {}),
 ("E1", "fete", ("Griller", 0), {"reineF": Q(tilt=-0.1), "mamanF": {"at": [3.2, 2.6], "ry": -0.3}}, close("reineF", 3.2, 0.5),
  [stamp("grill", "GRILLÉE PAR UN SAMOUSSA 🥟", "#ff2d55", -0.05, 80, until="queen"), {"type": "crown", "at": "queen", "who": "reineF"}, stamp("parlé", "LA QUEEN A PARLÉ. 👑", "#ffd23f", 0.04, 100), {"type": "sub", "at": "parlé", "d": 0.6}],
  {"sfx": [["laugh_crowd", "grill", -10, 0]]}),
]
make(D, S, "Snap Map", "« J'ai menti à ma mère » + Snap Map → la mère débarque avec les samoussas",
     {"cite": ["city_people", -3], "fete": ["city_people", -12]},
     fix={"Zanzin": "ZINZIN", "invité": "invitée", "Griller": "Grillée", "snap": "SNAP", "map": "MAP"}, fixp=[("Cookie dans", 0, [""]), ("Daron", 0, [""])])
