"""Découpe les prises ElevenLabs (une par personnage) en répliques, par alignement Whisper mot à mot.
usage: split.py RUN_DIR nino.mp3 colette.mp3 ...   (fichiers dans l'ordre des personnages du voice_script)"""
import difflib, json, re, sys, unicodedata
from pathlib import Path
import librosa, numpy as np, soundfile as sf
from faster_whisper import WhisperModel

run = Path(sys.argv[1]); files = sys.argv[2:]
vs = json.loads((run / "voice_script.json").read_text())
out = run / "preview"; (out / "clips").mkdir(parents=True, exist_ok=True)
asr = WhisperModel("small", device="cpu", compute_type="int8")
SR = 44100


def nw(s):
    s = unicodedata.normalize("NFD", re.sub(r"\[[^\]]*\]", " ", s).lower())
    return "".join(c if c.isalnum() else " " for c in s if unicodedata.category(c) != "Mn").split()


res = []
for c, f in zip(vs["characters"], files):
    lines = [(i, l) for i, l in enumerate(vs["lines"]) if l["speaker"] == c["name"]]
    y, _ = librosa.load(f, sr=SR); y16 = librosa.resample(y, orig_sr=SR, target_sr=16000)
    words = [w for s in asr.transcribe(y16, language="fr", beam_size=5, word_timestamps=True)[0] for w in s.words]
    heard = [(nw(w.word) or [""])[0] for w in words]
    exp, owner = [], []
    for k, (i, l) in enumerate(lines):
        ws = nw(l["subtitle"]); exp += ws; owner += [k] * len(ws)
    last = {}
    for a_, b_, n in difflib.SequenceMatcher(None, exp, heard, autojunk=False).get_matching_blocks():
        for j in range(n):
            last[owner[a_ + j]] = b_ + j
    # Coupe juste APRÈS le dernier mot reconnu de chaque réplique : les bruits non verbaux
    # (« ha ! », « oh ! ») qui suivent partent avec la réplique suivante, où ils ont été joués.
    ends = []
    for k in range(len(lines)):
        ends.append(last.get(k, ends[-1] + 1 if ends else 0))
    firsts = {}
    for a_, b_, n in difflib.SequenceMatcher(None, exp, heard, autojunk=False).get_matching_blocks():
        for j in range(n):
            firsts.setdefault(owner[a_ + j], b_ + j)
    # Entre la fin reconnue d'une réplique et le début reconnu de la suivante, on coupe au plus long silence :
    # ElevenLabs marque une pause entre deux lignes, pas à l'intérieur d'une ligne.
    for k in range(len(lines) - 1):
        lo, hi = ends[k], firsts.get(k + 1, ends[k] + 1) - 1
        if hi > lo:
            ends[k] = max(range(lo, hi + 1), key=lambda j: words[j + 1].start - words[j].end)
    bounds, t0 = [], 0.0
    for k in range(len(lines)):
        e = ends[k]
        t1 = len(y) / SR if k + 1 == len(lines) or e + 1 >= len(words) else (words[e].end + words[e + 1].start) / 2
        bounds.append((t0, t1)); t0 = t1
    for (i, l), (t0, t1) in zip(lines, bounds):
        seg = y[int(t0 * SR):int(t1 * SR)]
        idx = np.where(np.abs(seg) > 0.01)[0]  # rogne les silences
        if len(idx): seg = seg[max(0, idx[0] - int(.03 * SR)):idx[-1] + int(.08 * SR)]
        p = out / "clips" / f"l{i:02d}.wav"; sf.write(p, seg, SR)
        txt = " ".join(heard[a] for a in range(len(words)) if t0 <= words[a].start < t1)
        res.append({"i": i, "speaker": l["speaker"], "plan_t": l["t"], "dur": round(len(seg) / SR, 2),
                    "subtitle": l["subtitle"], "scene": l["scene"], "heard": txt, "clip": str(p)})
        print(f"{i:02d} {l['speaker']:8s} {len(seg)/SR:5.2f}s | {txt}")
res.sort(key=lambda r: r["i"])
(out / "clips.json").write_text(json.dumps(res, ensure_ascii=False, indent=2))
