"""python3 gen.py [--fake] -> episode.json calé sur words.json (plans ancrés sur des mots : recalage automatique quand la vraie voix arrive).
--fake : fabrique words.json + voix.mp3 muette à partir de VOIX_ELEVENLABS.txt (2,6 mots/s) pour vérifier l'image avant la voix."""
import json, re, sys, subprocess, os
D = os.path.dirname(os.path.abspath(__file__))
if "--fake" in sys.argv:
    W, t = [], 0.0
    for line in open(os.path.join(D, "VOIX_ELEVENLABS.txt")):
        line = re.sub(r"\[[^\]]*\]", "", line).strip()
        for w in line.split():
            d = 0.16 + 0.035 * len(w); W.append([w, round(t, 2), round(t + d, 2)]); t += d + 0.05
            if w[-1] in ".…:?!": t += 0.3
    json.dump(W, open(os.path.join(D, "words.json"), "w"), ensure_ascii=False)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", str(t + 0.5), "-q:a", "9", os.path.join(D, "voix.mp3")], check=True)
words = json.load(open(os.path.join(D, "words.json")))
norm = lambda w: re.sub(r"[^\w']", "", w.lower())
def at(word, n=0):
    k = 0
    for w, s, e in words:
        if norm(w).startswith(norm(word)):
            if k == n: return s
            k += 1
    if n == -1: return [s for w, s, e in words if norm(w).startswith(norm(word))][-1]
    raise SystemExit(f"mot introuvable : {word} #{n}")
END = words[-1][2] + 0.9
Q = lambda **o: {"talk": True, **o}
CLOSE = {"on": "reineCh", "a": [0.3, -0.2, 4.2], "b": [0.18, -0.2, 3.4], "dy": 0.6}
MID = {"on": "reineCh", "a": [0.6, -0.4, 5.6], "b": [0.4, -0.4, 4.7], "dy": 0.95}
CITE = {"on": "reineCite", "a": [0.35, -0.3, 4.4], "b": [0.2, -0.3, 3.6], "dy": 0.42}
FETE_W = {"pos": [0.4, 4.6, 12.0], "pos2": [0.2, 4.2, 9.4], "tgt": [0, 3.0, 0.5], "fov": 40}
S = [  # id, set, début (mot, n°), do, cam, ui, extras
 ("H1", "cite", ("Dans", 0), {"reineCite": Q(hips=True, raiseAt="queen")}, {"on": "reineCite", "a": [0.6, -0.1, 9.0], "b": [0.3, -0.3, 4.0], "dy": 0.45},
  [{"type": "hook", "at": 0, "lines": ["DANS MA VILLE…", "*C'EST MES RÈGLES.*"], "y": 300, "until": 5.7}, {"type": "flash", "at": "queen"}, {"type": "hit", "at": "queen"}, {"type": "crown", "at": "queen", "who": "reineCite"}],
  {"city": True, "sfx": [["lux_hit", "queen", -4, 1]]}),
 ("H2", "chambre", ("Donc", 0), {"reineCh": Q(bothAt="pleurer", tilt=-0.1)}, CLOSE,
  [{"type": "stamp", "at": "pleurer", "text": "VA PLEURER CHEZ TA DARONNE 😭", "color": "#ff2d55", "y": 250, "rot": -0.05, "size": 70}], {"shake": True}),
 ("K1", "fete", ("Règle", 1), {"reineF": Q(hips=True, look=0.3), "kenzaF": {"look": -0.3, "hips": True}}, FETE_W,
  [{"type": "stamp", "at": "Règle", "text": "RÈGLE N°1", "color": "#ffd23f", "y": 250, "rot": -0.06, "size": 110, "until": "Mais"},
   {"type": "tag", "at": "Kenza", "who": "kenzaF", "text": "KENZA", "until": "ROSE"}, {"type": "stamp", "at": "ROSE", "d": 0.0, "text": "EN ROSE ?! 💀", "color": "#ff8ac0", "y": 250, "rot": 0.05, "size": 100}], {"crowd": {"look": "kenzaF", "at": "ROSE"}}),
 ("K2", "fete", ("Donc", 1), {"kenzaF": {"sad": 0.7, "look": -0.2}}, {"on": "kenzaF", "a": [0.4, -0.6, 5.6], "b": [0.25, -0.6, 4.6], "dy": 0.9},
  [{"type": "hit", "at": "raisin"}, {"type": "stamp", "at": "Oups", "text": "OUPS 🍇", "color": "#b04aff", "y": 250, "rot": -0.08, "size": 120}], {"stain": "raisin", "shake": True, "sfx": [["pop", "raisin", -2, 0]]}),
 ("R1", "chambre", ("Règle", 2), {"reineCh": Q(phone=0.9, look=-0.1, tilt=0.1)}, MID,
  [{"type": "stamp", "at": "Règle", "text": "RÈGLE N°2", "color": "#ffd23f", "y": 250, "rot": 0.05, "size": 110}, {"type": "emoji", "at": "TOUTES", "text": "❤️", "y": 560, "size": 150}], {}),
 ("R2", "palier", ("Mais", 1), {"ryanP": {"phone": 1, "look": 0.15}}, {"on": "ryanP", "a": [0.3, -0.3, 5.6], "b": [0.15, -0.3, 4.6], "dy": 0.7},
  [{"type": "tag", "at": "Ryan", "who": "ryanP", "text": "RYAN"}, {"type": "stamp", "at": "oublié", "text": "0 LIKE 💔", "color": "#7ad7ff", "y": 250, "rot": -0.05, "size": 110}], {}),
 ("R3", "chambre", ("Donc", 2), {"reineCh": Q(phone=0.9, look=-0.15, tilt=0.12)}, MID,
  [{"type": "sms", "at": "posté", "fromName": "Groupe Bât. B 🏢 (48)", "avatar": "#2a5ab8", "status": "Cookie 👑 a envoyé une photo", "text": "📸 RYAN EN CM2 😭😭😭"}, {"type": "stamp", "at": "bâtiment", "text": "TOUT LE BÂTIMENT.", "color": "#ff2d55", "y": 1580, "rot": 0.04, "size": 72}], {"sfx": [["lux_notif", "posté", -4, 0]]}),
 ("P1", "parking", ("Règle", 3), {"reineP": Q(hips=True, look=0.35), "voisineP": {"look": -0.3, "tilt": -0.06}}, {"pos": [-1.5, 3.5, 9.8], "pos2": [-1.5, 3.3, 8.6], "tgt": [-1.5, 2.9, 1.2], "fov": 42},
  [{"type": "stamp", "at": "Règle", "text": "RÈGLE N°4", "color": "#ffd23f", "y": 250, "rot": -0.05, "size": 110, "until": "voisine"}, {"type": "tag", "at": "voisine", "who": "voisineP", "text": "LA VOISINE"},
   {"type": "stamp", "at": "parking", "text": "ELLE A DIT NON. 😤", "color": "#ff2d55", "y": 250, "rot": 0.05, "size": 90}], {}),
 ("P2", "parking", ("Donc", 3), {"reineP": Q(hips=True, look=0.5, raiseAt="licorne")}, {"pos": [-0.2, 3.2, 14.5], "pos2": [0.8, 3.4, 12.8], "tgt": [3.0, 2.7, 2.4], "fov": 48},
  [{"type": "hit", "at": "couverte"}, {"type": "stamp", "at": "licorne", "text": "🦄 BALLONS LICORNE 🦄", "color": "#ff8ac0", "y": 250, "rot": -0.04, "size": 84}], {"sfx": [["lux_shimmer", "couverte", -6, 0]]}),
 ("J1", "chambre", ("Franchement", 0), {"reineCh": Q(hips=True, tilt=0.14, look=-0.05)}, {"on": "reineCh", "a": [-0.4, -0.3, 4.6], "b": [-0.2, -0.3, 3.9], "dy": 0.42},
  [{"type": "crown", "at": "juste", "who": "reineCh"}, {"type": "stamp", "at": "juste", "text": "REINE JUSTE 😇", "color": "#ffd23f", "y": 250, "rot": 0.05, "size": 100}], {}),
 ("N1", "cite", ("Mais", 3), {"reineCite": Q(tilt=-0.08)}, {"on": "reineCite", "a": [0.25, -0.25, 3.6], "b": [0.15, -0.25, 3.0], "dy": 0.42},
  [{"type": "flash", "at": "trois"}, {"type": "hit", "at": "trois"}, {"type": "stamp", "at": "trois", "text": "RÈGLE N°3 ???", "color": "#ff2d55", "y": 250, "rot": -0.06, "size": 110}], {"shake": True, "city": True, "sfx": [["riser", "personne", -10, 1]]}),
 ("S1", "fenetre", ("Et", 0), {"sabW": {"phone": 1, "look": 0.2, "nod": 0.08}}, {"on": "sabW", "a": [0.3, -0.15, 6.0], "b": [0.15, -0.15, 5.0], "dy": 0.5},
  [{"type": "tag", "at": "Sabrina", "who": "sabW", "text": "SABRINA"}, {"type": "stamp", "at": "cassée", "text": "ELLE L'A CASSÉE.", "color": "#ff2d55", "y": 250, "rot": 0.05, "size": 100}], {}),
 ("E1", "chambre", ("La", -1), {"reineCh": Q(tilt=-0.1, look=0.0)}, {"on": "reineCh", "a": [0.15, -0.15, 3.4], "b": [0.1, -0.15, 2.7], "dy": 0.5},
  [{"type": "stamp", "at": "c'est", "d": 0.5, "text": "PARTIE 2 ➜", "color": "#ffd23f", "y": 960, "rot": -0.04, "size": 140, "keepY": True}, {"type": "sub", "at": "c'est", "d": 0.9}], {"sfx": [["record_scratch", "c'est", -4, 0]]}),
]
shots = []
for i, (sid, st, (w, n), do, cam, ui, ex) in enumerate(S):
    a = 0.0 if i == 0 else round(at(w, n) - 0.04, 2)
    shots.append({"id": sid, "a": a, "set": st, "do": do, "cam": cam, "ui": ui, **ex})
for i, s in enumerate(shots): s["b"] = shots[i + 1]["a"] if i + 1 < len(shots) else round(END, 2)
ep = {"titre": "Mes règles (Partie 1)", "hook": "claquement de doigts, la cité se tait + « DANS MA VILLE… C'EST MES RÈGLES. »",
      "fix": {}, "beds": {"cite": ["city_people", -3], "chambre": ["room_tone", -4], "fenetre": ["night_city", -5], "palier": ["room_tone", -6], "fete": ["city_people", -13], "parking": ["street", -6]},
      "shots": [{k: s[k] for k in ["id", "a", "b"]} | {k: v for k, v in s.items() if k not in ("id", "a", "b")} for s in shots]}
json.dump(ep, open(os.path.join(D, "episode.json"), "w"), ensure_ascii=False, indent=1)
print(len(shots), "plans,", round(END, 1), "s")
