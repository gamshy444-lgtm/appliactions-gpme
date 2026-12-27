"""Analyse d'un clip de voix : durée, débit, hauteur (F0), énergie, timbre, pauses.
Usage : python3 analyse.py clips/*.mp3  → écrit profil.json + affiche un résumé."""
import sys, json, subprocess, numpy as np
from faster_whisper import WhisperModel
SR = 16000
def load(f):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
    return np.frombuffer(b, np.float32)
def f0_track(a, fr=0.04):
    n = int(SR * fr); out = []
    for i in range(0, len(a) - n, n // 2):
        x = a[i:i + n] * np.hanning(n)
        if np.sqrt(np.mean(x ** 2)) < 0.01: continue
        c = np.fft.irfft(np.abs(np.fft.rfft(x, 2 * n)) ** 2)[:n]
        lo, hi = SR // 500, SR // 120; k = lo + np.argmax(c[lo:hi])
        if c[k] / (c[0] + 1e-9) > 0.35: out.append(SR / k)
    return np.array(out)
wm = WhisperModel("small", device="cpu", compute_type="int8")
import os
prof = json.load(open("profil.json")) if os.path.exists("profil.json") else {}
for f in sys.argv[1:]:
    a = load(f); dur = len(a) / SR
    segs, _ = wm.transcribe(a, language="fr", word_timestamps=True)
    words = [w for s in segs for w in s.words]
    speak = sum(w.end - w.start for w in words)
    gaps = [words[i + 1].start - words[i].end for i in range(len(words) - 1)]
    f0 = f0_track(a)
    S = np.abs(np.fft.rfft(a[: SR * 30])); fq = np.fft.rfftfreq(min(len(a), SR * 30), 1 / SR)
    cent = float(np.sum(fq * S) / np.sum(S))
    rms = np.sqrt(np.convolve(a ** 2, np.ones(SR // 10) / (SR // 10), "same"))
    p = dict(duree_s=round(dur, 2), mots=len(words), mots_par_s=round(len(words) / max(speak, 1e-6), 2),
             f0_mediane_hz=round(float(np.median(f0)), 1), f0_p10_p90=[round(float(np.percentile(f0, q)), 1) for q in (10, 90)],
             expressivite_f0_demi_tons=round(float(12 * np.log2(np.percentile(f0, 90) / np.percentile(f0, 10))), 1),
             centroide_hz=int(round(cent)), dynamique_db=round(float(20 * np.log10(np.percentile(rms[rms > 1e-4], 95) / np.percentile(rms[rms > 1e-4], 20))), 1),
             pauses_moy_s=round(float(np.mean([g for g in gaps if g > 0.05] or [0])), 2), pauses_longues=int(sum(g > 0.4 for g in gaps)),
             texte=" ".join(w.word.strip() for w in words))
    prof[f] = p
    print(f, {k: v for k, v in p.items() if k != "texte"})
json.dump(prof, open("profil.json", "w"), ensure_ascii=False, indent=1)
