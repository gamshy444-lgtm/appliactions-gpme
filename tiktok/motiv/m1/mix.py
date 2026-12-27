"""Motivation — voice + original lo-fi beat (92 BPM, built from synths) + SFX → out/mix.wav"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, limit, noise, bp, hp, lp, t_, env_exp, norm, whoosh, thump, pop, ding, crash, compress, click
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR) + SR
mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
BPM = 92; B = 60 / BPM
def kick(): tt = t_(.45); return norm(np.sin(2 * np.pi * np.cumsum(48 + 110 * np.exp(-tt / .035)) / SR) * np.exp(-tt / .18))
def snare(): tt = t_(.3); return norm(bp(noise(.3), 1200, 7000) * np.exp(-tt / .07) + .4 * np.sin(2 * np.pi * 190 * tt) * np.exp(-tt / .05))
def hat(o=False): d = .25 if o else .05; return norm(hp(noise(d), 7000) * env_exp(d, .07 if o else .012))
def note(f, d, g=1.):
    tt = t_(d); w = sum(np.sin(2 * np.pi * f * h * tt * (1 + .0015 * np.sin(2 * np.pi * 5 * tt))) / h for h in (1, 2, 3, 4))
    return lp(w, 1800) * np.minimum(1, tt / .03) * np.exp(-tt / (d * .6)) * g
CH = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 65]]  # Am7 Fmaj7 Cmaj7 G7
mf = lambda m: 440 * 2 ** ((m - 69) / 12)
END = 31.5; ramp = next((e['t'] for e in E['ev'] if e['type'] == 'beatup'), 20.6)
bar = 0; t = 0.0
while t < DUR:
    ch = CH[bar % 4]
    for m in ch: add(mus, note(mf(m), 4 * B, .16), t, .5, -.2 + .13 * ch.index(m))
    add(mus, note(mf(ch[0] - 12), 4 * B, .5), t, .5, 0)
    for b in range(4):
        tb = t + b * B
        if tb > END: break
        full = tb > 1.0
        if full and b in (0, 2): add(mus, kick(), tb, .9, 0)
        if full and b == 2 and bar % 2: add(mus, kick(), tb + B * .75, .6, 0)
        if full and b in (1, 3): add(mus, snare(), tb, .45, .05)
        for h in range(2 if tb < ramp else 4): add(mus, hat(h == 3 and tb >= ramp), tb + h * B / (2 if tb < ramp else 4), .16 if h % 2 else .22, .3)
    t += 4 * B; bar += 1
mus = lp(mus.T, 9000).T if False else mus
fade = np.ones(N); i0 = int(END * SR); fade[i0:] = np.linspace(1, 0, N - i0) if N > i0 else 1; mus *= fade[:, None]
def riser(d=.6): tt = t_(d); return norm(bp(noise(d), 800, 9000) * (tt / d) ** 2)
for e in E['ev']:
    t, ty = e['t'], e['type']
    if ty == 'cut': add(fx, pop(1), t, .35, 0); add(fx, whoosh(.18, 1), t - .09, .18, .2)
    elif ty == 'kw': add(fx, click(1, 1), t, .12, -.2)
    elif ty == 'count':
        for k in range(14): add(fx, click(1.4, .4), t + k * .075, .2, .2)
        add(fx, ding(1), t + 1.15, .25, 0)
    elif ty == 'impact': add(fx, thump(1, 45), t, .8, 0)
    elif ty == 'boom': add(fx, thump(1, 38), t, 1, 0); add(fx, crash(.6), t, .2, 0)
    elif ty == 'stamp': add(fx, thump(1, 70), t, .7, 0); add(fx, click(.6, 1), t, .3, 0)
    elif ty == 'riser': add(fx, riser(1.0), t, .3, 0)
    elif ty == 'click': add(fx, click(1, 1), t, .6, 0); add(fx, ding(1), t + .05, .3, 0)
    elif ty == 'swoosh': add(fx, whoosh(.35, 1), t, .35, .3)
    elif ty == 'beatup': add(fx, riser(.5), t - .5, .25, 0)
v, sr = sf.read(os.path.join(HERE, 'voice', 'voix_final.wav')); v = v.mean(1) if v.ndim > 1 else v
v = compress(norm(v) * .9, thr=.25, ratio=3); v *= 10 ** (-16 / 20) / max(1e-6, np.sqrt((v[np.abs(v) > .02] ** 2).mean()))
vox = np.zeros((N, 2)); add(vox, v, 0.0, .8, 0)
ve = np.convolve(np.abs(vox[:, 0]), np.ones(4410) / 4410, 'same'); duck = 1 - .55 * np.clip(ve / (ve.max() * .2 + 1e-9), 0, 1)
mus = mus / (np.abs(mus).max() + 1e-9) * .32 * duck[:, None]; fx *= .55
mix = mus + fx + vox
for ch in range(2): mix[:, ch] = limit(mix[:, ch], .9)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix[:int(DUR * SR)].astype(np.float32), SR); print('mix ok')
