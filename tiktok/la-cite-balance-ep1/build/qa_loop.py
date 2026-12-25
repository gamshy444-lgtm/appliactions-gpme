"""Boucle qualité : rendre -> mesurer -> noter. Usage : python3 qa_loop.py N   (N = numéro d'itération)
Écrit qa/iterN.jpg (planche : 2 images par plan) et qa/iterN.md (problèmes + score sur 100).
Les règles viennent des formats qui marchent en short : relance visuelle au moins toutes les 3 s,
pas de trou de voix > 0,6 s, son à -14 LUFS, image ni trop sombre ni brûlée, sous-titres présents."""
import json, os, re, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__)); QA = os.path.join(HERE, "qa"); os.makedirs(QA, exist_ok=True)
it = sys.argv[1] if len(sys.argv) > 1 else "0"
subprocess.run([sys.executable, os.path.join(HERE, "timeline.py")], check=True, capture_output=True)
TL = json.load(open(os.path.join(HERE, "timeline.json")))
shots, issues, score = TL["shots"], [], 100.0

def pen(p, msg): global score; score -= p; issues.append(f"- (-{p:g}) {msg}")

# 1) rythme : relance visuelle (cut ou punch-in) au moins toutes les 3 s
CUT_EVERY = 2.5   # scene.html fait un punch-in alterné toutes les 2,5 s dans un plan
for s in shots:
    d = s["vend"] - s["start"]
    if d > 3.2 and not s.get("city"):
        n_relances = int(d // CUT_EVERY) + len(s.get("baddies", []))
        if d / (n_relances + 1) > 3.0: pen(2, f"{s['id']} : {d:.1f} s sans relance visuelle suffisante")
# 2) trous de voix
words = [w for s in shots for w in s["words"]]
for a, b in zip(words, words[1:]):
    gap = b["s"] - a["e"]
    if gap > 0.6 and not (TL["card"]["start"] - 0.3 <= a["e"] <= TL["card"]["end"] + 0.3):
        pen(1, f"trou de voix de {gap:.2f} s après « {a['w']} » ({a['e']:.1f} s)")
# 3) durée totale
if TL["total"] > 90: pen(min(10, (TL["total"] - 90) / 3), f"vidéo longue : {TL['total']:.0f} s (idéal ≤ 90 s pour la rétention)")
# 4) son
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", os.path.join(HERE, "mix.wav"), "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1]); TP = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
if abs(I + 14) > 1: pen(3, f"volume {I:.1f} LUFS (cible -14)")
if TP > -1.0: pen(3, f"crête {TP:.1f} dBFS (risque de saturation)")
# 5) image : 2 vues par plan
times = []
for s in shots:
    times += [round(s["start"] + 0.35, 2), round((s["start"] + s["vend"]) / 2, 2)]
subprocess.run(["node", os.path.join(HERE, "render.js"), "stills", *map(str, times)], cwd=HERE, check=True, capture_output=True)
tiles, font = [], ImageFont.truetype(os.path.join(HERE, "fonts", "Anton.ttf"), 34)
for s, k in zip([s for s in shots for _ in (0, 1)], times):
    im = Image.open(os.path.join(HERE, "stills", f"t{k}.jpg")).convert("RGB")
    lum = np.asarray(im.convert("L"), np.float32)[300:1700].mean()
    if lum < 28: pen(1.5, f"{s['id']} à {k} s : image trop sombre ({lum:.0f}/255)")
    if lum > 215: pen(1.5, f"{s['id']} à {k} s : image brûlée ({lum:.0f}/255)")
    t = im.resize((216, 384)); d = ImageDraw.Draw(t); d.rectangle([0, 0, 216, 44], fill=(0, 0, 0)); d.text((6, 2), f"{s['id']} {k}", font=font, fill=(255, 255, 0)); tiles.append(t)
cols = 12; rows = (len(tiles) + cols - 1) // cols
sheet = Image.new("RGB", (cols * 216, rows * 384), (20, 20, 20))
for i, t in enumerate(tiles): sheet.paste(t, ((i % cols) * 216, (i // cols) * 384))
sheet.save(os.path.join(QA, f"iter{it}.jpg"), quality=85)
score = max(0, round(score, 1))
rep = f"# Itération {it} — score {score}/100\n\nDurée {TL['total']} s · {len(shots)} plans · son {I:.1f} LUFS / crête {TP:.1f} dBFS\n\n" + ("\n".join(issues) or "- aucun problème mesuré") + "\n"
open(os.path.join(QA, f"iter{it}.md"), "w").write(rep); print(rep)
