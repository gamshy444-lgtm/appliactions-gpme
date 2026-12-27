"""Chatterbox multilingual (MIT, local, free) — one raw WAV per line of episode NN. Run with the chatterbox venv.
Usage: cbx_lines.py NN outdir   → outdir/lKK.cbx.wav"""
import sys, re, os, torch, torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
torch.set_num_threads(4); torch.manual_seed(7)
HERE = os.path.dirname(os.path.abspath(__file__)); nn, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
txt = open(os.path.join(HERE, 'SCRIPTS.md')).read()
blk = re.search(rf'^## {nn} — (.*?)\n(.*?)(?=^## |\Z)', txt, re.S | re.M)
lines = [(m.group(1), m.group(2).strip()) for m in re.finditer(r'^([FP]) : (.+)$', blk.group(2), re.M)]
m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
# Contrôleur : Whisper retranscrit chaque prise ; on ne garde que si le texte entendu = le texte écrit.
import difflib, unicodedata, librosa
from num2words import num2words
from faster_whisper import WhisperModel
asr = WhisperModel('small', device='cpu', compute_type='int8')
def norm(s):
    s = re.sub(r'\d+(?:[ \u202f]\d{3})*', lambda g: ' ' + num2words(int(re.sub(r'\D', '', g.group())), lang='fr') + ' ', s.lower())
    s = unicodedata.normalize('NFD', s); s = ''.join(c for c in s if c.isalnum() or c == ' ' and not unicodedata.combining(c))
    return s.replace('-', ' ').split()
def heard(wav):
    y = librosa.resample(wav.squeeze().numpy(), orig_sr=m.sr, target_sr=16000)
    return ' '.join(s.text for s in asr.transcribe(y, language='fr', beam_size=5)[0]).strip()
def score(t, h): return difflib.SequenceMatcher(None, norm(t), norm(h)).ratio()
for k, (who, t) in enumerate(lines):
    f = os.path.join(out, f'l{k:02d}.cbx.wav')
    if os.path.exists(f): continue
    # F = you in 5 years: calmer, weightier. P = you today: livelier, reactive.
    # garde-fou : Chatterbox « hallucine » sur les répliques courtes (bruits après la phrase) ou avale des mots.
    # On vise ~13 caractères/s ; hors de [0.65x, 1.5x] → nouvel essai (graine différente), on garde le plus proche.
    exp = len(t) / 13 + .35; best = None
    for s in range(10):
        torch.manual_seed(7 + 101 * s)
        wav = m.generate(t, language_id='fr', exaggeration=.4 if who == 'F' else .62, cfg_weight=.45 if who == 'F' else .35, temperature=.7)
        d = wav.shape[-1] / m.sr; h = heard(wav); sc = score(t, h) - .5 * max(0, abs(d / exp - 1) - .5)
        if best is None or sc > best[0]: best = (sc, wav, d, h)
        if sc >= .95 and .65 * exp <= d <= 1.5 * exp: break
    ta.save(f, best[1], m.sr); print(k, who, round(best[2], 2), 's | entendu:', best[3], '| score', round(best[0], 2), '| essais', s + 1, flush=True)
