import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../engine"))
from genlib import make, Q, close, mid, stamp
D = os.path.dirname(os.path.abspath(__file__))
WIDE = {"pos": [-1.0, 3.6, 11.0], "pos2": [-0.6, 3.4, 9.4], "tgt": [-0.6, 2.9, 1.0], "fov": 44}
S = [
 ("H1", "parking", ("Cookie dans", 0), {"zekoP": Q(hips=True, nod=0.12), "reineP": {"look": 0.4, "hips": True}}, WIDE,
  [{"type": "hook", "at": 0, "lines": ["DANS MA VILLE…", "*ZEKO TOURNE UN CLIP.*"], "y": 300, "until": "underground"}, {"type": "tag", "at": "zeko", "who": "zekoP", "text": "ZEKO"},
   stamp("underground", "RAPPEUR UNDERGROUND 🎤", "#ffd23f", -0.05, 90), {"type": "rec", "at": "clip"}], {"sfx": [["lux_hit", "zeko", -4, 1]]}),
 ("C1", "parking", ("Moi la", 0), {"reineP": Q(hips=True, raiseAt="queen")}, close("reineP", 3.6, 0.55),
  [{"type": "crown", "at": "queen", "who": "reineP"}, stamp("talon", "EN TALONS 👠", "#ff8ac0", 0.05, 110, until="évidemment"), stamp("meuf", "LA MEUF DU CLIP 💅", "#ff5fb7", -0.05, 110)], {}),
 ("Z1", "parking", ("Non toi", 0), {"zekoP": Q(nod=0.05)}, close("zekoP", 3.8, 0.6), [stamp("derrière", "JUSTE DERRIÈRE 🙄", "#ffffff", -0.05, 100, until="deux"), stamp("deux", "2 SECONDES. ⏱️", "#7ad7ff", 0.05, 130)], {"sfx": [["record_scratch", "deux", -4, 0]]}),
 ("C2", "parking", ("Deux secondes", 1), {"reineP": Q(bothAt="rappeur", tilt=-0.12)}, close("reineP", 3.4, 0.55),
  [stamp("deux", "DEUX SECONDES ?! 😤", "#ff2d55", -0.06, 110, until="rappeur"), stamp("rappeur", "RAPPEUR DE PARKING 🚗", "#ffd23f", 0.05, 100)], {"shake": True}),
 ("A1", "parking", ("Action", 0), {"reineP": {"walk": {"from": [-4.4, 1.0], "to": [-1.4, 1.6], "dur": 2.4, "ry": [1.0, 0.4]}, "hips": True}, "zekoP": {"hips": True, "nod": 0.15}}, {"pos": [-1.6, 3.4, 10.5], "pos2": [-1.4, 3.2, 9.0], "tgt": [-1.4, 2.6, 1.2], "fov": 44},
  [{"type": "rec", "at": "action"}, stamp("action", "ACTION 🎬", "#ffffff", -0.04, 110, until="casse"), {"type": "flash", "at": "casse"}, {"type": "hit", "at": "casse"}, stamp("casse", "CRAC 👠💥", "#ff2d55", 0.06, 140)],
  {"shake": True, "sfx": [["clack", "action", -6, 0], ["slam", "casse", -2, 0]]}),
 ("K1", "parking", ("Ha ha Sa", 0), {"kenzaP": Q(hips=True, look=0.3)}, close("kenzaP", 3.8, 0.55), [{"type": "tag", "at": "sa", "who": "kenzaP", "text": "KENZA"}, stamp("caméra", "DANS LA CAMÉRA 🎥😭", "#ff8ac0", -0.05, 100)], {"sfx": [["laugh_crowd", "chaussure", -10, 0]]}),
 ("V1", "chambre", ("Le clip sort", 0), {"reineCh": Q(phone=0.95, tilt=0.12)}, close("reineCh", 3.4, 0.55),
  [stamp("vues", "500 000 VUES 🔥", "#ffd23f", -0.05, 120, until="zinzin"), {"type": "flash", "at": "zinzin"}, {"type": "hit", "at": "zinzin"}, stamp("zinzin", "C'EST ZINZIN ! 🤯", "#ff2d55", 0.06, 130)], {"shake": True, "sfx": [["cash", "vues", -8, 0], ["lux_hit", "zinzin", -4, 1]]}),
 ("Z2", "parking", ("Tout le monde", 0), {"zekoP": Q(hips=True, nod=0.1)}, close("zekoP", 3.8, 0.6),
  [stamp("chaussure", "QUE LA CHAUSSURE 👠", "#ffffff", -0.05, 100, until="cookie"), stamp("partie", "PARTIE 2 ? 🎬", "#ffd23f", 0.05, 120)], {}),
 ("E1", "parking", ("Ha ha Je", 0), {"reineP": Q(hips=True, tilt=0.14, raiseAt="queen")}, close("reineP", 3.3, 0.5),
  [stamp("célèbre", "CÉLÈBRE AVEC UN TALON 👠", "#ff8ac0", -0.05, 90, until="queen"), {"type": "crown", "at": "queen", "who": "reineP"}, stamp("parlé", "LA QUEEN A PARLÉ. 👑", "#ffd23f", 0.04, 100), {"type": "sub", "at": "parlé", "d": 0.6}], {}),
]
make(D, S, "Le clip au parking", "« Zeko tourne un clip » underground → talon cassé, 500 000 vues",
     {"parking": ["street", -6], "chambre": ["room_tone", -4]},
     fix={"Evidemment": "Évidemment", "devenu": "devenue", "talon.@0": ""}, fixp=[("Cookie dans", 0, [""]), ("zin zin", 0, ["ZINZIN", ""])])
