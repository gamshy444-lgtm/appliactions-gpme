"""Motivation #4 best-of — SFX only (no music: Wilfried adds his own) → out/mix.wav"""
import json, os, sys
import numpy as np, soundfile as sf
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, limit, noise, bp, hp, lp, t_, env_exp, norm, whoosh, thump, pop, ding, crash, click
HERE = os.path.dirname(os.path.abspath(__file__))
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR) + SR
fx = np.zeros((N, 2))
def riser(d): tt = t_(d); return norm(bp(noise(d), 600, 9000) * (tt / d) ** 2.5)
def buzz(d=.5): tt = t_(d); s = np.sign(np.sin(2 * np.pi * 100 * tt)) * .3; return norm(lp(s, 3000) * env_exp(d, .25))
for e in E['ev']:
    t, ty = e['t'], e['type']
    if ty == 'hit': add(fx, thump(1, 42), t, 1, 0); add(fx, crash(.5), t, .2, 0)
    elif ty == 'cut': add(fx, whoosh(.2, 1), t - .1, .35, .2); add(fx, thump(1, 70), t, .45, 0)
    elif ty == 'roll':
        for k in range(8): add(fx, click(1.3, .5), t + k * .055, .3, .15)
    elif ty == 'riser': add(fx, riser(.9), t, .5, 0)
    elif ty == 'riser2': add(fx, riser(.35), t - .15, .35, 0)
    elif ty == 'split': add(fx, whoosh(.25, 1), t - .12, .6, 0); add(fx, thump(1, 55), t, .7, 0)
    elif ty == 'boom': add(fx, thump(1, 34), t, 1, 0); add(fx, crash(1), t, .3, 0)
    elif ty == 'neon': add(fx, buzz(.5), t, .4, 0)
    elif ty == 'pop': add(fx, pop(1), t, .6, 0); add(fx, whoosh(.15, 1), t - .08, .25, 0)
    elif ty == 'click': add(fx, click(1, 1), t, .7, 0); add(fx, ding(1), t + .05, .3, 0)
for ch in range(2): fx[:, ch] = limit(fx[:, ch], .9)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), fx[:int(DUR * SR)].astype(np.float32), SR); print('mix ok')
