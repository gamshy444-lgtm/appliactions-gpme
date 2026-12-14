"""« Ton toi du futur t'appelle » — dialogue + bruitages RÉELS (banque earshot, engine/bank) au lieu des sons codés.
Pas de musique (Wilfried ajoute la sienne). Usage: LIB=<render> python3 mix_real.py <epdir>"""
import json, os, sys, glob
import numpy as np, soundfile as sf, librosa
LIB = os.environ['LIB']; sys.path.insert(0, LIB)
from core.audio.sfx import SR, add, limit, norm, compress, t_
HERE = os.path.abspath(sys.argv[1]); BANK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'bank')
E = json.load(open(os.path.join(HERE, 'events.json'))); DUR = E['dur']; N = int(DUR * SR) + SR
fx = np.zeros((N, 2)); rng = np.random.default_rng(3); last = {}
_c = {}
def snd(name, dur=None):
    """One take of a bank sound, never the same take twice in a row (no machine-gun)."""
    takes = sorted(glob.glob(os.path.join(BANK, f'{name}_*.wav')))
    k = (last.get(name, -1) + 1 + int(rng.integers(0, len(takes) - 1 or 1))) % len(takes); last[name] = k
    f = takes[k]
    if f not in _c:
        y, sr = sf.read(f); y = y.mean(1) if y.ndim > 1 else y
        y = librosa.resample(y, orig_sr=sr, target_sr=SR); y, _ = librosa.effects.trim(y, top_db=45); _c[f] = norm(y)
    y = _c[f]
    if dur: n = int(dur * SR); y = y[:n] * np.minimum(1, np.linspace(1, 0, min(n, len(y))) * 8)
    return y
def at_peak(y, t):
    """start time so that the sound's loudest moment lands on t (whooshes, risers)."""
    e = np.convolve(np.abs(y), np.ones(441) / 441, 'same'); return t - np.argmax(e) / SR
def beep(f=425, d=.25): tt = t_(d); return norm(np.sin(2 * np.pi * f * tt) * np.minimum(1, tt / .01))
for e in E['ev']:
    t, ty = e['t'], e['type']
    if ty == 'ring': add(fx, snd('vibrate', 1.0), t, .55, 0)
    elif ty == 'glitch': add(fx, snd('glitch'), t, .3, 0); add(fx, snd('sub'), t, .45, 0)
    elif ty == 'pickup': add(fx, snd('tap'), t, .6, 0)
    elif ty == 'split': y = snd('air'); add(fx, y, at_peak(y, t), .45, 0); add(fx, snd('boom', 1.4), t, .5, 0)
    elif ty == 'cutF': y = snd('air'); add(fx, y, at_peak(y, t), .16, -.3)
    elif ty == 'cutP': y = snd('air'); add(fx, y, at_peak(y, t), .16, .3)
    elif ty == 'boom': add(fx, snd('boom', 1.6), t, .75, 0)
    elif ty == 'rise': y = snd('rev'); add(fx, y, at_peak(y, t), .28, 0); add(fx, snd('ding'), t, .18, 0)
    elif ty == 'pop': add(fx, snd('pop'), t, .4, 0)
    elif ty == 'heart': add(fx, snd('heart', 2.4), t, .7, 0)
    elif ty == 'strobe': pass  # le battement de coeur réel suffit, le grésillement codé faisait « synthé »
    elif ty == 'swoosh': y = snd('air'); add(fx, y, at_peak(y, t), .4, 0)
    elif ty == 'crackle': add(fx, snd('static', .25), t, .35, -.3)
    elif ty == 'flip': add(fx, snd('page', .5), t, .45, .2)
    elif ty == 'check': add(fx, snd('tick'), t, .4, (rng.random() - .5) * .6)
    elif ty == 'count': add(fx, snd('tick'), t, .3, 0)
    elif ty == 'tick': add(fx, snd('clock', .3), t, .35, 0)
    elif ty == 'drop': y = snd('rev'); add(fx, y, at_peak(y, t), .35, 0); add(fx, snd('boom', 1.8), t, .9, 0)
    elif ty == 'shine': add(fx, snd('twinkle'), t, .2, 0)
    elif ty == 'hangup':  # la tonalité « occupé » est un vrai bip de téléphone : on la garde
        for k in range(3): add(fx, beep(), t + k * .45, .3, 0)
v, _ = sf.read(os.path.join(HERE, 'voice', 'voix.wav')); v = v.mean(1) if v.ndim > 1 else v
v = compress(norm(v) * .9, thr=.3, ratio=2.5); vox = np.zeros((N, 2)); add(vox, v, 0.0, .9, 0)
mix = vox + fx * .6
for ch in range(2): mix[:, ch] = limit(mix[:, ch], .9)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix[:int(DUR * SR)].astype(np.float32), SR)
sf.write(os.path.join(HERE, 'out', 'sfx_only.wav'), (fx[:int(DUR * SR)] * .6).astype(np.float32), SR); print('mix ok (earshot)')
