import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../engine"))
from genlib import make, Q, close, stamp
D = os.path.dirname(os.path.abspath(__file__))
DUO = {"pos": [0.3, 3.9, 13.4], "pos2": [0.0, 3.7, 12.0], "tgt": [0, 3.2, 1.0], "fov": 40}
CLONES = {"pos": [0, 4.2, 16.5], "pos2": [0, 4.0, 15.0], "tgt": [0, 2.9, 1.0], "fov": 42}
SOLO = {"show": ["reineP"]}; T = "rgba(255,120,170,0.13)"
POSE = dict(hips=True, tilt=0.1, seed=1)
S = [
 ("H1", "parking", ("Dans ma", 0), {"reineP": Q(**POSE, bothAt="tout"), "copieP": {**POSE, "bothAt": "tout"}}, DUO,
  [{"type": "hook", "at": 0, "lines": ["DANS MA VILLE…", "*ELLE COPIE TOUT.*"], "y": 300, "until": "tout"}, {"type": "tag", "at": "tout", "who": "copieP", "text": "LA COPIEUSE"}, {"type": "crown", "at": "tout", "who": "reineP"}],
  {"nofade": True, "sfx": [["lux_flash", "copie", -6, 0]]}),
 ("C1", "chambre", ("Je poste", 1), {"reineCh": Q(phone=0.95, tilt=0.12, seed=1)}, close("reineCh", 3.9, 0.2), [{"type": "post", "at": 0, "name": "cookie.la.queen", "sub": "vient de poster", "time": "12:00", "col": "#ff5fb7"}], {"nocut": True, "sfx": [["shutter", "poste", -6, 0]]}),
 ("C2", "chambreC", ("elle poste", 0), {"copieCh": {"phone": 0.95, "tilt": 0.12, "seed": 1}}, close("copieCh", 3.9, 0.2), [{"type": "teinte", "at": 0, "col": T}, {"type": "post", "at": 0, "name": "la.copieuse", "sub": "vient de poster", "time": "12:05", "col": "#7ad7ff"}], {"nocut": True, "sfx": [["shutter", "poste", -6, 0]]}),
 ("C3", "chambreC", ("Elle change", 0), {"copieCh": {"phone": 0.95, "tilt": -0.12, "seed": 1}}, close("copieCh", 3.2, 0.5), [{"type": "filtre", "at": 0}], {"nocut": True, "sfx": [["lux_tick", 0.0, 0, 0], ["lux_tick", 0.42, 0, 0], ["lux_tick", 0.84, 0, 0]]}),
 ("S1", "parking", ("Elle a même", 0), {"reineP": Q(tilt=-0.12, bothAt="signature")}, close("reineP", 3.5, 0.55), [stamp("signature", "MA SIGNATURE ?! 😤", "#ff2d55", -0.05, 110)], {**SOLO, "shake": True, "sfx": [["record_scratch", 0.0, -6, 0]]}),
 ("S2", "clones", ("Espèce de", 0), {n: {**POSE} for n in ("copie1", "copie2", "copie3", "copie4")}, CLONES, [stamp("photocopieuse", "PHOTOCOPIEUSE 🖨️", "#7ad7ff", 0.04, 110)], {"nocut": True, "sfx": [["paper", "photocopieuse", 0, 0], ["lux_pop", 0.6, 0, 0], ["lux_pop", 0.8, 0, 0]]}),
 ("P1", "chambre", ("Donc dans", 0), {"reineCh": Q(tilt=0.14, lean=0.1)}, close("reineCh", 3.3, 0.5), [stamp("vidéo", "LE PIÈGE 🤫", "#b04aff", -0.05, 110, until="petit", keepY=True), {"type": "mini", "at": "petit", "zoom": "abonnez"}], {"nocut": True, "subY": 1570, "sfx": [["riser", "écrit", -12, 0], ["lux_shimmer", "abonnez", -6, 0]]}),
 ("R1", "chambreC", ("Ha ha", 0), {"copieCh": {"phone": 0.95, "tilt": 0.14, "seed": 1, "hips": True}}, close("copieCh", 3.9, 0.62), [{"type": "teinte", "at": 0, "col": T}, {"type": "post", "at": 0, "name": "la.copieuse", "sub": "vient de recopier", "time": "12:05", "col": "#7ad7ff"}, {"type": "mini", "at": 0, "zoom": "recopi"}], {"nocut": True, "sfx": [["laugh_crowd", 0.0, -10, 0]]}),
 ("R2", "parking", ("Avec mon", 0), {"reineP": Q(tilt=0.12, bothAt=1.4)}, close("reineP", 3.4, 0.55),
  [stamp("message", "AVEC MON MESSAGE 😭", "#ff8ac0", -0.05, 100, until=1.4), {"type": "flash", "at": 1.4}, {"type": "hit", "at": 1.4}, stamp(1.4, "CHEH ! 😂", "#ffd23f", 0.06, 130)], {**SOLO, "shake": True}),
 ("N1", "chambre", ("3 000", 0), {"reineCh": Q(phone=0.95, tilt=-0.1)}, close("reineCh", 3.9, 0.1), [{"type": "count", "at": 0}], {"nocut": True, "sfx": [["cash", 0.7, -8, 0]]}),
 ("N2", "parking", ("Merci", 0), {"reineP": Q(hips=True, raiseAt="merci", ry=0.5), "copieP": {"sad": 1, "look": -0.3, "tilt": -0.15}}, {**DUO, "pos": [0.2, 3.8, 12.6], "pos2": [0, 3.7, 11.6]}, [stamp("merci", "MERCI MA BELLE 💋", "#ff5fb7", -0.05, 110)], {"nocut": True}),
 ("E1", "parking", ("La Queen", 0), {"reineP": {"hips": True, "tilt": 0.12}}, close("reineP", 3.5, 0.5), [stamp(0.1, "C'EST QUI LA COPIEUSE ? 👇", "#ffd23f", 0.03, 90, keepY=True), {"type": "sub", "at": 0.5}], {**SOLO, "nocut": True}),
]
make(D, S, "La copieuse", "« Elle copie TOUT ce que je poste » → elle recopie même le message caché", {"parking": ["street", -8], "clones": ["street", -8], "chambre": ["room_tone", -4], "chambreC": ["room_tone", -4]},
     fix={"«": "", "»": "", "recopié": "recopiée", "Mabel": "ma belle", "000": ""}, fixp=[("3 000", 0, ["3000", ""]), ("midi 5", 0, ["midi", "cinq"]), ("c'est 1-1", 0, ["", ""]), ("La Queen a parlé", 0, ["", "", "", ""])], end_pad=1.3)
