"""Motivation #3 (règle du 1 %) — original cinematic score (pads, piano, pulse) + neon SFX → out/mix.wav"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, limit, noise, bp, hp, lp, t_, env_exp, norm, whoosh, thump, pop, ding, crash, compress, click
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR) + SR
ev = lambda ty: [e['t'] for e in E['ev'] if e['type'] == ty]
mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
BPM = 88; B = 60 / BPM; mf = lambda m: 440 * 2 ** ((m - 69) / 12)
T_PIANO = ev('m_start')[0]; T_PULSE = 0.0; T_DRUMS = ev('riser')[0] + 1.55; T_CALM = ev('stamp')[0]; T_TICK = T_PIANO + 11.3
def pad(f, d):
    tt = t_(d); w = sum(np.sin(2 * np.pi * f * (1 + dt) * tt + p) for dt, p in ((-.004, 0), (0, 1), (.004, 2))) + .4 * sum(np.sin(2 * np.pi * 2 * f * (1 + dt) * tt) for dt in (-.003, .003))
    return lp(w, 1400) * np.minimum(1, tt / .9) * np.minimum(1, (d - tt) / .9 + .05)
def piano(f, d=1.6):
    tt = t_(d); w = sum(np.sin(2 * np.pi * f * h * tt) * np.exp(-tt * (1.5 + h)) / h ** 1.3 for h in (1, 2, 3, 4, 5)); return w * np.minimum(1, tt / .004)
def kick(): tt = t_(.6); return norm(np.sin(2 * np.pi * np.cumsum(40 + 90 * np.exp(-tt / .04)) / SR) * np.exp(-tt / .3))
def snare(): tt = t_(.4); return norm(bp(noise(.4), 900, 6000) * np.exp(-tt / .12) + .5 * np.sin(2 * np.pi * 170 * tt) * np.exp(-tt / .06))
def tick(): return norm(hp(noise(.04), 8000) * env_exp(.04, .01))
CH = [[57, 64, 69, 72], [53, 60, 65, 69], [48, 55, 64, 67], [55, 62, 67, 71]]  # Am F C G (open voicings)
bar = 0; t = 0.0
while t < DUR:
    ch = CH[bar % 4]; L = 4 * B
    for j, m in enumerate(ch): add(mus, pad(mf(m - 12), L + .4), t, .10, -.4 + .27 * j)
    add(mus, pad(mf(ch[0] - 24), L + .4), t, .22 if t >= T_PULSE else .12, 0)
    if t + L > T_PIANO:
        arp = [ch[0], ch[2], ch[3], ch[1] + 12, ch[3], ch[2], ch[1] + 12, ch[3] + 12]
        for k, m in enumerate(arp):
            tk = t + k * B / 2
            if T_PIANO <= tk < DUR - .8: add(mus, piano(mf(m)), tk, .16 if tk < T_CALM else .12, -.25 + .5 * (k % 2))
    for b in range(4):
        tb = t + b * B
        if T_PULSE <= tb < T_CALM: add(mus, kick(), tb, (.7 if tb < T_PIANO else .5) if tb < T_DRUMS else .95, 0)
        if T_DRUMS <= tb < T_CALM:
            if b in (1, 3): add(mus, snare(), tb, .45, .05)
            for h in range(4): add(mus, tick(), tb + h * B / 4, .10 if h % 2 else .16, .3)
        elif T_TICK <= tb < T_DRUMS:
            for h in range(2): add(mus, tick(), tb + h * B / 2, .08, .3)
    t += L; bar += 1
fade = np.ones(N); i0 = int((DUR - 1.2) * SR); fade[i0:] = np.linspace(1, 0, N - i0); fin = np.minimum(1, np.arange(N) / (SR * .6)); mus *= (fade * fin)[:, None]
def riser(d=.6): tt = t_(d); return norm(bp(noise(d), 600, 9000) * (tt / d) ** 2.5)
def buzz(d=.5): tt = t_(d); s = np.sign(np.sin(2 * np.pi * 100 * tt)) * .3 + hp(noise(d), 3000) * (np.random.rand(len(tt)) > .97); return norm(lp(s, 3000) * env_exp(d, .25))
def down(d=1.2): tt = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(220 * np.exp(-tt * 1.2)) / SR) * np.exp(-tt / .6))
def glitch(): return norm(np.concatenate([bp(noise(.05), 400, 4000) * (k % 2) for k in range(6)]))
for e in E['ev']:
    t, ty = e['t'], e['type']
    if ty == 'cut': add(fx, whoosh(.22, 1), t - .12, .16, .2)
    elif ty == 'neon': add(fx, buzz(.5), t, .35, 0); add(fx, click(1, 1), t, .25, 0)
    elif ty == 'riser2': add(fx, riser(1.5), t, .18, 0)
    elif ty == 'riser': add(fx, riser(1.7), t, .35, 0)
    elif ty == 'boom': add(fx, thump(1, 36), t, 1, 0); add(fx, crash(.9), t, .22, 0)
    elif ty == 'down': add(fx, down(1.4), t, .3, 0)
    elif ty == 'hit': add(fx, thump(1, 40), t, .9, 0); add(fx, crash(.5), t, .15, 0)
    elif ty == 'glitch': add(fx, glitch(), t, .35, 0)
    elif ty == 'pop': add(fx, pop(1), t, .4, 0); add(fx, ding(1), t, .12, 0)
    elif ty == 'build':
        for k in range(12): add(fx, click(1.3, .5), t + k * .08, .25, .2)
    elif ty == 'strike': add(fx, whoosh(.3, 1), t, .4, 0)
    elif ty == 'stamp': add(fx, thump(1, 60), t, .8, 0)
    elif ty == 'click': add(fx, click(1, 1), t, .6, 0); add(fx, ding(1), t + .05, .25, 0)
v, sr = sf.read(os.path.join(HERE, 'voice', 'voix_hook.wav')); v = v.mean(1) if v.ndim > 1 else v
v = compress(norm(v) * .9, thr=.25, ratio=3); v *= 10 ** (-16 / 20) / max(1e-6, np.sqrt((v[np.abs(v) > .02] ** 2).mean()))
vox = np.zeros((N, 2)); add(vox, v, 0.0, .85, 0)
ve = np.convolve(np.abs(vox[:, 0]), np.ones(4410) / 4410, 'same'); duck = 1 - .5 * np.clip(ve / (ve.max() * .2 + 1e-9), 0, 1)
mus = mus / (np.abs(mus).max() + 1e-9) * .34 * duck[:, None]; fx *= .55
mix = mus + fx + vox
for ch in range(2): mix[:, ch] = limit(mix[:, ch], .9)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix[:int(DUR * SR)].astype(np.float32), SR); print('mix ok')
