# Beat n°4 original (drill sombre façon référence, 142 BPM, sol mineur — tonalité mesurée sur l'extrait) : sons d'instruments earshot transposés
# (nappe de verre C5, accord stab C4, grosse caisse profonde) + 808 glissée + charleston en triolets.
import numpy as np, subprocess, sys, os
SR = int(sys.argv[1]) if len(sys.argv) > 1 else 44100
DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
HERE = os.path.dirname(os.path.abspath(__file__))
def load(n):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, n), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.float32).copy(); return x / (np.max(np.abs(x)) + 1e-9)
K, KD, S, C, H, HO = (load(f) for f in ["kick_punch.wav", "kick_deep.wav", "snare_fat.wav", "clap_hands.wav", "hat_closed.wav", "hat_open.wav"])
PAD, STAB = load("pad_glass.wav"), load("stab_chord.wav")
def shift(x, semis, dur=None):   # transposition par rééchantillonnage
    r = 2 ** (semis / 12); idx = np.arange(0, len(x) - 1, r); y = np.interp(idx, np.arange(len(x)), x)
    if dur: n = int(dur * SR); y = y[:n]; f = min(len(y), int(0.08 * SR)); y[-f:] *= np.linspace(1, 0, f)
    return y
N = int(DUR * SR); out = np.zeros(N + SR * 6, np.float32)
st = 60 / 142 / 4
def put(x, t, g):
    i = int(t * SR); n = min(len(x), len(out) - i); out[i:i + n] += x[:n] * g
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def slide808(f0, f1, d):
    t = np.arange(int(d * SR)) / SR; k = np.clip((t - d * 0.55) / (d * 0.25), 0, 1); fr = f0 * (f1 / f0) ** k
    x = np.sin(2 * np.pi * np.cumsum(fr) / SR); x = np.tanh(3.0 * x) * np.exp(-t * 0.9); x[:200] *= np.linspace(0, 1, 200); x[-400:] *= np.linspace(1, 0, 400); return x
# grille : Am - F - Dm - E (pad en verre transposé depuis C5, stab depuis C4)
chords = [-5, -9, -12, -10]     # sol mineur : Gm, Eb, Cm, D (un ton sous la version la mineur)
roots = [31, 27, 24, 26]
bar = 16 * st
for b in range(int(DUR / bar) + 1):
    t0 = b * bar; c = chords[b % 4]
    put(shift(PAD, c - 12, bar * 1.05), t0, 0.28)                  # nappe une octave plus bas
    for i in (0, 6):                                               # stabs mélancoliques
        put(shift(STAB, c, 0.5), t0 + i * st, 0.22)
    if b % 2: put(shift(STAB, c + 3, 0.4), t0 + 11 * st, 0.16)
    r = roots[b % 4]; put(slide808(mid(r), mid(r), 6 * st), t0, 0.55); put(slide808(mid(r), mid(r + 5), 5 * st), t0 + 10 * st, 0.5)
    put(KD, t0, 0.5); put(K, t0 + 10 * st, 0.55)
    put(S, t0 + 8 * st, 0.6); put(C, t0 + 8 * st, 0.35)                # caisse claire au temps 3 (drill)
    if b % 2: put(S, t0 + 14 * st, 0.3)
    for i in range(16):                                              # charleston drill : croches + triolets
        if i % 2 == 0: put(H, t0 + i * st, 0.18 if i % 4 else 0.24)
    if b % 2 == 0:
        for j in range(3): put(H, t0 + 6 * st + j * (2 * st / 3), 0.15)
    else:
        for j in range(6): put(H, t0 + 12 * st + j * (2 * st / 3), 0.13 + 0.02 * j)
    put(HO, t0 + 15 * st, 0.08)
out = out[:N]; out /= np.max(np.abs(out)) + 1e-9
np.save(os.path.join(HERE, "beat.npy"), out.astype(np.float32))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", os.path.join(HERE, "beat.wav")], input=(out * 0.9).astype(np.float32).tobytes(), check=True)
print("beat4", DUR, "s")
