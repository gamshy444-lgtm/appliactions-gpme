"""Free dialogue voice (Piper, offline). Usage: gen_voice.py NN outdir
Reads episode NN from SCRIPTS.md, synthesizes each line (P = Gilles clear, F = Gilles lower + phone filter),
writes voix.wav, lines.json [{who,a,b,txt,words}] and meta.json."""
import sys, re, os, json, subprocess, numpy as np, soundfile as sf, librosa
from scipy.signal import butter, sosfilt
HERE = os.path.dirname(os.path.abspath(__file__)); TTS = os.environ.get('TTS', '/tmp/claude-0/s/591739027846/scratchpad/tts')
MODEL = f'{TTS}/gilles-low/fr-gilles-low.onnx'; SR = 44100
nn, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
txt = open(os.path.join(HERE, 'SCRIPTS.md')).read()
blk = re.search(rf'^## {nn} — (.*?)\n(.*?)(?=^## |\Z)', txt, re.S | re.M); title = blk.group(1)
lines = [(m.group(1), m.group(2).strip()) for m in re.finditer(r'^([FP]) : (.+)$', blk.group(2), re.M)]
def synth(t, who, k):
    f = os.path.join(out, f'l{k:02d}.raw.wav')
    ls = '0.95' if who == 'F' else '0.9'
    import edge_tts, asyncio
    voice = os.environ.get('VOICE', 'fr-FR-HenriNeural'); m = f.replace('.wav', '.mp3')
    kw = dict(rate='+6%', pitch='-6Hz') if who == 'F' else dict(rate='+10%', pitch='+0Hz')
    if who == 'F' and os.environ.get('FPITCH'): kw['pitch'] = os.environ['FPITCH']
    asyncio.run(edge_tts.Communicate(t, voice, proxy=os.environ.get('HTTPS_PROXY'), **kw).save(m))
    y, sr = librosa.load(m, sr=SR); y, _ = librosa.effects.trim(y, top_db=35)
    if who == 'F':
        y = sosfilt(butter(4, [280, 3800], 'bandpass', fs=SR, output='sos'), y); y = np.tanh(y * 2.2) / np.tanh(2.2)
    iv = librosa.effects.split(y, top_db=38, frame_length=1024, hop_length=256); parts = [y[iv[0][0]:iv[0][1]]]
    for (s0, e0), (s1, e1) in zip(iv[:-1], iv[1:]): parts += [np.zeros(min(s1 - e0, int(.2 * SR))), y[s1:e1]]
    y = np.concatenate(parts)
    y = y / (np.abs(y).max() + 1e-9) * .9
    w = os.path.join(out, f'l{k:02d}.wav'); sf.write(w, y, SR)
    s = os.path.join(out, f'l{k:02d}.txt'); open(s, 'w').write(t)
    j = os.path.join(out, f'l{k:02d}.json'); subprocess.run(['python3', os.path.join(HERE, '../../historia/tools/falign.py'), w, s, j], check=True, capture_output=True)
    return y, json.load(open(j))
pos = .2; chunks = [np.zeros(int(.2 * SR))]; L = []
for k, (who, t) in enumerate(lines):
    y, al = synth(t, who, k); d = len(y) / SR
    ws = al if isinstance(al, list) else al.get('words', al)
    words = [{'w': w['w'], 't': round(pos + w['t'], 3)} for w in ws]
    L.append({'who': who, 'a': round(pos, 3), 'b': round(pos + d, 3), 'txt': t, 'words': words})
    chunks += [y, np.zeros(int(.14 * SR))]; pos += d + .14
v = np.concatenate(chunks); sf.write(os.path.join(out, 'voix.wav'), v, SR)
json.dump(L, open(os.path.join(out, 'lines.json'), 'w'), ensure_ascii=False)
json.dump({'dur': round(pos + 2.8, 2), 'title': title}, open(os.path.join(out, 'meta.json'), 'w'), ensure_ascii=False)
print(title, len(L), 'lines', round(pos, 2), 's')
