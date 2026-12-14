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
    wav = m.generate(t, language_id='fr', exaggeration=.4 if who == 'F' else .62, cfg_weight=.45 if who == 'F' else .35, temperature=.75)
    ta.save(f, wav, m.sr); print(k, who, flush=True)
