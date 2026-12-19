"""Animatic 9:16 : voix réelles placées au timing du plan, sous-titres, décors et personnages stylisés.
Sert à juger rythme / hook / twist AVANT de payer la génération des images 3D.
usage: python3 animatic.py RUN_DIR   (après split.py)  →  RUN_DIR/preview/animatic.mp4
"""
import json, math, subprocess, sys, textwrap
from pathlib import Path
import numpy as np
import soundfile as sf
from PIL import Image, ImageDraw, ImageFilter, ImageFont

run = Path(sys.argv[1]); pv = run / "preview"
st = json.loads((run / "state.json").read_text())
clips = json.loads((pv / "clips.json").read_text())
W, H, FPS, SR = 720, 1280, 25, 44100
FONT = str(Path(__file__).resolve().parents[2] / "motiv/m1/fonts/Montserrat.ttf")


def font(sz, wght=800):
    f = ImageFont.truetype(FONT, sz)
    try: f.set_variation_by_axes([wght])
    except Exception: pass
    return f


# ---------- préparation des répliques : silences rognés + tempo (hauteur conservée) ----------
import librosa
TEMPO = float(__import__("os").environ.get("TEMPO", "1.1"))
GAP, SCENE_GAP, END_CARD = 0.12, 0.4, 1.8
(pv / "tight").mkdir(exist_ok=True)
for c in clips:
    y, _ = librosa.load(c["clip"], sr=SR)
    y, _ = librosa.effects.trim(y, top_db=38)
    iv = librosa.effects.split(y, top_db=38)  # pauses internes (« … », [pause]) raccourcies à 0,3 s max
    parts = []
    for k, (a0, b0) in enumerate(iv):
        parts.append(y[a0:b0])
        if k + 1 < len(iv):
            parts.append(y[b0:b0 + min(iv[k + 1][0] - b0, int(.3 * SR))])
    y = np.concatenate(parts) if parts else y
    raw = pv / "tight" / ("raw_" + Path(c["clip"]).name); sf.write(raw, np.pad(y, (int(.02 * SR), int(.06 * SR))), SR)
    out = pv / "tight" / Path(c["clip"]).name
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", f"atempo={TEMPO}", str(out)], check=True)
    c["clip"] = str(out); c["dur"] = round(sf.info(out).duration, 2)
# ---------- timeline : les répliques s'enchaînent, avec une respiration plus longue aux changements de scène ----------
cur, prev_scene = 0.3, None
for c in clips:
    gap = 0 if prev_scene is None else (SCENE_GAP if c["scene"] != prev_scene else GAP)
    c["start"] = round(cur + gap, 2); c["end"] = c["start"] + c["dur"]; cur = c["end"]; prev_scene = c["scene"]
prod = {s["n"]: s for s in st["production"]["scenes"]}
story = {s["n"]: s for s in st["story"]["scenes"]}
first = {}
for c in clips:
    first.setdefault(c["scene"], c["start"])
scenes = [{"n": n, "a": 0.0 if n == min(prod) else max(0, first.get(n, 0) - 0.3), "title": story.get(n, {}).get("title", ""),
           "action": story.get(n, {}).get("action", "")} for n in sorted(prod)]
for a, b in zip(scenes, scenes[1:]): a["b"] = b["a"]
scenes[-1]["b"] = clips[-1]["end"] + 0.9
TOTAL = scenes[-1]["b"] + END_CARD

track = np.zeros(int((TOTAL + 0.5) * SR), dtype=np.float32)
for c in clips:
    w, sr = sf.read(c["clip"], dtype="float32")
    if w.ndim > 1: w = w.mean(1)
    a = int(c["start"] * SR); track[a:a + len(w)] += w
# petit « tic » d'horloge à 14h12 (début sc. 7) et « clac » d'étiqueteuse en fin de vidéo
def blip(t, f0, d, g):
    n = int(d * SR); x = np.arange(n) / SR
    track[int(t * SR):int(t * SR) + n] += (g * np.sin(2 * np.pi * f0 * x) * np.exp(-x * 40)).astype(np.float32)
s7 = next(s for s in scenes if s["n"] == 7)["a"]
for k in range(3): blip(s7 + .25 + k * .5, 2200, .05, .25)
blip(scenes[-1]["b"] - .3, 900, .12, .4)
track /= max(1e-6, np.abs(track).max()) / .9
sf.write(pv / "voices.wav", track, SR)

# ---------- dessin ----------
COL = {"wall": (22, 30, 64), "wall2": (34, 46, 92), "counter": (196, 140, 62), "yellow": (250, 204, 21),
       "mint": (110, 231, 183), "nino": (234, 179, 8), "colette": (136, 19, 55), "skin": (241, 194, 160)}


def scene_at(t):
    for s in scenes:
        if s["a"] <= t < s["b"]: return s
    return None


def speaking(t):
    for c in clips:
        if c["start"] <= t <= c["end"] + .15: return c
    return None


def clock_text(t):
    s = scene_at(t)
    if s is None: return "14:14"
    return {1: "14:11", 2: "14:03", 3: "14:05", 4: "14:07", 5: "14:09", 6: "14:11", 7: "14:12" if t > s["a"] + .3 else "14:11", 8: "14:13"}[s["n"]]


def stroke_text(d, xy, txt, f, fill=(255, 255, 255), sw=6, anchor="mm"):
    d.text(xy, txt, font=f, fill=fill, anchor=anchor, stroke_width=sw, stroke_fill=(0, 0, 0))


def draw_char(d, x, y, who, talk, t, scale=1.0):
    bob = math.sin(t * 18) * 6 if talk else math.sin(t * 2) * 2
    k = scale * (1.06 if talk else 1.0)
    if talk:
        d.ellipse([x - 120 * k, y - 300 * k + bob, x + 120 * k, y + 40 * k], fill=(255, 255, 255, 40))
    if who == "Nino":
        d.rounded_rectangle([x - 85 * k, y - 140 * k + bob, x + 85 * k, y + 20 * k], 70 * k, fill=(70, 90, 140))
        d.ellipse([x - 62 * k, y - 270 * k + bob, x + 62 * k, y - 146 * k + bob], fill=COL["skin"])
        for i in range(7):  # cheveux en pétard
            a = -2.6 + i * .35
            d.line([x + 40 * k * math.cos(a), y - 240 * k + bob + 40 * k * math.sin(a), x + 80 * k * math.cos(a), y - 240 * k + bob + 80 * k * math.sin(a)], fill=(60, 40, 25), width=int(12 * k))
        d.rounded_rectangle([x - 95 * k, y - 160 * k + bob, x + 95 * k, y - 112 * k + bob], 24 * k, fill=COL["nino"])  # écharpe moutarde
        d.rounded_rectangle([x + 30 * k, y - 125 * k + bob, x + 70 * k, y - 30 * k + bob], 16 * k, fill=COL["nino"])
        eyes = 14 if talk else 10
    else:
        d.rounded_rectangle([x - 80 * k, y - 160 * k + bob, x + 80 * k, y + 20 * k], 50 * k, fill=COL["colette"])  # cardigan bordeaux
        d.ellipse([x - 55 * k, y - 285 * k + bob, x + 55 * k, y - 170 * k + bob], fill=COL["skin"])
        d.ellipse([x - 62 * k, y - 300 * k + bob, x + 62 * k, y - 225 * k + bob], fill=(200, 200, 205))  # chignon gris
        d.ellipse([x - 42 * k, y - 245 * k + bob, x - 8 * k, y - 215 * k + bob], outline=(30, 30, 30), width=int(4 * k))
        d.ellipse([x + 8 * k, y - 245 * k + bob, x + 42 * k, y - 215 * k + bob], outline=(30, 30, 30), width=int(4 * k))
        d.line([x - 42 * k, y - 228 * k + bob, x - 30 * k, y - 120 * k + bob], fill=(210, 180, 90), width=2)  # chaînette
        d.ellipse([x - 12 * k, y - 120 * k + bob, x + 12 * k, y - 96 * k + bob], fill=(212, 175, 55))  # clé en laiton
        d.rectangle([x + 20 * k, y - 140 * k + bob, x + 62 * k, y - 118 * k + bob], fill=(240, 240, 240))  # badge
        eyes = 6
    ey = y - (215 if who == "Nino" else 232) * k + bob
    for sx in (-1, 1):
        d.ellipse([x + sx * 24 * k - 6, ey - eyes / 2, x + sx * 24 * k + 6, ey + eyes / 2], fill=(25, 25, 30))
    m = (abs(math.sin(t * 22)) * 16 + 4) if talk else 3
    d.ellipse([x - 14 * k, y - (178 if who == "Nino" else 192) * k + bob - m / 2, x + 14 * k, y - (178 if who == "Nino" else 192) * k + bob + m / 2], fill=(90, 20, 30))
    d.text((x, y + 48 * k), who.upper(), font=font(int(24 * scale), 800), fill=(255, 255, 255), anchor="mm")


def umbrella(d, x, y, s=1.0, tag=True):
    d.pieslice([x - 70 * s, y - 60 * s, x + 70 * s, y + 60 * s], 180, 360, fill=COL["yellow"])
    d.line([x, y, x, y + 110 * s], fill=(60, 50, 40), width=int(7 * s))
    d.arc([x - 22 * s, y + 92 * s, x + 2 * s, y + 124 * s], 0, 180, fill=(60, 50, 40), width=int(7 * s))
    if tag:
        d.rectangle([x + 8 * s, y + 30 * s, x + 64 * s, y + 66 * s], fill=(235, 222, 190))
        d.text((x + 36 * s, y + 48 * s), "14h12", font=font(int(14 * s), 800), fill=(150, 30, 30), anchor="mm")


def frame(t):
    s = scene_at(t)
    img = Image.new("RGB", (W, H), COL["wall"])
    d = ImageDraw.Draw(img, "RGBA")
    if s is None:  # carte de fin
        d.rectangle([0, 0, W, H], fill=(12, 12, 20))
        stroke_text(d, (W / 2, H * .42), "À ton avis,", font(54), sw=0)
        stroke_text(d, (W / 2, H * .49), "que dira l'étiquette", font(54), (250, 204, 21), sw=0)
        stroke_text(d, (W / 2, H * .56), "de demain ?", font(54), sw=0)
        stroke_text(d, (W / 2, H * .66), "réponds en commentaire", font(30, 600), sw=0)
        return img
    n = s["n"]; p = (t - s["a"]) / max(.1, s["b"] - s["a"])
    # décor
    for y in range(0, H, 8):
        g = y / H
        base = COL["wall2"] if n != 5 else (14, 60, 52)
        d.rectangle([0, y, W, y + 8], fill=tuple(int(base[i] * (1 - g * .5)) for i in range(3)))
    if n == 5:
        for i in range(4):
            d.rectangle([60 + i * 160, 300, 160 + i * 160, 860], outline=COL["mint"], width=5)
        for i, lab in enumerate(["🦷", "🦆", "🏆"]):
            d.ellipse([120 + i * 180, 520, 220 + i * 180, 620], fill=(255, 255, 255, 40))
            d.text((170 + i * 180, 570), ["dentier", "canard", "trophée"][i], font=font(22, 700), fill=COL["mint"], anchor="mm")
    else:
        d.rectangle([0, 860, W, 1000], fill=COL["counter"]); d.rectangle([0, 860, W, 872], fill=(230, 180, 100))
    if n == 8:  # porte ouverte, lumière blanche
        a = int(180 * min(1, p * 1.6))
        d.rectangle([W - 230, 250, W - 40, 860], fill=(255, 255, 255, a))
    # horloge
    ct = clock_text(t); red = ct in ("14:11", "14:12")
    d.ellipse([W / 2 - 95, 200, W / 2 + 95, 290], fill=(15, 15, 25), outline=(255, 90, 90) if red else (200, 200, 220), width=4)
    d.text((W / 2, 245), ct, font=font(44, 800), fill=(255, 110, 110) if red else (240, 240, 250), anchor="mm")
    # personnages
    sp = speaking(t); who = sp["speaker"] if sp else None
    colette_here = not (n == 8 and p > .75)
    if n != 1:
        draw_char(d, 200, 830, "Nino", who == "Nino", t)
        if colette_here: draw_char(d, 520, 830, "Colette", who == "Colette", t)
    # parapluie / étiquette
    if n == 1:
        z = 1 + p * .25
        d.rounded_rectangle([W / 2 - 250 * z, 420, W / 2 + 250 * z, 760], 24, fill=(235, 222, 190))
        d.text((W / 2, 520), "TROUVÉ LE :", font=font(int(40 * z), 800), fill=(60, 40, 30), anchor="mm")
        d.text((W / 2, 610), "DEMAIN", font=font(int(78 * z), 900), fill=(170, 30, 30), anchor="mm")
        d.text((W / 2, 690), "14h12", font=font(int(48 * z), 800), fill=(60, 40, 30), anchor="mm")
    elif n in (2, 3):
        umbrella(d, 600 if n == 2 else 380, 330, .9, tag=n == 3 and p > .4)
    elif n in (4, 6, 7) or (n == 8 and True):
        umbrella(d, 260 if n in (4, 6) else 360, 640 if n != 4 else 600, .8)
    if n == 7 or n == 8:
        d.ellipse([300, 905, 330, 935], fill=(212, 175, 55))  # clé posée
        if n == 8 or p > .5:
            d.rectangle([336, 902, 476, 938], fill=(235, 222, 190)); d.text((406, 920), "14h13 · Colette", font=font(15, 800), fill=(150, 30, 30), anchor="mm")
    # bandeau scène + action
    d.rectangle([0, 0, W, 150], fill=(0, 0, 0, 150))
    d.text((24, 26), "ANIMATIC · aperçu (images 3D à venir)", font=font(20, 600), fill=(250, 204, 21))
    d.text((24, 58), f"Sc. {n} · {s['title']}"[:46], font=font(30, 800), fill=(255, 255, 255))
    act = textwrap.shorten(s["action"], 120, placeholder="…")
    for i, ln in enumerate(textwrap.wrap(act, 58)[:2]):
        d.text((24, 98 + i * 24), ln, font=font(18, 500), fill=(210, 210, 225))
    # sous-titres (zone sûre TikTok)
    if sp:
        lines = textwrap.wrap(sp["subtitle"], 22)
        if len(lines) > 3:
            lines = textwrap.wrap(sp["subtitle"], 27)
        f = font(46 if len(lines) <= 3 else 38, 900); lh = 56 if len(lines) <= 3 else 46
        y0 = 1090 - (len(lines) - 1) * lh / 2
        colw = COL["nino"] if who == "Nino" else (255, 140, 170)
        d.text((W / 2, y0 - 52), who, font=font(26, 800), fill=colw, anchor="mm", stroke_width=4, stroke_fill=(0, 0, 0))
        for i, ln in enumerate(lines):
            stroke_text(d, (W / 2, y0 + i * lh), ln, f)
    return img


cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
       "-i", str(pv / "voices.wav"), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
       "-c:a", "aac", "-b:a", "160k", "-af", "loudnorm=I=-14:TP=-1.5", "-shortest", str(pv / "animatic.mp4")]
pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
for i in range(int(TOTAL * FPS)):
    pr.stdin.write(frame(i / FPS).tobytes())
pr.stdin.close(); pr.wait()
(pv / "timeline.json").write_text(json.dumps({"total": TOTAL, "scenes": scenes, "clips": clips}, ensure_ascii=False, indent=2))
print(f"✓ {pv / 'animatic.mp4'}  {TOTAL:.1f} s")
