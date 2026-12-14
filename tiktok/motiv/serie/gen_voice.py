"""Free dialogue voice (Microsoft neural voices via edge-tts, ElevenLabs-style prosody + mastering). Usage: gen_voice.py NN outdir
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
def tts(s, voice, rate, pitch, vol, f):
    import edge_tts, asyncio
    asyncio.run(edge_tts.Communicate(s, voice, rate=f'{rate:+d}%', pitch=f'{pitch:+d}Hz', volume=f'{vol:+d}%', proxy=os.environ.get('HTTPS_PROXY')).save(f))
    y, _ = librosa.load(f, sr=SR); y, _ = librosa.effects.trim(y, top_db=35); return y
PAUSE = {'.': .24, '?': .2, '!': .16, '…': .4, ',': .1}
def master(y, who, f):
    sf.write(f, y, SR); g = f.replace('.wav', '.m.wav')
    chain = ('highpass=f=75,equalizer=f=170:t=q:w=1:g=2.5,equalizer=f=3500:t=q:w=1.4:g=2,deesser=i=0.4,'
             'acompressor=threshold=-20dB:ratio=3:attack=4:release=90:makeup=2,aecho=0.85:0.4:14|27:0.07|0.04') if who == 'P' else \
            'highpass=f=300,lowpass=f=3600,equalizer=f=1400:t=q:w=1:g=4,acompressor=threshold=-24dB:ratio=5:attack=2:release=60:makeup=4,acrusher=bits=11:mix=0.25'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f, '-af', chain, '-ar', str(SR), g], check=True); y, _ = librosa.load(g, sr=SR); return y
def synth_cbx(t, who, k):
    """Chatterbox take made beforehand by cbx_lines.py (whole line, natural prosody). F = same person 5 years older: a semitone lower + phone."""
    eng = os.environ.get('ENGINE'); y, _ = librosa.load(os.path.join(out, f'l{k:02d}.{eng}.wav'), sr=SR); y, _ = librosa.effects.trim(y, top_db=35)
    if who == 'F' and eng == 'cbx': y = librosa.effects.pitch_shift(y, sr=SR, n_steps=-1)  # omni : F a déjà sa propre voix
    return master(y, who, os.path.join(out, f'l{k:02d}.raw.wav'))
def synth(t, who, k):
    """ElevenLabs-style: each sentence gets its own intonation (question up, shock fast, hesitation slow), natural pauses, studio mastering."""
    voice = os.environ.get('VOICE_' + who, 'fr-FR-RemyMultilingualNeural')
    base_r, base_p = (4, -10) if who == 'F' else (9, 0)
    if who == 'F' and os.environ.get('FPITCH'): base_p = int(os.environ['FPITCH'])
    if os.environ.get('ENGINE') in ('cbx', 'omni'): y = synth_cbx(t, who, k); segs = []
    else: segs = [s.strip() for s in re.findall(r'[^.?!…]+[.?!…]*', t) if re.search(r'\w', s)]
    rng = np.random.default_rng(k); parts = []
    for j, s in enumerate(segs):
        r, p_, v = base_r + int(rng.integers(-3, 4)), base_p, 0
        if s.endswith('?!') or s.endswith('!'): r, p_, v = r + 12, p_ + 14, 10
        elif s.endswith('?'): r, p_ = r + 3, p_ + 8
        elif '…' in s: r, p_ = r - 9, p_ - 4
        if k == 0 and j == 0: r, v = r + 8, 10  # hook: urgent
        y = tts(s, voice, r, p_, v, os.path.join(out, f'l{k:02d}_{j}.mp3'))
        parts += [y, np.zeros(int(PAUSE.get(s[-1], .2) * SR))]
    if segs: y = np.concatenate(parts[:-1]); y = master(y, who, os.path.join(out, f'l{k:02d}.raw.wav'))
    y, _ = librosa.effects.trim(y, top_db=40)
    y = y / (np.abs(y).max() + 1e-9) * .9
    w = os.path.join(out, f'l{k:02d}.wav'); sf.write(w, y, SR)
    s = os.path.join(out, f'l{k:02d}.txt'); open(s, 'w').write(t)
    j = os.path.join(out, f'l{k:02d}.json'); subprocess.run(['python3', os.path.join(HERE, '../../historia/tools/falign.py'), w, s, j], check=True, capture_output=True)
    return y, json.load(open(j))
def respell(t, ws, d):
    """Sous-titres = le texte ÉCRIT (ponctuation, mots d'une lettre comme « à »), calé sur les temps de l'aligneur.
    Les mots que l'aligneur a perdus prennent un temps interpolé entre leurs voisins."""
    import difflib, unicodedata
    toks = []
    for x in t.split():
        if toks and not re.search(r'\w', x): toks[-1] += ' ' + x  # « ?! », « … » collés au mot d'avant
        else: toks.append(x)
    n = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s.lower()) if c.isalnum())
    tm = [None] * len(toks)
    sm = difflib.SequenceMatcher(None, [n(x) for x in toks], [n(w['w']) for w in ws], autojunk=False)
    for a0, b0, sz in sm.get_matching_blocks():
        for j in range(sz): tm[a0 + j] = ws[b0 + j]['t']
    known = [(i, v) for i, v in enumerate(tm) if v is not None] or [(0, 0.0)]
    for i in range(len(toks)):
        if tm[i] is None:
            prv = max([k for k in known if k[0] < i], default=(-1, 0.0), key=lambda k: k[0])
            nxt = min([k for k in known if k[0] > i], default=(len(toks), d * .95), key=lambda k: k[0])
            tm[i] = prv[1] + (nxt[1] - prv[1]) * (i - prv[0]) / (nxt[0] - prv[0])
    return [{'w': x, 't': v} for x, v in zip(toks, tm)]
pos = .2; chunks = [np.zeros(int(.2 * SR))]; L = []
for k, (who, t) in enumerate(lines):
    y, al = synth(t, who, k); d = len(y) / SR
    ws = al if isinstance(al, list) else al.get('words', al)
    words = [{'w': w['w'], 't': round(pos + w['t'], 3)} for w in respell(t, ws, d)]
    L.append({'who': who, 'a': round(pos, 3), 'b': round(pos + d, 3), 'txt': t, 'words': words})
    chunks += [y, np.zeros(int(.14 * SR))]; pos += d + .14
v = np.concatenate(chunks); sf.write(os.path.join(out, 'voix.wav'), v, SR)
json.dump(L, open(os.path.join(out, 'lines.json'), 'w'), ensure_ascii=False)
json.dump({'dur': round(pos + 2.8, 2), 'title': title}, open(os.path.join(out, 'meta.json'), 'w'), ensure_ascii=False)
print(title, len(L), 'lines', round(pos, 2), 's')
