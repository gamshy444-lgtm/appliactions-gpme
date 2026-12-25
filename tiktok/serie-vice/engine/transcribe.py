"""python3 transcribe.py ../ep01  -> ep01/words.json (mots + temps) avec Whisper."""
import sys, json, subprocess, numpy as np, os
from faster_whisper import WhisperModel
d = sys.argv[1]; SR = 16000
a = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(d, "voix.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
wm = WhisperModel(os.environ.get("WM", "small"), device="cpu", compute_type="int8")
segs, _ = wm.transcribe(a, language="fr", word_timestamps=True, initial_prompt="Dans ma ville, je suis la reine. Clock it ! Period ! Que du vice ! Magoooo ! Abonnez-vous !")
ws = [[w.word.strip(), round(w.start, 3), round(w.end, 3)] for s in segs for w in s.words]
json.dump(ws, open(os.path.join(d, "words.json"), "w"), ensure_ascii=False)
print(len(ws), "mots", ws[-1][2], "s")
