"""monter.py epXX dossier_prises — meilleure prise par ligne (Whisper), silences coupés, volume égalisé, bip, → epXX/voix.mp3 + words.json (texte exact)."""
import sys, os, json, glob, re, difflib, unicodedata, subprocess, numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel
E, D = sys.argv[1], sys.argv[2]; SR = 24000; V = float(sys.argv[3]) if len(sys.argv) > 3 else 1.1; L = json.load(open(f'{E}/lignes.json'))
N = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
asr = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); out, words, t = [], [], 0.0
for i, l in enumerate(L):
    T = l['dit'].split(); T = [w for w in T if N(w)] if False else T; toks = []
    for w in T:
        if not N(w) and toks: toks[-1] += w      # ponctuation isolée collée au mot d'avant
        else: toks.append(w)
    best = None
    for f in sorted(glob.glob(f'{D}/l{i:02d}_s*.wav')):
        y, _ = librosa.load(f, sr=SR, mono=True); y, _ = librosa.effects.trim(y, top_db=36, frame_length=1024, hop_length=256)
        W = [(w.word, w.start, w.end) for s in asr.transcribe(librosa.resample(y, orig_sr=SR, target_sr=16000), language='fr', word_timestamps=True)[0] for w in s.words]
        a, b = N(l['dit']), N(''.join(w[0] for w in W)); sc = difflib.SequenceMatcher(None, a, b).ratio()
        if best is None or sc > best[0]: best = (sc, y, W, f)
    sc, y, W, f = best; dur = len(y) / SR
    # alignement lettre à lettre : texte exact ↔ mots entendus
    ha = ''.join(N(w[0]) for w in W); ht = [w[1] + (w[2] - w[1]) * k / max(1, len(N(w[0]))) for w in W for k in range(len(N(w[0])))]
    ta = ''.join(N(w) for w in toks); tt = [None] * (len(ta) + 1); tt[0] = 0.0; tt[-1] = dur
    for m in difflib.SequenceMatcher(None, ta, ha, autojunk=False).get_matching_blocks():
        for k in range(m.size): tt[m.a + k] = ht[m.b + k]
    ix = [k for k, v in enumerate(tt) if v is not None]; tt = np.maximum.accumulate(np.interp(range(len(tt)), ix, [tt[k] for k in ix])); p = 0
    lw = []
    for w in toks: n = len(N(w)); lw.append([w, float(tt[p]), float(min(dur, max(tt[p] + 0.12, tt[p + n] - 0.01)))]); p += n
    if l.get('bip'):
        k = next(k for k, w in enumerate(lw) if N(w[0]).startswith(N(l['bip']))); a, b = int((lw[k][1] + 0.10) * SR), int((lw[k][2] - 0.02) * SR); b = max(b, len(y) - int(0.05 * SR)) if k == len(lw) - 1 else b
        y = y.copy(); y[a:b] = 0.10 * np.sin(2 * np.pi * 1000 * np.arange(b - a) / SR); lw[k][0] = l['bip_texte']
    g = np.sqrt(np.mean(y[np.abs(y) > 0.02] ** 2)); y = y * (0.13 / g) * 10 ** (l.get('db', 0) / 20); y = np.tanh(y * 1.1) / 1.1; n = int(0.006 * SR); y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
    words += [[w, round(t + a, 3), round(t + b, 3)] for w, a, b in lw]; gap = l.get('pause', 0.16); out += [y, np.zeros(int(gap * SR))]
    print(f"{i:2d} {l['qui']:7s} {t:6.2f}s {sc:.2f} {os.path.basename(f)} | {''.join(w[0] for w in W)}"); t += len(y) / SR + int(gap * SR) / SR
sf.write(os.path.join(D, 'montage.wav'), np.concatenate(out), SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(D, 'montage.wav'), '-af', f'atempo={V}', '-ar', '44100', '-b:a', '192k', f'{E}/voix.mp3'], check=True)
words = [[w, round(a / V, 3), round(b / V, 3)] for w, a, b in words]; json.dump(words, open(f'{E}/words.json', 'w'), ensure_ascii=False); print('durée', round(t / V, 1))
