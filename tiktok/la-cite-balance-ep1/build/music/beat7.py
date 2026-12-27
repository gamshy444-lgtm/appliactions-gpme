# Musique n°7 originale DYNAMIQUE (n°6 avec batterie rebondie, roulements, breaks, pizzicato plus présent)
# Musique n°6 originale (n°5 rapprochée du caractère mesuré de la référence : 808 lourde et longue, aigus coupés, son « sourd »)
# Musique n°5 originale « intrigue » (sol mineur, 140 BPM) qui suit l'histoire :
# boîte à musique intrigante + pizzicato d'espionne + drill ; montée de tension avant la révélation,
# coupure + impact, partie sombre, partie triste, coup final. argv : SR DUR events_json (temps absolus vidéo)
import numpy as np, subprocess, sys, os, json
SR = int(sys.argv[1]); DUR = float(sys.argv[2]); EV = json.loads(sys.argv[3])
HERE = os.path.dirname(os.path.abspath(__file__))
def load(n):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, n), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.float32).copy(); return x / (np.max(np.abs(x)) + 1e-9)
K, KD, S, C, H, HO, PAD, RIS, TK = (load(f) for f in ["kick_punch.wav", "kick_deep.wav", "snare_fat.wav", "clap_hands.wav", "hat_closed.wav", "hat_open.wav", "pad_glass.wav", "riser_tone.wav", "tick.wav"])
N = int(DUR * SR); out = np.zeros(N + SR * 6, np.float32)
st = 60 / 140 / 4; bar = 16 * st; T0 = EV["drop"]
def put(x, t, g):
    if t < 0: return
    i = int(t * SR); n = min(len(x), len(out) - i)
    if n > 0: out[i:i + n] += x[:n] * g
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def shift(x, semis, dur):
    r = 2 ** (semis / 12); y = np.interp(np.arange(0, len(x) - 1, r), np.arange(len(x)), x)[:int(dur * SR)]
    f = min(len(y), int(0.1 * SR)); y[-f:] *= np.linspace(1, 0, f); return y
def musicbox(f, d=1.2):
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 4.07 * t) * np.exp(-t * 12) + 0.25 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 3.2) * np.minimum(1, t / 0.002)
def pizz(f, d=0.28):
    n = int(d * SR); p = max(2, int(SR / f)); buf = np.random.RandomState(int(f * 7)).uniform(-1, 1, p); y = np.zeros(n)
    for i in range(n): y[i] = buf[i % p]; buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.994
    return y * np.exp(-np.arange(n) / SR * 9)
def b808(f, d):
    t = np.arange(int(d * SR)) / SR; fr = f * (1 + 0.7 * np.exp(-t * 40))
    x = np.tanh(1.5 * np.sin(2 * np.pi * np.cumsum(fr) / SR)) * np.exp(-t * 0.55); x[-300:] *= np.linspace(1, 0, 300); return x
# motif original : 2 mesures, sol mineur avec do# (quarte augmentée) = intrigue
MOTIF = [(0, 79), (3, 86), (6, 85), (7, 86), (10, 82), (16, 81), (18, 82), (19, 81), (20, 79), (26, 78), (28, 79)]
PIZZ = [55, None, 55, 58, None, 55, 57, None, 55, None, 54, 55, None, 58, 57, None]      # ostinato « en douce »
prog = [(-5, 31), (-9, 27), (-12, 24), (-10, 26)]        # Gm Eb Cm D (pad transposé depuis C5, racine 808)
cache = {}
def sec(t):
    if t < EV["sneak"]: return "intro"
    if t < EV["build"]: return "sneak"
    if t < EV["hit"]: return "build"
    if t < EV["dark"]: return "after"
    if t < EV["sad"]: return "dark"
    if t < EV["cheh"]: return "sad"
    return "end"
nb = int((DUR - T0) / bar) + 2
for b in range(nb):
    t0 = T0 + b * bar; c, r = prog[b % 4]
    for i in range(16):
        t = t0 + i * st; s_ = sec(t)
        if t >= DUR: break
        drums = s_ in ("intro", "sneak", "after", "dark", "end")
        if i == 0: put(shift(PAD, c - 12, bar), t, 0.16 if s_ != "sad" else 0.26)
        if drums:
            fill = (b % 4 == 3) and i >= 12                 # break toutes les 4 mesures
            if i in (0, 3, 6, 10, 13) and not fill: put(KD if i == 0 else K, t, 0.6 if i in (0, 10) else 0.42)
            if i in (0, 6, 10): put(b808(mid(r + 12), 4 * st), t, 0.5 if s_ != "dark" else 0.62)
            if i in (4, 12): put(C, t, 0.5); put(S, t, 0.35 if i == 12 else 0.2)
            if fill: put(S, t, 0.25 + 0.08 * (i - 12)); put(S, t + st / 2, 0.2 + 0.08 * (i - 12))
            put(H, t, 0.13 if i % 4 == 0 else 0.08)        # charleston en doubles croches
            if i in (7, 15) and b % 2: [put(H, t + k * st / 3, 0.07) for k in (1, 2)]
            if i == 14 and b % 2 == 0: put(HO, t, 0.08)
        if s_ in ("sneak", "intro", "dark"):            # pizzicato d'espionne (plus présent = plus d'élan)
            m = PIZZ[i]
            if m is not None:
                key = m + 12
                if key not in cache: cache[key] = pizz(mid(key))
                put(cache[key], t, 0.45 if s_ == "sneak" else 0.28)
        if s_ in ("build",):                           # tic-tac qui accélère
            put(TK, t, 0.25 + 0.3 * (t - EV["build"]) / max(0.1, EV["hit"] - EV["build"]))
            if i % 4 == 0: put(pizz(mid(55 + int(4 * (t - EV["build"])))), t, 0.3)
        if s_ in ("intro", "dark", "end", "sad"):     # boîte à musique (motif sur 2 mesures)
            for (k, m) in MOTIF:
                if (b % 2) * 16 + i == k:
                    put(musicbox(mid(m - (12 if s_ == "dark" else 0))), t, 0.32 if s_ != "sad" else 0.22)
# montée avant la révélation, puis silence net et impact
put(RIS, EV["hit"] - 2.1, 0.45)
i0, i1 = int(EV["hit"] * SR), int((EV["hit"] + 0.05) * SR); out[i0 - int(0.08 * SR):i0] *= np.linspace(1, 0, int(0.08 * SR)); out[i0:int((EV["hit"] + 0.25) * SR)] = 0
put(KD, EV["hit"] + 0.02, 1.0); put(b808(mid(26), 1.2), EV["hit"] + 0.02, 0.8)
put(KD, EV["cheh"], 1.0); put(b808(mid(31), 1.5), EV["cheh"], 0.8)
out = out[:N]
_lp = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "highpass=f=35,lowpass=f=7500", "-f", "f32le", "-"], input=out.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
out = np.frombuffer(_lp, np.float32).copy()[:N]; out /= np.max(np.abs(out)) + 1e-9
np.save(os.path.join(HERE, "beat.npy"), out.astype(np.float32))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", os.path.join(HERE, "beat.wav")], input=(out * 0.9).astype(np.float32).tobytes(), check=True)
print("beat7", DUR, "s")
