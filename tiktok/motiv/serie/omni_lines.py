"""OmniVoice (k2-fsa, voice design) — deux VRAIES voix différentes : P = toi aujourd'hui, F = toi dans 5 ans.
Chaque personnage : 1re réplique créée par description (instruct), puis clonée pour toutes ses autres répliques (même voix d'un bout à l'autre).
Contrôle Whisper : chaque prise retranscrite, gardée si le texte entendu = le texte écrit. Usage: omni_lines.py NN outdir → lKK.omni.wav"""
import sys, re, os, difflib, unicodedata, torch, librosa, numpy as np, soundfile as sf
from num2words import num2words
from faster_whisper import WhisperModel
from omnivoice import OmniVoice
torch.set_num_threads(4)
HERE = os.path.dirname(os.path.abspath(__file__)); nn, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
txt = open(os.path.join(HERE, 'SCRIPTS.md')).read()
blk = re.search(rf'^## {nn} — (.*?)\n(.*?)(?=^## |\Z)', txt, re.S | re.M)
lines = [(m.group(1), m.group(2).strip()) for m in re.finditer(r'^([FP]) : (.+)$', blk.group(2), re.M)]
VOICE = {'P': os.environ.get('OMNI_P', 'male, young adult, moderate pitch'), 'F': os.environ.get('OMNI_F', 'male, middle-aged, low pitch')}
m = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='cpu', dtype=torch.float32); SR = 24000
asr = WhisperModel('small', device='cpu', compute_type='int8')
def norm(s):
    s = re.sub(r'\d+(?:[  ]\d{3})*', lambda g: ' ' + num2words(int(re.sub(r'\D', '', g.group())), lang='fr') + ' ', s.lower())
    s = unicodedata.normalize('NFD', s); return ''.join(c for c in s if c.isalnum() or c == ' ').split()
def heard(w): return ' '.join(x.text for x in asr.transcribe(librosa.resample(w, orig_sr=SR, target_sr=16000), language='fr', beam_size=5)[0]).strip()
ref = {}
# Casting fixe pour toute la série : OMNI_REF_P / OMNI_REF_F = "chemin.wav|texte dit dans l'extrait"
for w in 'PF':
    r = os.environ.get('OMNI_REF_' + w)
    if r and os.environ.get('OMNI_DESIGN_' + w) is None: ref[w] = tuple(r.split('|', 1))
if os.environ.get('OMNI_DESIGN_F'): VOICE['F'] = os.environ['OMNI_DESIGN_F']  # ép. 15 : F = toi enfant, voix conçue à part
for k, (who, t) in enumerate(lines):
    f = os.path.join(out, f'l{k:02d}.omni.wav'); best = None
    for s in range(6):
        kw = dict(text=t, language='fr', seed=17 + 101 * s, num_step=32)
        if who in ref: kw.update(ref_audio=ref[who][0], ref_text=ref[who][1])
        else: kw['instruct'] = VOICE[who]
        w = m.generate(**kw)[0]; w = np.asarray(w.cpu() if hasattr(w, 'cpu') else w, dtype=np.float32).squeeze()
        h = heard(w); sc = difflib.SequenceMatcher(None, norm(t), norm(h)).ratio()
        if best is None or sc > best[0]: best = (sc, w, h)
        if sc >= .95: break
    sf.write(f, best[1], SR)
    if who not in ref: ref[who] = (f, t)  # cette prise devient LA voix du personnage
    print(k, who, round(best[1].shape[-1] / SR, 2), 's | entendu:', best[2], '| score', round(best[0], 2), '| essais', s + 1, flush=True)
