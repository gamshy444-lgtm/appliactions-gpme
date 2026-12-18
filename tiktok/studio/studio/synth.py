"""Synthèse OmniVoice du script joué (lancé avec le Python où OmniVoice est installé).

Pour chaque personnage : voix conçue par mots-clés (casting), la meilleure prise devient la référence,
puis toutes ses répliques sont clonées dessus (voix constante). Chaque réplique est réécoutée par Whisper
et régénérée si un mot est mal prononcé. Sortie : voice/lNN.wav, voice/voice_track.wav (+ .mp3), voice/timing.json.
"""
import difflib, json, re, subprocess, sys, unicodedata
from pathlib import Path
import librosa, numpy as np, soundfile as sf, torch
from faster_whisper import WhisperModel
from omnivoice import OmniVoice

run = Path(sys.argv[1]); out = run / "voice"; out.mkdir(exist_ok=True)
vs = json.loads((run / "voice_script.json").read_text())
SR = 24000
m = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map="cpu", dtype=torch.float32)
asr = WhisperModel("small", device="cpu", compute_type="int8")
TAG = re.compile(r"\[[a-z-]+\]")


def norm(s):
    s = unicodedata.normalize("NFD", TAG.sub(" ", s).lower())
    return "".join(c for c in s if c.isalnum() or c == " ").split()


def heard(w):
    return " ".join(x.text for x in asr.transcribe(librosa.resample(w, orig_sr=SR, target_sr=16000), language="fr", beam_size=5)[0]).strip()


def gen(text, seed, **kw):
    w = m.generate(text=text, language="fr", seed=seed, num_step=32, **kw)[0]
    return np.asarray(w.cpu() if hasattr(w, "cpu") else w, dtype=np.float32).squeeze()


cast = {c["name"]: c for c in vs["characters"]}
ref = {}
report = []
for k, ln in enumerate(vs["lines"]):
    who = ln["speaker"]; c = cast.get(who, {"gender": "female", "age": "young adult", "pitch": "moderate pitch", "style": "none"})
    instruct = ", ".join(x for x in (c["gender"], c["age"], c["pitch"], c["style"] if c["style"] != "none" else "") if x)
    best = None
    for s in range(6):
        kw = dict(ref_audio=ref[who][0], ref_text=ref[who][1]) if who in ref else dict(instruct=instruct)
        w = gen(ln["spoken"], 17 + 101 * s, **kw)
        h = heard(w); sc = difflib.SequenceMatcher(None, norm(ln["subtitle"]), norm(h)).ratio()
        if best is None or sc > best[0]: best = (sc, w, h)
        if sc >= .9: break
    f = out / f"l{k:02d}.wav"; sf.write(f, best[1], SR)
    if who not in ref: ref[who] = (str(f), TAG.sub("", ln["spoken"]).strip())   # cette prise = LA voix du perso
    report.append({"i": k, "speaker": who, "t": ln["t"], "dur": round(len(best[1]) / SR, 2), "score": round(best[0], 2),
                   "heard": best[2], "spoken": ln["spoken"], "subtitle": ln["subtitle"]})
    print(f"{k:02d} {who:10s} {report[-1]['dur']:5.2f}s score {best[0]:.2f} | {best[2]}", flush=True)

# Piste voix sur la timeline du plan de production (décale si une réplique déborde sur la suivante).
cur = 0.0
for r in report:
    r["start"] = max(r["t"], cur + 0.12); cur = r["start"] + r["dur"]
track = np.zeros(int((cur + 1.0) * SR), dtype=np.float32)
for r in report:
    w, _ = sf.read(out / f"l{r['i']:02d}.wav", dtype="float32"); a = int(r["start"] * SR); track[a:a + len(w)] += w
track /= max(1e-6, np.abs(track).max()) / 0.89
sf.write(out / "voice_track.wav", track, SR)
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(out / "voice_track.wav"), "-af", "loudnorm=I=-16:TP=-1.5",
                "-b:a", "160k", str(out / "voice_track.mp3")], check=True)
(out / "timing.json").write_text(json.dumps(report, ensure_ascii=False, indent=2))
print(f"✓ piste voix {cur:.1f} s → {out / 'voice_track.mp3'} | Whisper moyen {np.mean([r['score'] for r in report]):.2f}")
