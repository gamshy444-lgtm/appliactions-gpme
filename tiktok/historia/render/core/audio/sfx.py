"""Procedural sound effects (rebuilt; same API as the old lemo-opuscar core/audio/sfx.py)."""
import numpy as np
from scipy.signal import butter, sosfilt
SR = 44100
rng = np.random.default_rng(7)
def t_(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.uniform(-1, 1, int(d * SR))
def _f(x, kind, f): return sosfilt(butter(2, f, kind, fs=SR, output='sos'), x)
def bp(x, lo, hi): return _f(x, 'bandpass', [lo, min(hi, SR / 2 - 100)])
def hp(x, f): return _f(x, 'highpass', f)
def lp(x, f): return _f(x, 'lowpass', f)
def env_exp(d, tau): return np.exp(-t_(d) / tau)
def norm(x): m = np.abs(x).max(); return x / m if m > 0 else x
def add(buf, x, t, g=1., pan=0.):
    i = int(max(0, t) * SR); x = x[:max(0, len(buf) - i)]
    if not len(x): return
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2); buf[i:i + len(x), 0] += x * g * l * 1.414; buf[i:i + len(x), 1] += x * g * r * 1.414
def whoosh(d=.3, b=1.):
    tt = t_(d); n = noise(d); f0 = 400 + 3000 * np.sin(np.pi * tt / d) ** 2 * b
    y = np.zeros_like(n); s = butter(2, [300, 6000], 'bandpass', fs=SR, output='sos'); y = sosfilt(s, n)
    return norm(y * np.sin(np.pi * tt / d) ** 2 * (0.6 + 0.4 * f0 / f0.max()))
def thump(b=1., f=50):
    d = .5; tt = t_(d); ph = 2 * np.pi * np.cumsum(f * (1 + 2.5 * np.exp(-tt / .03))) / SR
    return norm(np.sin(ph) * np.exp(-tt / .14) * b + .3 * lp(noise(d), 200) * np.exp(-tt / .02))
def pop(b=1.): d = .08; tt = t_(d); return norm(np.sin(2 * np.pi * 900 * tt * (1 - tt * 4)) * np.exp(-tt / .015))
def ding(b=1.): d = 1.; tt = t_(d); return norm((np.sin(2 * np.pi * 1760 * tt) + .5 * np.sin(2 * np.pi * 2640 * tt)) * np.exp(-tt / .25))
def crash(b=1.): d = 1.2; return norm(hp(noise(d), 4000) * env_exp(d, .3))
def click(b=1., g=1.): d = .02; return norm(hp(noise(d), 2000) * env_exp(d, .003)) * g
def compress(x, thr=.25, ratio=3.):
    a = np.abs(x); env = np.convolve(a, np.ones(441) / 441, 'same'); gain = np.where(env > thr, (thr + (env - thr) / ratio) / np.maximum(env, 1e-9), 1.); return x * gain
def limit(x, c=.9): return np.tanh(x / c) * c
