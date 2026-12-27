# Beat trap/drill original (140 BPM, do mineur) : batterie earshot + 808 + cloche + nappe de synthèse.
import numpy as np, subprocess, sys, os
SR = int(sys.argv[1]) if len(sys.argv) > 1 else 44100
DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 100.0
HERE = os.path.dirname(os.path.abspath(__file__))
def load(n):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, n), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.float32).copy(); return x / (np.max(np.abs(x)) + 1e-9)
K, S, C, H, HO = (load(f) for f in ["kick_punch.wav", "snare_fat.wav", "clap_hands.wav", "hat_closed.wav", "hat_open.wav"])
N = int(DUR * SR); out = np.zeros(N + SR * 3, np.float32)
bpm = 140; st = 60 / bpm / 4  # double-croche
def put(x, t, g):
    i = int(t * SR); out[i:i + len(x)] += x[:len(out) - i] * g
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def bell(f, d=0.9):
    t = np.arange(int(d * SR)) / SR; e = np.exp(-t * 5.5)
    return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.0 * t) * np.exp(-t * 9) + 0.15 * np.sin(2 * np.pi * f * 3.01 * t) * np.exp(-t * 14)) * e
def b808(f, d):
    t = np.arange(int(d * SR)) / SR; fr = f * (1 + 0.9 * np.exp(-t * 40)); ph = 2 * np.pi * np.cumsum(fr) / SR
    x = np.tanh(2.2 * np.sin(ph)) * np.exp(-t * 1.6); x[-200:] *= np.linspace(1, 0, 200); return x
def pad(fs, d):
    t = np.arange(int(d * SR)) / SR; x = np.zeros_like(t)
    for f in fs:
        for det in (-0.25, 0.25): x += np.sin(2 * np.pi * (f + det) * t) + 0.3 * np.sin(4 * np.pi * (f + det) * t)
    env = np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4); return x * env / len(fs)
chords = [[48, 51, 55], [44, 48, 51], [41, 44, 48], [43, 47, 50]]       # Cm Ab Fm G
roots = [36, 32, 29, 31]
mel = [72, None, 75, 79, None, 75, 74, None, 72, None, 70, 72, None, 67, None, None]   # 1 mesure
bar = 16 * st; nb = int(DUR / bar) + 1
for b in range(nb):
    t0 = b * bar; ci = (b // 1) % 4
    put(pad([mid(m) for m in chords[ci]], bar), t0, 0.06)
    for i, m in enumerate(mel):
        if m is not None: put(bell(mid(m + (0 if ci < 2 else -2 if ci == 2 else -1))), t0 + i * st, 0.16)
    for i in (0, 7, 10):                                    # kick + 808
        put(K, t0 + i * st, 0.9); put(b808(mid(roots[ci]), (16 - i) * st if i == 10 else 3 * st), t0 + i * st, 0.55)
    put(S, t0 + 8 * st, 0.6); put(C, t0 + 8 * st, 0.45)    # caisse claire au temps 3
    for i in range(0, 16, 2): put(H, t0 + i * st, 0.22 if i % 4 else 0.3)
    if b % 2 == 1:                                          # roulement de charleston
        for j in range(6): put(H, t0 + 12 * st + j * st / 3, 0.18)
    else: put(HO, t0 + 14 * st, 0.12)
out = out[:N]; out /= np.max(np.abs(out)) + 1e-9
np.save(os.path.join(HERE, "beat.npy"), out.astype(np.float32))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", os.path.join(HERE, "beat.wav")], input=(out * 0.9).astype(np.float32).tobytes(), check=True)
print("beat", DUR, "s")
