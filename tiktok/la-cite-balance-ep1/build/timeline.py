"""Construit timeline.json (plans, sous-titres, bruitages) et mix.wav à partir des 3 voix."""
import sys, json, subprocess, numpy as np, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
VOIX = os.path.join(HERE, "..", "voix")
SR = 48000

def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()

words = json.load(open(os.path.join(VOIX, "words.json")))
audio = {k: load(os.path.join(VOIX, k)) for k in words}

# Corrections d'affichage (ce que Whisper a mal entendu -> ce qui est dit)
FIX = {"poupcave": "poucave", "Poupcave": "Poucave", "raquettée": "rackettée", "foulait": "fout", "à": "à",
       "boloce": "bolosse", "chauffe": "chouffe", "misquina": "miskina", "jeudi": "jeudis", "oubliée": "oublié",
       "publie": "publi", "Hagra": "hagra", "Doudounlila": "Doudoune lilas", "dorée": "dorés",
       "Ongle": "Ongles", "cm": "centimètres", "niche": "mich", "tôt": "to", "Chérie": "CHEH",
       "téléphone": "tel", "wifi": "Wi-Fi", "clash": "clashe", "flème": "flemme", "raquetté": "rackettée"}

def fix_tokens(ws):
    out = []
    for w, s, e in ws:
        if w in ("!", "?") and out:
            out[-1][0] += w; out[-1][2] = e; continue
        if w.startswith("'") and out:          # m 'a -> m'a
            out[-1][0] += w; out[-1][2] = e; continue
        core = re.sub(r"[,.!?]+$", "", w); punct = w[len(core):]
        core = FIX.get(core, core)
        out.append([core + punct, s, e])
    # "fout à merde" -> "fout la merde" ; "mich to" -> "michto" ; "100 balles" stays (that is "Cent")
    res = []
    for i, t in enumerate(out):
        if t[0] == "100" and i + 1 < len(out) and out[i + 1][0].startswith("centi"):
            t[0] = "5"
        if t[0].startswith("payé") and res and res[-1][0] == "m'a":
            t[0] = "payée" + t[0][4:]
        if t[0].startswith("Poucave") and res and (res[-1][0].endswith("photo.") or res[-1][0].endswith("poucave.")):
            t[0] = "Poucavé" + t[0][7:] if res[-1][0].endswith("photo.") else "Poucavée"
        if t[0] == "ne" and res and res[-1][0] == "on" and i + 1 < len(out) and out[i + 1][0].startswith("parle"):
            continue
        if t[0] == "à" and i > 0 and res and res[-1][0] == "fout":
            t[0] = "la"
        if t[0].startswith("to") and res and res[-1][0] == "mich":
            res[-1][0] = "michto" + t[0][2:]; res[-1][2] = t[2]; continue
        res.append(t)
    return res

# (id, fichier, début, fin, perso, plan)
CLIPS = [
    ("H0a", "hook.mp3",    0.00,  6.10, "ines",    dict(set="rain", cam="close", city=True)),
    ("H0b", "hook.mp3",    6.30, 10.47, "ines",    dict(set="rain", cam="close")),
    ("H0c", "hook.mp3",   10.47, 15.95, "ines",    dict(set="rain", cam="medium")),
    ("R0",  "rolande.mp3", 0.00,  1.55, "rolande", dict(set="window_night", cam="medium", prop="bills")),
    ("I0c", "ines.mp3",    6.60,  8.34, "ines",    dict(set="rain", cam="close", mood="cry", baddies=[6.82])),
    ("I1",  "ines.mp3",    8.30, 11.45, "ines",    dict(set="hall", cam="wide")),
    ("I2",  "ines.mp3",   11.80, 15.80, "ines",    dict(set="live", cam="medium")),
    ("I3",  "ines.mp3",   16.30, 20.95, "ines",    dict(set="samir", cam="wide")),
    ("I4",  "ines.mp3",   21.18, 27.35, "ines",    dict(set="window_day", cam="medium", prop="phone")),
    ("I5",  "ines.mp3",   27.62, 32.30, "ines",    dict(set="room", cam="medium", baddies=[30.82])),
    ("I6",  "ines.mp3",   32.32, 37.80, "ines",    dict(set="room", cam="medium", ui="profile")),
    ("K7",  "kenza.mp3",   0.00,  4.26, "kenza",   dict(set="room", cam="medium", shake=True)),
    ("I8",  "ines.mp3",   38.10, 43.20, "ines",    dict(set="room", cam="close", ui="prices")),
    ("I9",  "ines.mp3",   43.55, 51.50, "ines",    dict(set="room", cam="medium", ui="payments", prop="moneyrain")),
    ("I10", "ines.mp3",   51.70, 58.75, "ines",    dict(set="grec", cam="wide")),
    ("K11", "kenza.mp3",   4.26,  8.20, "kenza",   dict(set="room", cam="close", ui="zoom", shake=True)),
    ("I12", "ines.mp3",   59.25, 66.20, "ines",    dict(set="room", cam="close", ui="scan")),
    ("I13", "ines.mp3",   66.50, 71.65, "ines",    dict(set="room", cam="medium", ui="newpage")),
    ("R14", "rolande.mp3", 1.90,  5.40, "rolande", dict(set="window_night", cam="medium", prop="hand")),
    ("I15", "ines.mp3",   71.98, 81.20, "ines",    dict(set="rain", cam="close", mood="cry", baddies=[79.58], sad=True)),
    ("K16", "kenza.mp3",   8.20,  9.74, "kenza",   dict(set="window_night_kenza", cam="close", ui="cheh")),
]
VERSION = os.environ.get("VERSION", "40")
if VERSION == "40":   # montage court ~40 s : hook de jour + histoire essentielle
    CLIPS = [
        ("H0a", "hook.mp3",    0.00,  2.98, "ines",    dict(set="hall", cam="close", city=True)),
        ("H0b", "hook.mp3",    6.36, 10.50, "ines",    dict(set="hall", cam="close")),
        ("H0c", "hook.mp3",   10.48, 13.06, "ines",    dict(set="hall", cam="medium")),
        ("I5",  "ines.mp3",   27.62, 32.30, "ines",    dict(set="room", cam="medium", baddies=[30.82])),
        ("I8",  "ines.mp3",   38.10, 42.10, "ines",    dict(set="room", cam="close", ui="prices")),
        ("I3",  "ines.mp3",   16.30, 20.95, "ines",    dict(set="samir", cam="wide")),
        ("I9",  "ines.mp3",   43.55, 45.40, "ines",    dict(set="room", cam="medium", ui="payments", prop="moneyrain")),
        ("I10", "ines.mp3",   55.36, 58.75, "ines",    dict(set="grec", cam="wide")),
        ("K11", "kenza.mp3",   4.26,  8.20, "kenza",   dict(set="room", cam="close", ui="zoom", shake=True)),
        ("I12", "ines.mp3",   64.94, 66.25, "ines",    dict(set="room", cam="close")),
        ("I4",  "ines.mp3",   21.18, 24.95, "ines",    dict(set="window_day", cam="medium", prop="phone")),
        ("R14", "rolande.mp3", 1.90,  5.40, "rolande", dict(set="window_night", cam="medium", prop="hand")),
        ("I15", "ines.mp3",   71.98, 75.10, "ines",    dict(set="rain", cam="close", mood="cry", sad=True)),
        ("K16", "kenza.mp3",   8.20,  9.74, "kenza",   dict(set="window_night_kenza", cam="close", ui="cheh")),
    ]
GAP = 0.14 if VERSION != "40" else 0.08
EXTRA_GAP = {"I0c": 1.10}   # carte « 2 SEMAINES PLUS TÔT » après le cold open

shots, subs, t = [], [], 0.15
for cid, f, a, b, who, plan in CLIPS:
    dur = b - a
    ws = [w for w in fix_tokens(words[f]) if w[1] >= a - 0.05 and w[1] < b - 0.05]
    wl = [{"w": w, "s": round(t + s - a, 3), "e": round(t + min(e, b) - a, 3)} for w, s, e in ws]
    shot = {"id": cid, "start": round(t, 3), "end": round(t + dur, 3), "who": who, **plan, "words": wl}
    if "baddies" in plan:
        shot["baddies"] = [round(t + x - a, 3) for x in plan["baddies"]]
    shots.append(shot)
    t += dur + GAP + EXTRA_GAP.get(cid, 0)
TOTAL = round(t + 0.6, 2)

# Les plans couvrent aussi les silences entre eux
for i, s in enumerate(shots):
    s["vend"] = shots[i + 1]["start"] if i + 1 < len(shots) else TOTAL
shots[0]["start_vis"] = 0.0
# Carte titre pendant le trou après I0c
if "I0c" in [s["id"] for s in shots]:
    _ci = [s["id"] for s in shots].index("I0c")
    card = {"start": shots[_ci]["end"] + 0.05, "end": shots[_ci + 1]["start"], "text": "2 SEMAINES\nPLUS TÔT"}
else:
    card = {"start": -10, "end": -10, "text": ""}

# ---------- mix audio ----------
N = int(TOTAL * SR)
voice = np.zeros(N, np.float32)
for (cid, f, a, b, who, _), s in zip(CLIPS, shots):
    seg = audio[f][int(a * SR):int(b * SR)].copy()
    fade = int(0.015 * SR); seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
    i0 = int(s["start"] * SR); voice[i0:i0 + len(seg)] += seg

sfxdir = os.path.join(HERE, "sfx")
SFX = {n[:-4]: load(os.path.join(sfxdir, n)) for n in os.listdir(sfxdir) if n.endswith(".wav")}
fx = np.zeros(N, np.float32)
cues = []
def cue(name, at, db=0.0, peak=0.0):
    snd = SFX[name] * (10 ** (db / 20)); i0 = int(max(0, at - peak) * SR)
    n = min(len(snd), N - i0); fx[i0:i0 + n] += snd[:n]; cues.append({"sfx": name, "t": round(at, 3)})

def bed(name, a, b, db):
    snd = SFX[name]; i0, i1 = int(a * SR), int(b * SR); L = i1 - i0
    rep = np.tile(snd, L // len(snd) + 1)[:L] * (10 ** (db / 20))
    f = int(0.4 * SR); rep[:f] *= np.linspace(0, 1, f); rep[-f:] *= np.linspace(1, 0, f)
    fx[i0:i1] += rep

S = {s["id"]: s for s in shots}
class _Skip(Exception): pass
def wt(sid, word):
    if sid not in S: raise _Skip  # temps du premier mot qui commence par word
    for w in S[sid]["words"]:
        if w["w"].lower().startswith(word.lower()): return w["s"]
    raise KeyError((sid, word))

try:
    bed("rain", 0, S["I0c"]["vend"], -4)
except (_Skip, KeyError): pass
try:
    bed("rain", S["I15"]["start"] - 0.3, TOTAL, -4)
except (_Skip, KeyError): pass
try:
    bed("street", S["I1"]["start"], S["I4"]["vend"], -8)
except (_Skip, KeyError): pass
try:
    bed("street", S["I10"]["start"], S["I10"]["vend"], -8)
except (_Skip, KeyError): pass
try:
    cue("whoosh", S["H0a"]["start"] + 0.85, 0, 0.04); cue("impact", S["H0a"]["start"] + 1.3, 2, 0.13)   # plongeon ville -> Inès
except (_Skip, KeyError): pass
try:
    cue("impact2", wt("H0b", "74"), -6, 0.29)
except (_Skip, KeyError): pass
for s in shots:
    for b_ in s.get("baddies", []):
        cue("clack", b_ - 0.05, -2); cue("impact2", b_ + 0.25, -3 if not s.get("sad") else -14, 0.29)
try:
    cue("notif", wt("R0", "En"), -4)                         # billets agités
except (_Skip, KeyError): pass
try:
    cue("scratch", card["start"], -4); cue("whoosh", card["end"] - 0.25, 0, 0.04)
except (_Skip, KeyError): pass
try:
    cue("notif", wt("I2", "Jessica"), -6); cue("notif", wt("I2", "live"), -8)
except (_Skip, KeyError): pass
try:
    cue("pop", wt("I3", "deux"), 4); cue("pop", wt("I3", "Même"), 4)
except (_Skip, KeyError): pass
try:
    cue("shutter", wt("I4", "chouffe"), -2); cue("shutter", wt("I4", "monde") + 0.3, -4)
except (_Skip, KeyError): pass
try:
    cue("whoosh", S["I5"]["start"] - 0.05, -2, 0.04)
except (_Skip, KeyError): pass
try:
    cue("pop", wt("I6", "40"), 4); cue("notif", wt("I6", "abonnés"), -6)
except (_Skip, KeyError): pass
try:
    cue("whoosh", S["K7"]["start"] - 0.1, 0, 0.04); cue("impact", S["K7"]["start"] + 0.02, -4, 0.13)
except (_Skip, KeyError): pass
for w in ("dossier", "Gratuit", "50", "100"):
    try: cue("pop", wt("I8", w), 4)
    except (_Skip, KeyError): pass
for w in ("Jessica", "Samir", "Sa"):
    try: cue("cash", wt("I9", w) + 0.3, -6, 2.2)
    except (_Skip, KeyError): pass
try:
    cue("coins", wt("I9", "trois"), -6)
except (_Skip, KeyError): pass
try:
    cue("shutter", wt("I10", "photo"), 0); cue("notif", wt("I10", "Poucav"), -2)
except (_Skip, KeyError): pass
try:
    cue("tick", S["K11"]["start"] - 0.1, -6)
except (_Skip, KeyError): pass
try:
    cue("beeps", wt("K11", "reflet"), -4); cue("impact", wt("K11", "T'es"), -2, 0.13)
except (_Skip, KeyError): pass
for w in ("Doudoune", "Ongles", "5", "Moi"):
    try: cue("beeps", wt("I12", w), -8)
    except (_Skip, KeyError): pass
try:
    cue("impact2", wt("I12", "grillée"), -4, 0.29)
except (_Skip, KeyError): pass
try:
    cue("whoosh", S["I13"]["start"], -2, 0.04); cue("notif", wt("I13", "Inès"), -4)
except (_Skip, KeyError): pass
try:
    cue("riser", wt("I13", "troisième") - 1.3, -6, 1.34); cue("window", S["R14"]["start"] - 0.2, -10)
except (_Skip, KeyError): pass
try:
    cue("cash", wt("I15", "payé") + 0.2, -8, 2.2)
except (_Skip, KeyError): pass
try:
    cue("impact", S["K16"]["start"] + 0.75, 0, 0.13)
except (_Skip, KeyError): pass

if VERSION == "40":
    # ===== bande-son « bruitages seuls » (pas de musique) : ambiance par décor + accents calés sur les mots =====
    fx[:] = 0; cues.clear()
    def W(sid, w, d=0.0):
        try: return wt(sid, w) + d
        except (_Skip, KeyError): return None
    def C_(name, at, db=0.0, peak=0.0):
        if at is not None: cue(name, at, db, peak)
    # ambiances (fond continu, jamais de blanc)
    bed("city_people", 0, S["H0c"]["vend"], -3)
    bed("room_tone", S["I5"]["start"], S["I9"]["vend"], -4); bed("room_tone", S["K11"]["start"], S["I12"]["vend"], -4)
    bed("street", S["I10"]["start"], S["I10"]["vend"], -10); bed("pan_sizzle", S["I10"]["start"], S["I10"]["vend"], -14)
    bed("night_city", S["R14"]["start"], S["R14"]["vend"], -5)
    bed("rain", S["I15"]["start"] - 0.2, S["K16"]["start"] + 0.3, -5); bed("night_city", S["K16"]["start"], TOTAL, -6)
    # ouverture : drone -> plongeon -> SLAM
    C_("reload", 0.55, -5, 0.0); C_("whoosh_fast", 0.95, 2, 0.04); C_("slam", 1.32, 0, 0.2); C_("boom", 1.32, 2, 0.15)
    C_("swish_fast", S["H0b"]["start"], -6, 0.36); C_("pop", W("H0b", "daronne"), 0); C_("impact2", W("H0b", "74"), -6, 0.29)
    C_("whoosh", S["H0c"]["start"], -6, 0.04); C_("clack", W("H0c", "poucave"), -4)
    # la chambre : son business
    C_("swish_fast", S["I5"]["start"], -6, 0.36); C_("cash_register_open", W("I5", "vends"), -6, 2.2)
    for b_ in S["I5"].get("baddies", []): C_("clack", b_ - 0.05, -2); C_("impact2", b_ + 0.25, -3, 0.29)
    for w in ("dossier", "Gratuit", "50"): C_("pop", W("I8", w), 2)
    C_("purchase_chime", W("I9", "pay"), -6, 0.26); C_("cash", W("I9", "Samir", 0.3), -8, 2.2)
    # Samir et Rolande présentés
    bed("street", S["I3"]["start"], S["I3"]["vend"], -9); bed("street", S["I4"]["start"], S["I4"]["vend"], -10)
    C_("swish_fast", S["I3"]["start"], -6, 0.36); C_("pop", W("I3", "deux"), 2); C_("pop", W("I3", "Même"), 2); C_("impact2", W("I3", "bolo"), -8, 0.29); C_("swish_fast", W("I3", "deux") - 0.15, -9, 0.3); C_("whoosh_fast", W("I3", "Le") - 0.12, -10, 0.3)
    C_("window", S["I4"]["start"] - 0.1, -8); C_("shutter", W("I4", "chau"), -2); C_("shutter", W("I4", "monde", 0.3), -4)
    # le grec : la photo
    C_("whoosh", S["I10"]["start"], -4, 0.04); C_("shutter", W("I10", "photo"), 0); C_("notif", W("I10", "Poucav"), -2)
    # la révélation
    C_("record_scratch", S["K11"]["start"] + 0.05, -2, 0.82); C_("beeps", W("K11", "reflet"), -6)
    C_("riser", W("K11", "T'es"), -8, 1.34); C_("impact", W("K11", "T'es"), 0, 0.13); C_("boom", W("K11", "T'es"), 0, 0.15)
    C_("impact2", W("I12", "grillée"), -4, 0.29)
    # Rolande rackette
    C_("window", S["R14"]["start"] - 0.2, -8); C_("cash_register_open", W("R14", "80"), -5, 2.2); C_("coins", W("R14", "liquide"), -8)
    # la chute
    C_("cash", W("I15", "payé", 0.2), -12, 2.2)
    C_("laugh_crowd", S["K16"]["start"] + 0.05, -10, 0.0); C_("slam", S["K16"]["start"] + 0.75, -2, 0.2); C_("impact", S["K16"]["start"] + 0.75, 0, 0.13)
# ---------- musique de fond (beat original, cf. music/beat.py) ----------
if VERSION == "40":   # musique n°5 « intrigue » calée sur l'histoire (temps absolus de la vidéo)
    _ev = {"drop": 1.32, "sneak": S["I8"]["start"], "build": S["K11"]["start"], "hit": wt("K11", "T'es"),
           "dark": S["R14"]["start"], "sad": S["I15"]["start"], "cheh": S["K16"]["start"] + 0.75}
    subprocess.run([sys.executable, os.path.join(HERE, "music", "beat7.py"), str(SR), str(TOTAL + 1), json.dumps(_ev)], check=True)
else:
    subprocess.run([sys.executable, os.path.join(HERE, "music", "beat4.py" if VERSION == "40" else "beat.py"), str(SR), str(TOTAL + 1)], check=True)
mus = np.load(os.path.join(HERE, "music", "beat.npy"))[:len(voice)]
mus = np.pad(mus, (0, len(voice) - len(mus)))
pass   # (musique n°5 déjà calée en temps absolu)
env = np.convolve(np.abs(voice), np.ones(int(0.05 * SR)) / int(0.05 * SR), mode="same")      # enveloppe de la voix
duck = 1.0 - 0.55 * np.clip(env / (np.percentile(env, 90) + 1e-9), 0, 1)                      # la musique baisse sous la voix
duck = np.convolve(duck, np.ones(int(0.12 * SR)) / int(0.12 * SR), mode="same")
gate = np.ones_like(mus); i0, i1 = int(card["start"] * SR), int(card["end"] * SR); gate[i0:i1] = 0      # coupure sur le disque rayé
mus = mus * duck * gate * (0.13 if VERSION == "40" else 0.30)
if os.environ.get("NOMUSIC") or (VERSION == "40" and not os.environ.get("MUSIC")): mus = mus * 0   # version pour poser le son tendance dans TikTok
# un « swish » discret sur chaque coupe et micro-coupe (référence : chaque transition a son bruitage)
_cut_t = []
for s_ in shots:
    if s_.get("sad"): continue
    _cut_t.append(s_["start"])
    if s_.get("city") or s_.get("set") == "grec_photo": continue
    k_ = 1
    while s_["start"] + 1.6 * k_ < s_["end"] - 0.3:
        _cut_t.append(s_["start"] + 1.6 * k_); k_ += 1
_busy = [c["t"] for c in cues]
_new = [x for x in _cut_t if x > 0.5 and all(abs(x - b_) > 0.35 for b_ in _busy)]
if VERSION != "40" or os.environ.get("MUSIC"):
    for x in _new: cue("whoosh", x - 0.03, -15, 0.04)
mix = voice * 1.0 + fx * 0.40 + mus   # bruitages baissés (retour : son trop fort)
peak = np.max(np.abs(mix)); mix = mix / max(peak, 1e-6) * 0.89
mix = mix.astype(np.float32)   # f32le attendu par ffmpeg (sinon son muet et durée doublée)
wav = os.path.join(HERE, "mix.wav")
# loudnorm en 2 passes (1 passe tombait à -15,5 LUFS) ; un limiteur doux avant, pour laisser monter le niveau
PRE = "alimiter=limit=0.7:attack=3:release=60:level=false,"
m = subprocess.run(["ffmpeg", "-v", "info", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                    "-af", PRE + "loudnorm=I=-16:TP=-2:LRA=11:print_format=json", "-f", "null", "-"],
                   input=mix.tobytes(), capture_output=True, check=True).stderr.decode()
st = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
ln = ("loudnorm=I=-16:TP=-2:LRA=11:linear=true:measured_I={input_i}:measured_TP={input_tp}:"
      "measured_LRA={input_lra}:measured_thresh={input_thresh}:offset={target_offset}").format(**st)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-",
                "-af", PRE + ln, "-ar", str(SR), wav], input=mix.tobytes(), check=True)

json.dump({"total": TOTAL, "fps": 30, "shots": shots, "card": card, "cues": cues},
          open(os.path.join(HERE, "timeline.json"), "w"), ensure_ascii=False, indent=1)
print("durée", TOTAL, "s ;", len(shots), "plans ;", len(cues), "bruitages")
for s in shots:
    print(s["id"], s["start"], s["end"], " ".join(w["w"] for w in s["words"]))
