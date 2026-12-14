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
for k, (who, t) in enumerate(lines):
    f = os.path.join(out, f'l{k:02d}.cbx.wav')
    if os.path.exists(f): continue
    # F = you in 5 years: calmer, weightier. P = you today: livelier, reactive.
    # garde-fou : Chatterbox « hallucine » sur les répliques courtes (bruits après la phrase) ou avale des mots.
    # On vise ~13 caractères/s ; hors de [0.65x, 1.5x] → nouvel essai (graine différente), on garde le plus proche.
    exp = len(t) / 13 + .35; best = None
    for s in range(6):
        torch.manual_seed(7 + 101 * s)
        wav = m.generate(t, language_id='fr', exaggeration=.4 if who == 'F' else .62, cfg_weight=.45 if who == 'F' else .35, temperature=.7)
        d = wav.shape[-1] / m.sr; err = abs(d / exp - 1)
        if best is None or err < best[0]: best = (err, wav, d)
        if .65 * exp <= d <= 1.5 * exp: break
    ta.save(f, best[1], m.sr); print(k, who, round(best[2], 2), 's attendu', round(exp, 2), 'essais', s + 1, flush=True)
