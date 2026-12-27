import json, subprocess, numpy as np, soundfile as sf, os, sys
from scipy.signal import butter, sosfilt
H = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(H, 'voice'); SR = 44100
main, _ = sf.read(os.path.join(V, 'main.wav')); hook, _ = sf.read(os.path.join(V, 'hook.wav'))
MT = [(0,1.733),(1.733,1.627),(3.36,3.16),(6.52,2.68),(9.2,2.64),(11.84,3.76),(15.6,.747),(16.347,1.813),(18.16,2.04),(20.2,5),(25.2,.76),(25.96,4.68),(30.64,1.4),(32.04,2.92)]
MTXT = ["Allô ? C'est qui ?","C'est toi. Dans cinq ans.","Arrête ! Alors ? J'suis riche ? J'ai réussi ?","Ça dépend. Là, maintenant, tu fais quoi ?","Bah… je scrolle. Je commence lundi.","C'est exactement ce que je disais. Pendant cinq ans.","Et… ?","Et rien. Il s'est rien passé.","Attends… Comment je change ça ?","Pas lundi. Ce soir. Dix minutes. Un seul truc. Et demain, tu recommences.","C'est tout ?","C'est tout. Mais tous les jours. Moi, je peux plus rien changer. Toi, si.","Pourquoi tu m'appelles maintenant ?","Pour que la prochaine fois… je t'appelle avec une bonne nouvelle."]
segs = [(hook, 0, 4.56, 'F', "Raccroche pas. C'est toi, dans cinq ans. Et j'ai une mauvaise nouvelle."), (hook, 4.56, .66, 'P', "Quoi ?!")]
for i in range(2, 14): segs.append((main, MT[i][0], MT[i][1], 'P' if i % 2 == 0 else 'F', MTXT[i]))
def trim(x):
    e = np.abs(x) > .01; i = np.argmax(e); j = len(x) - np.argmax(e[::-1]); return x[max(0, i - 400):min(len(x), j + 1500)]
def phone(x):
    y = sosfilt(butter(2, [260, 4200], 'bandpass', fs=SR, output='sos'), x); y = np.tanh(y * 2.2) / 2.2; return y * (np.abs(x).max() / (np.abs(y).max() + 1e-9))
out = []; lines = []; t = 0.0; gap = int(.10 * SR)
for k, (src, a, d, who, txt) in enumerate(segs):
    x = trim(src[int(a * SR):int((a + d) * SR)])
    if who == 'F': x = phone(x)
    p = os.path.join(V, f'seg{k:02d}.wav'); sf.write(p, x, SR)
    open(os.path.join(V, f'seg{k:02d}.txt'), 'w').write(txt)
    subprocess.run([sys.executable, os.path.join(H, '../../historia/tools/falign.py'), p, os.path.join(V, f'seg{k:02d}.txt'), os.path.join(V, f'seg{k:02d}.json')], capture_output=True)
    ws = json.load(open(os.path.join(V, f'seg{k:02d}.json')))
    lines.append({'who': who, 'a': round(t, 3), 'b': round(t + len(x) / SR, 3), 'txt': txt, 'words': [{'w': w['w'], 't': round(t + w['t'], 3)} for w in ws if w['w'] not in ('«', '»', ':')]})
    out.append(x); t += len(x) / SR
    if k < len(segs) - 1: out.append(np.zeros(gap)); t += gap / SR
y = np.concatenate([np.zeros(int(.25 * SR))] + out)
for L in lines:
    L['a'] += .25; L['b'] += .25
    for w in L['words']: w['t'] = round(w['t'] + .25, 3)
sf.write(os.path.join(V, 'voix_final.wav'), y, SR); json.dump(lines, open(os.path.join(H, 'lines.json'), 'w'), ensure_ascii=False, indent=0)
json.dump({'dur': round(len(y) / SR + 3.2, 2)}, open(os.path.join(H, 'meta.json'), 'w'))
for L in lines: print(L['who'], L['a'], L['b'], L['txt'][:40], [w['w'] for w in L['words']][:3])
print('dur', len(y) / SR)
