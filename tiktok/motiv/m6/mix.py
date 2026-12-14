"""Motivation #5 « Ton toi du futur t'appelle » — dialogue + SFX only (no music: Wilfried adds his own)"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, limit, noise, bp, hp, lp, t_, env_exp, norm, whoosh, thump, pop, ding, crash, click, compress
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR) + SR
fx = np.zeros((N, 2))
def ringtone(d=1.0): tt = t_(d); s = (np.sin(2 * np.pi * 880 * tt) + np.sin(2 * np.pi * 1320 * tt)) * (np.sin(2 * np.pi * 16 * tt) > 0); return norm(s * np.minimum(1, tt / .01) * (tt < d - .02))
def glitchs(): return norm(np.concatenate([bp(noise(.04), 300, 5000) * (k % 2) for k in range(8)]))
def beep(f=425, d=.25): tt = t_(d); return norm(np.sin(2 * np.pi * f * tt) * np.minimum(1, tt / .01))
def riser(d): tt = t_(d); return norm(bp(noise(d), 600, 9000) * (tt / d) ** 2.5)
for e in E['ev']:
    t, ty = e['t'], e['type']
    if ty == 'ring': add(fx, ringtone(.9), t, .35, 0)
    elif ty == 'glitch': add(fx, glitchs(), t, .45, 0); add(fx, thump(1, 50), t, .5, 0)
    elif ty == 'pickup': add(fx, click(1, 1), t, .6, 0)
    elif ty == 'split': add(fx, whoosh(.3, 1), t - .15, .5, 0); add(fx, thump(1, 60), t, .5, 0)
    elif ty == 'cutF': add(fx, whoosh(.15, 1), t - .08, .14, -.3)
    elif ty == 'cutP': add(fx, whoosh(.15, 1), t - .08, .14, .3)
    elif ty == 'boom': add(fx, thump(1, 36), t, .8, 0); add(fx, crash(.7), t, .15, 0)
    elif ty == 'rise': add(fx, riser(.6), t - .6, .35, 0); add(fx, ding(1), t, .25, 0)
    elif ty == 'pop': add(fx, pop(1), t, .4, 0)
    elif ty == 'hangup':
        for k in range(3): add(fx, beep(), t + k * .45, .3, 0)
v, _ = sf.read(os.path.join(HERE, 'voice', 'voix_final.wav')); v = v.mean(1) if v.ndim > 1 else v
v = compress(norm(v) * .9, thr=.3, ratio=2.5); vox = np.zeros((N, 2)); add(vox, v, 0.0, .9, 0)
mix = vox + fx * .5
for ch in range(2): mix[:, ch] = limit(mix[:, ch], .9)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix[:int(DUR * SR)].astype(np.float32), SR); print('mix ok')
