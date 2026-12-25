# Beat n°3 original (jersey club « baddie », 140 BPM, la mineur) : kick rebondi, claps, accords synthé brillants, basse.
import numpy as np, subprocess, sys, os
SR = int(sys.argv[1]) if len(sys.argv) > 1 else 44100
DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
HERE = os.path.dirname(os.path.abspath(__file__))
def load(n):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, n), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.float32).copy(); return x / (np.max(np.abs(x)) + 1e-9)
K, S, C, H, HO = (load(f) for f in ["kick_punch.wav", "snare_fat.wav", "clap_hands.wav", "hat_closed.wav", "hat_open.wav"])
N = int(DUR * SR); out = np.zeros(N + SR * 4, np.float32)
st = 60 / 140 / 4
def put(x, t, g):
    i = int(t * SR); out[i:i + len(x)] += x[:len(out) - i] * g
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def stab(fs, d=0.22):   # accord « supersaw » court, filtré par l'enveloppe
    t = np.arange(int(d * SR)) / SR; x = np.zeros_like(t)
    for f in fs:
        for det in (-0.6, 0, 0.6):
            ph = (f * (1 + det / 100) * t) % 1; x += (2 * ph - 1)
    x /= len(fs) * 3; env = np.exp(-t * 14); x = np.convolve(x * env, np.ones(6) / 6, mode="same")
    return x
def bass(f, d):
    t = np.arange(int(d * SR)) / SR; return np.tanh(1.8 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3) * np.minimum(1, t / 0.005)
prog = [([57, 60, 64, 67], 33), ([53, 57, 60, 64], 29), ([55, 59, 62, 65], 31), ([52, 56, 59, 62], 28)]   # Am7 Fmaj7 G7 E7
stabs = [0, 3, 6, 10, 12]                 # motif d'accords syncopé
bar = 16 * st
for b in range(int(DUR / bar) + 1):
    t0 = b * bar; ch, r = prog[b % 4]
    for i in stabs: put(stab([mid(m + 12) for m in ch]), t0 + i * st, 0.55)
    for i in (0, 6, 10): put(bass(mid(r), 4 * st), t0 + i * st, 0.45)
    for i in (0, 3, 6, 8, 11, 14):        # kick jersey club
        put(K, t0 + i * st, 0.8 if i in (0, 8) else 0.55)
    put(C, t0 + 4 * st, 0.55); put(C, t0 + 12 * st, 0.55); put(S, t0 + 12 * st, 0.25)
    if b % 4 == 3:                         # roulement de claps en fin de cycle
        for j in range(4): put(C, t0 + (14 + j * 0.5) * st, 0.3)
    for i in range(1, 16, 2): put(H, t0 + i * st, 0.2)
    put(HO, t0 + 14 * st, 0.1)
out = out[:N]; out /= np.max(np.abs(out)) + 1e-9
np.save(os.path.join(HERE, "beat.npy"), out.astype(np.float32))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", os.path.join(HERE, "beat.wav")], input=(out * 0.9).astype(np.float32).tobytes(), check=True)
print("beat3", DUR, "s")
