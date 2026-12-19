"""python3 make_sfx.py -> sfx/lux_*.wav : bruitages « premium » faits en code (couches + sub + réverbe douce).
Chaque son est mono 48 kHz, crête -1 dBFS. Les temps de crête (pour placer le son sur l'image) sont dans PEAKS (build_ep.py les lit)."""
import numpy as np, os, json, subprocess
SR = 48000; HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, "sfx")
rng = np.random.default_rng(7)
def t(d): return np.arange(int(d * SR)) / SR
def env(x, a, d):  # attaque linéaire a s, décroissance expo d s
    tt = np.arange(len(x)) / SR; e = np.minimum(tt / max(a, 1e-4), 1) * np.exp(-np.maximum(tt - a, 0) / d); return x * e
def lp(x, fc):  # passe-bas 1 pôle x2
    a = np.exp(-2 * np.pi * fc / SR); y = x.copy()
    for _ in range(2):
        z = np.empty_like(y); s = 0.0
        for i in range(len(y)): s = (1 - a) * y[i] + a * s; z[i] = s
        y = z
    return y
def hp(x, fc): return x - lp(x, fc)
def fftconv(a, b): n = len(a) + len(b) - 1; m = 1 << (n - 1).bit_length(); return np.fft.irfft(np.fft.rfft(a, m) * np.fft.rfft(b, m), m)[:n]
def verb(x, dur=1.2, wet=0.22, bright=5000):
    ir = rng.standard_normal(int(dur * SR)) * np.exp(-t(dur) / (dur / 6.5)); ir = lp(ir, bright); ir /= np.sqrt(np.sum(ir ** 2))
    pre = int(0.012 * SR); w = np.concatenate([np.zeros(pre), fftconv(x, ir)]); y = np.zeros(len(w)); y[:len(x)] = x
    return y * (1 - wet) + w * wet
def tone(f, d, parts=((1, 1),), dec=0.4, a=0.002):
    tt = t(d); y = sum(g * np.sin(2 * np.pi * f * k * tt) * np.exp(-tt / (dec / (k ** 0.7))) for k, g in parts); return env(y, a, 10)
def sweep(f0, f1, d, curve=3):
    tt = t(d); f = f1 + (f0 - f1) * np.exp(-curve * tt / d); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def mix(n, *layers):
    y = np.zeros(n)
    for at, x, g in layers: i = int(at * SR); m = min(len(x), n - i); y[i:i + m] += x[:m] * g
    return y
def load(nm):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(OUT, nm + ".wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).astype(float)
def save(nm, y):
    y = y / (np.max(np.abs(y)) + 1e-9) * 0.89; fade = int(0.02 * SR); y[-fade:] *= np.linspace(1, 0, fade)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f64le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "pcm_s16le", os.path.join(OUT, nm + ".wav")], input=y.astype(np.float64).tobytes(), check=True)
PEAKS = {}
# 1) lux_hit (tampons) : souffle inversé qui monte -> sub 55->36 Hz + corps (impact2 grave) + clic, réverbe de salle
pk = 0.22; n = int(1.6 * SR)
swell = hp(lp(rng.standard_normal(int(pk * SR)), 3500), 300) * np.linspace(0, 1, int(pk * SR)) ** 3
sub = sweep(55, 36, 0.7, 2) * np.exp(-t(0.7) / 0.28)
body = lp(load("impact2"), 2500)
click = hp(rng.standard_normal(int(0.006 * SR)), 2000) * np.exp(-t(0.006) / 0.0015)
save("lux_hit", verb(mix(n, (0, swell, 0.35), (pk, sub, 1.0), (pk, body, 0.7), (pk, click, 0.5)), 1.4, 0.18)); PEAKS["lux_hit"] = pk
# 2) lux_pop (étiquettes) : bulle ronde 1100->380 Hz + petit corps 170 Hz, réverbe courte
y = mix(int(0.5 * SR), (0, sweep(1100, 380, 0.09, 4) * np.exp(-t(0.09) / 0.03), 1.0), (0, np.sin(2 * np.pi * 170 * t(0.12)) * np.exp(-t(0.12) / 0.035), 0.6))
save("lux_pop", verb(y, 0.5, 0.15)); PEAKS["lux_pop"] = 0.004
# 3) lux_notif (SMS) : deux notes rondes type marimba (E6 puis B6), réverbe douce
mar = ((1, 1), (3.9, 0.18), (9.2, 0.05))
y = mix(int(1.0 * SR), (0, tone(1318.5, 0.6, mar, 0.25), 0.8), (0.085, tone(1975.5, 0.7, mar, 0.3), 0.9))
save("lux_notif", verb(y, 0.9, 0.25, 7000)); PEAKS["lux_notif"] = 0.09
# 4) lux_whoosh (coupes) : bruit filtré dont le centre monte puis redescend, crête à 0.26 s, + souffle grave
d = 0.5; tt = t(d); pk = 0.26; e = np.where(tt < pk, (tt / pk) ** 2.5, np.exp(-(tt - pk) / 0.07))
nz = rng.standard_normal(len(tt)); bands = sum(hp(lp(nz, fc * 1.4), fc * 0.7) * np.exp(-((tt - pk) / w) ** 2) for fc, w in ((900, 0.25), (2200, 0.09), (4200, 0.04)))
low = lp(rng.standard_normal(len(tt)), 220)
save("lux_whoosh", verb((bands + low * 0.8) * e, 0.6, 0.12)); PEAKS["lux_whoosh"] = pk
# 5) lux_shimmer (couronne, abonne-toi) : arpège brillant C6-E6-G6-C7 + scintillement + nappe grave
cl = ((1, 1), (2.0, 0.3), (3.0, 0.12), (5.4, 0.05)); n = int(2.0 * SR)
notes = [(0.0, 1046.5), (0.05, 1318.5), (0.1, 1568.0), (0.15, 2093.0)]
spark = hp(rng.standard_normal(int(0.8 * SR)), 6000) * np.exp(-t(0.8) / 0.25) * (rng.random(int(0.8 * SR)) > 0.985)
y = mix(n, *[(a, tone(f, 1.2, cl, 0.5), 0.5) for a, f in notes], (0.0, spark, 0.6), (0.0, np.sin(2 * np.pi * 130.8 * t(1.2)) * env(np.ones(int(1.2 * SR)), 0.08, 0.4), 0.35))
save("lux_shimmer", verb(y, 1.8, 0.35, 8000)); PEAKS["lux_shimmer"] = 0.16
# 6) lux_tick (horloge) : tic-tac sec mécanique, deux fois
tk = lambda f: hp(rng.standard_normal(int(0.03 * SR)), 1500) * np.exp(-t(0.03) / 0.004) + tone(f, 0.03, ((1, 1),), 0.01) * 0.4
save("lux_tick", verb(mix(int(0.9 * SR), (0, tk(3200), 1), (0.5, tk(2600), 0.8)), 0.4, 0.1)); PEAKS["lux_tick"] = 0.002
# 7) lux_poll (sondage) : montée courte + 3 pops qui montent (les barres se remplissent)
d = 0.35; rise = hp(lp(rng.standard_normal(int(d * SR)), 5000), 500) * np.linspace(0, 1, int(d * SR)) ** 2
pops = [(d + k * 0.13, sweep(700 + 250 * k, 300 + 120 * k, 0.08, 4) * np.exp(-t(0.08) / 0.025), 0.8) for k in range(3)]
save("lux_poll", verb(mix(int(1.4 * SR), (0, rise, 0.4), *pops), 0.6, 0.18)); PEAKS["lux_poll"] = d
# 8) lux_flash (flash photo) : obturateur + petit scintillement
y = mix(int(1.2 * SR), (0, load("shutter"), 1.0), (0.03, spark[:int(0.5 * SR)], 0.5))
save("lux_flash", verb(y, 0.8, 0.2, 9000)); PEAKS["lux_flash"] = 0.01
# 9) lux_ring (appel entrant) : motif marimba G5-D6-B5-D6 en trille, joué 2 fois
notes = [783.99, 1174.66, 987.77, 1174.66, 783.99, 1174.66, 987.77, 1174.66]
L = [(i * 0.11, tone(f, 0.45, mar, 0.18), 0.75) for i, f in enumerate(notes)] + [(1.25 + i * 0.11, tone(f, 0.45, mar, 0.18), 0.75) for i, f in enumerate(notes)]
save("lux_ring", verb(mix(int(2.7 * SR), *L), 0.8, 0.2, 7500)); PEAKS["lux_ring"] = 0.02
json.dump(PEAKS, open(os.path.join(OUT, "lux_peaks.json"), "w"), indent=1); print(PEAKS)
