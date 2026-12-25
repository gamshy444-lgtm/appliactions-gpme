# Beat n°2 original (« baddie » drill rebondi, 144 BPM, fa mineur) : pizzicato + 808 glissée + batterie earshot.
import numpy as np, subprocess, sys, os
SR = int(sys.argv[1]) if len(sys.argv) > 1 else 44100
DUR = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
HERE = os.path.dirname(os.path.abspath(__file__))
def load(n):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(HERE, n), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(b, np.float32).copy(); return x / (np.max(np.abs(x)) + 1e-9)
K, S, C, H, HO = (load(f) for f in ["kick_punch.wav", "snare_fat.wav", "clap_hands.wav", "hat_closed.wav", "hat_open.wav"])
N = int(DUR * SR); out = np.zeros(N + SR * 4, np.float32)
st = 60 / 144 / 4
def put(x, t, g):
    i = int(t * SR); out[i:i + len(x)] += x[:len(out) - i] * g
mid = lambda m: 440 * 2 ** ((m - 69) / 12)
def pluck(f, d=0.35):   # pizzicato (Karplus-Strong simplifié)
    n = int(d * SR); p = max(2, int(SR / f)); buf = np.random.RandomState(int(f)).uniform(-1, 1, p); y = np.zeros(n)
    for i in range(n): y[i] = buf[i % p]; buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return y * np.exp(-np.arange(n) / SR * 6)
def glide808(f0, f1, d):
    t = np.arange(int(d * SR)) / SR; fr = f0 + (f1 - f0) * np.clip((t - d * 0.6) / (d * 0.3), 0, 1)
    fr = fr * (1 + 0.8 * np.exp(-t * 45)); x = np.tanh(2.5 * np.sin(2 * np.pi * np.cumsum(fr) / SR)) * np.exp(-t * 1.2)
    x[-300:] *= np.linspace(1, 0, 300); return x
def choir(fs, d):
    t = np.arange(int(d * SR)) / SR; x = sum(np.sin(2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * 5 * t)) for f in fs)
    return x * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.6) / len(fs)
prog = [([53, 56, 60], 41, 44), ([49, 53, 56], 37, 39), ([51, 55, 58], 39, 41), ([48, 52, 55], 36, 41)]   # Fm Db Eb C
mel = [77, None, 80, 77, None, 75, 77, None, 72, None, 73, None, 75, None, 72, None]
bar = 16 * st; cache = {}
for b in range(int(DUR / bar) + 1):
    t0 = b * bar; ch, r0, r1 = prog[b % 4]
    put(choir([mid(m) for m in ch], bar), t0, 0.05)
    for i, m in enumerate(mel):
        if m is None: continue
        m2 = m + (0, -4, -2, -5)[b % 4]
        if m2 not in cache: cache[m2] = pluck(mid(m2))
        put(cache[m2], t0 + i * st, 0.22)
    for i in (0, 3, 6, 10, 13):                 # kick rebondi
        put(K, t0 + i * st, 0.85 if i in (0, 10) else 0.55)
    put(glide808(mid(r0), mid(r1), 6 * st), t0, 0.5); put(glide808(mid(r0), mid(r0), 4 * st), t0 + 10 * st, 0.45)
    put(S, t0 + 4 * st, 0.55); put(C, t0 + 12 * st, 0.5); put(S, t0 + 12 * st, 0.35)   # caisse décalée façon drill
    for i in range(16):
        if i % 2 == 0 or (b % 2 and i in (11, 15)): put(H, t0 + i * st, 0.2 if i % 4 else 0.27)
    put(HO, t0 + 7 * st, 0.12)
out = out[:N]; out /= np.max(np.abs(out)) + 1e-9
np.save(os.path.join(HERE, "beat.npy"), out.astype(np.float32))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", os.path.join(HERE, "beat.wav")], input=(out * 0.9).astype(np.float32).tobytes(), check=True)
print("beat2", DUR, "s")
