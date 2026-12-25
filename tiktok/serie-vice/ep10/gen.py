import sys, os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../engine"))
from genlib import make, Q, close, mid, stamp
D = os.path.dirname(os.path.abspath(__file__))
L = close("linaW", 3.6, 0.45); C = close("reineCh", 3.4, 0.55)
S = [
 ("H1", "cite", ("Dans", 0), {"reineCite": Q(hips=True, raiseAt="dubaï")}, {"on": "reineCite", "a": [0.6, -0.1, 9.0], "b": [0.3, -0.3, 4.0], "dy": 0.45},
  [{"type": "hook", "at": 0, "lines": ["DANS MA VILLE…", "*ELLE A POSTÉ « DUBAÏ » 🌴*"], "y": 300, "until": "jamais"}, {"type": "flash", "at": "dubaï"}, {"type": "hit", "at": "dubaï"},
   stamp("jamais", "JAMAIS SORTIE DU 94 💀", "#ff2d55", 0.05, 90)], {"city": True, "sfx": [["lux_hit", "dubaï", -4, 1]]}),
 ("L1", "fenetre", ("Lina Story", 0), {"linaW": {"phone": 1, "look": 0.2, "hips": True}}, L,
  [{"type": "tag", "at": "lina", "who": "linaW", "text": "LINA"}, {"type": "sms", "at": "story", "fromName": "Lina ✈️ (story)", "avatar": "#c8a040", "status": "il y a 2 min", "text": "Dubaï mon amour 🌴☀️ piscine 💙"},
   stamp("piscine", "PISCINE BLEUE 💙", "#7ad7ff", 0.05, 100)], {"sfx": [["lux_notif", "story", -4, 0]]}),
 ("L2", "fenetre", ("Les filles", 0), {"linaW": Q(phone=0.6, hips=True, tilt=0.1)}, L, [stamp("42", "42°C 🥵", "#ff8a3d", -0.06, 130)], {}),
 ("C1", "chambre", ("42 degrés", 1), {"reineCh": Q(tilt=-0.1)}, C, [{"type": "flash", "at": "décembre"}, stamp("décembre", "EN DÉCEMBRE ?! 🥶", "#7ad7ff", 0.05, 110)], {"shake": True}),
 ("K1", "fete", ("Kenza Jure", 0), {"kenzaF": Q(look=0.1, hips=True)}, close("kenzaF", 3.8, 0.55), [{"type": "tag", "at": "kenza", "who": "kenzaF", "text": "KENZA"}, stamp("cadeau", "MÊME PAS DE CADEAU 😤", "#ff8ac0", -0.05, 90)], {}),
 ("Z1", "chambre", ("Donc moi", 0), {"reineCh": Q(phone=0.95, look=-0.1, tilt=0.1)}, mid("reineCh"), [{"type": "crown", "at": "queen", "who": "reineCh"}, stamp("zoomé", "ZOOM 🔍", "#ffd23f", -0.05, 130)], {"sfx": [["swish_fast", "zoomé", -6, 0]]}),
 ("Z2", "chambre", ("Et dans", 0), {"reineCh": Q(phone=0.95, look=-0.05)}, {"on": "reineCh", "a": [0.15, -0.15, 3.0], "b": [0.1, -0.15, 2.4], "dy": 0.5}, [stamp("reflet", "UN REFLET… 👀", "#ffffff", 0.04, 110)], {"sfx": [["riser", "lunettes", -10, 1]]}),
 ("Z3", "cite", ("Le logo", 0), {"reineCite": Q(tilt=-0.08, raiseAt="logo")}, {"on": "reineCite", "a": [0.25, -0.25, 3.6], "b": [0.15, -0.25, 3.0], "dy": 0.42},
  [{"type": "flash", "at": "logo"}, {"type": "hit", "at": "logo"}, stamp("logo", "LOGO LECLERC 🛒", "#ff2d55", -0.06, 120), stamp("surgel", "RAYON SURGELÉS 🧊", "#7ad7ff", 0.05, 100)], {"shake": True, "city": True, "sfx": [["record_scratch", "logo", -4, 0]]}),
 ("L3", "fenetre", ("Lina c'est", 0), {"linaW": Q(both=True, tilt=-0.1)}, L, [stamp("lecl", "« Y EN A LÀ-BAS ! » 😭", "#c8a040", 0.05, 90)], {}),
 ("C2", "chambre", ("Ah ouais", 0), {"reineCh": Q(hips=True, tilt=0.14)}, C, [stamp("glaçons", "LE BAC À GLAÇONS 🧊", "#7ad7ff", -0.05, 100), stamp("salmito", "SALE MYTHO 🤥", "#ff2d55", 0.06, 120)], {"sfx": [["laugh_crowd", "glaçons", -14, 0]]}),
 ("R1", "palier", ("Madame", 0), {"rolandeP": Q(look=0.15, hips=True)}, close("rolandeP", 3.8, 0.55), [{"type": "tag", "at": "madame", "who": "rolandeP", "text": "MME ROLANDE"}, stamp("pain", "T'AS OUBLIÉ LE PAIN 🥖", "#ffd23f", -0.05, 100)], {}),
 ("E1", "cite", ("Dubaï oui", 0), {"reineCite": Q(hips=True)}, {"on": "reineCite", "a": [0.5, -0.2, 5.0], "b": [0.3, -0.2, 4.0], "dy": 0.5}, [stamp("fidélité", "CARTE DE FIDÉLITÉ 💳", "#ffd23f", 0.05, 100)], {"city": True, "sfx": [["cash", "fidélité", -8, 0]]}),
 ("E2", "chambre", ("Et la semaine", 0), {"reineCh": Q(tilt=-0.1)}, {"on": "reineCh", "a": [0.15, -0.15, 3.4], "b": [0.1, -0.15, 2.7], "dy": 0.5},
  [stamp("millionnaire", "MILLIONNAIRE ?! 💸", "#ffd23f", -0.04, 110), stamp("millionnaire", "PARTIE 2 ➜", "#ffd23f", -0.04, 140, d=1.0, keepY=True), {"type": "sub", "at": "millionnaire", "d": 1.2}], {"sfx": [["riser", "millionnaire", -10, 1]]}),
]
make(D, S, "Dubaï… Leclerc", "« Elle a posté Dubaï » + reflet Leclerc dans les lunettes",
     {"cite": ["city_people", -3], "chambre": ["room_tone", -4], "fenetre": ["night_city", -6], "palier": ["room_tone", -6], "fete": ["room_tone", -6]},
     fix={"Lecler": "LECLERC", "Oèche": "WESH", "Salmito": "SALE MYTHO", "surgelé": "surgelés", "ces": "ses", "Story": "STORY", "à@0": ""},
     fixp=[("Lina Les", 0, ["", "Les"]), ("Kenza Jure", 0, ["", "Jure"]), ("Lina c'est", 0, ["", "C'est"]), ("Madame Rolande", 0, ["", ""])])
