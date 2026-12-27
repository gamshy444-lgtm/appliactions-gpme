"""Photo de profil + bannières (Facebook, YouTube) à partir des rendus 3D d'Inès (render.js studio)."""
import os, random
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "..", "build", "fonts")
ANTON = os.path.join(FONTS, "Anton.ttf")
MONT = os.path.join(FONTS, "Montserrat.ttf")
PINK, HOT, PLUM = (255, 95, 176), (255, 47, 146), (59, 6, 36)


def mont(size, weight="ExtraBold"):
    f = ImageFont.truetype(MONT, size)
    try: f.set_variation_by_name(weight)
    except Exception: pass
    return f


def sparkles(img, n, seed, area=None, maxr=14):
    r = random.Random(seed); d = ImageDraw.Draw(img, "RGBA"); W, H = img.size
    x0, y0, x1, y1 = area or (0, 0, W, H)
    for _ in range(n):
        x, y, s = r.uniform(x0, x1), r.uniform(y0, y1), r.uniform(3, maxr); a = int(r.uniform(120, 255))
        d.polygon([(x, y - s), (x + s * 0.22, y - s * 0.22), (x + s, y), (x + s * 0.22, y + s * 0.22), (x, y + s), (x - s * 0.22, y + s * 0.22), (x - s, y), (x - s * 0.22, y - s * 0.22)], fill=(255, 220, 240, a))


def glow_text(img, xy, txt, font, fill, glow=HOT, stroke=(15, 0, 10), sw=None, anchor="la", blur=18):
    sw = sw if sw is not None else max(2, font.size // 12)
    lay = Image.new("RGBA", img.size, (0, 0, 0, 0)); d = ImageDraw.Draw(lay)
    d.text(xy, txt, font=font, fill=glow + (255,), stroke_width=sw * 2, stroke_fill=glow + (255,), anchor=anchor)
    img.alpha_composite(lay.filter(ImageFilter.GaussianBlur(blur)))
    d = ImageDraw.Draw(img)
    d.text((xy[0], xy[1] + font.size // 18), txt, font=font, fill=(0, 0, 0, 200), stroke_width=sw, stroke_fill=(0, 0, 0, 200), anchor=anchor)
    d.text(xy, txt, font=font, fill=fill, stroke_width=sw, stroke_fill=stroke, anchor=anchor)


def skyline(W, H, base_y, seed, scale=1.0):
    """Silhouette d'immeubles de cité avec fenêtres allumées (roses et dorées)."""
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(lay); r = random.Random(seed)
    x = -20
    while x < W:
        bw, bh = r.randint(int(110 * scale), int(230 * scale)), r.randint(int(120 * scale), int(330 * scale))
        d.rectangle([x, base_y - bh, x + bw, H], fill=(34, 8, 40, 255))
        for wy in range(int(base_y - bh + 18 * scale), H - 10, int(30 * scale)):
            for wx in range(int(x + 14 * scale), x + bw - int(20 * scale), int(28 * scale)):
                if r.random() < 0.38:
                    c = r.choice([(255, 120, 200), (255, 200, 120), (255, 160, 220)])
                    d.rectangle([wx, wy, wx + int(12 * scale), wy + int(16 * scale)], fill=c + (int(r.uniform(150, 255)),))
        x += bw + r.randint(0, int(16 * scale))
    return lay


def background(W, H, glow_xy, glow_r, bg):
    img = Image.new("RGBA", (W, H), bg + (255,))
    g = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(g)
    gx, gy = glow_xy
    d.ellipse([gx - glow_r, gy - glow_r, gx + glow_r, gy + glow_r], fill=(200, 30, 130, 150))
    img.alpha_composite(g.filter(ImageFilter.GaussianBlur(glow_r // 2)))
    return img


def character(src, crop, height):
    """Détoure Inès rendue sur fond vert (render.js studio banner)."""
    import numpy as np
    im = Image.open(src).convert("RGB").crop(crop)
    a = np.asarray(im).astype(np.float32); key = a[5, 5].copy()
    dist = np.sqrt(((a - key) ** 2).sum(-1))
    alpha = np.clip((dist - 40) / 60, 0, 1)
    g = a[..., 1]; a[..., 1] = np.minimum(g, np.maximum(a[..., 0], a[..., 2]) * 1.05)   # supprime le reflet vert
    out = Image.fromarray(np.dstack([a, alpha * 255]).astype(np.uint8), "RGBA")
    out = out.resize((int(out.width * height / out.height), height), Image.LANCZOS)
    m = out.getchannel("A").filter(ImageFilter.GaussianBlur(1.2)); out.putalpha(m)
    return out


def banner(W, H, safe, out, src, bg):
    sx0, sy0, sx1, sy1 = safe; sh = sy1 - sy0
    ch = character(src, (180, 360, 900, 1560), int(sh * 1.12))
    cx = sx1 - ch.width + int(ch.width * 0.06)
    img = background(W, H, (cx + ch.width // 2, sy0 + sh // 2), int(sh * 0.75), bg)
    img.alpha_composite(skyline(W, H, int(sy1 + sh * 0.12), 5, scale=sh / 480))
    fade = Image.linear_gradient("L").resize((W, H)).point(lambda v: int(v * 0.55))   # assombrit vers le bas
    img = Image.composite(Image.new("RGBA", (W, H), bg + (255,)), img, fade.point(lambda v: 0 if v < 60 else v - 60))
    sparkles(img, int(W * H / 30000), 9, maxr=sh / 40)
    img.alpha_composite(ch, (cx, sy1 - ch.height + int(sh * 0.06)))
    tx = sx0 + int((sx1 - sx0) * 0.04); tw = cx - tx
    big = ImageFont.truetype(ANTON, int(sh * 0.30))
    while big.getlength("DANS MA VILLE…") > tw * 0.98: big = ImageFont.truetype(ANTON, big.size - 2)
    y = sy0 + int(sh * 0.12)
    glow_text(img, (tx, y), "DANS MA VILLE…", big, (255, 255, 255), blur=int(sh / 26))
    sub = ImageFont.truetype(ANTON, int(big.size * 0.52))
    glow_text(img, (tx, y + int(big.size * 1.2)), "LA POUCAVE DE LA CITÉ", sub, PINK, glow=(140, 20, 90), blur=int(sh / 40))
    sm = mont(int(sh * 0.07))
    d = ImageDraw.Draw(img); ty = y + int(big.size * 1.2) + int(sub.size * 1.35)
    pill = f"  NOUVEL ÉPISODE CHAQUE SEMAINE  "
    bw = sm.getlength(pill); d.rounded_rectangle([tx, ty, tx + bw, ty + sm.size * 1.7], radius=sm.size, fill=HOT + (255,))
    d.text((tx + bw / 2, ty + sm.size * 0.85), pill.strip(), font=sm, fill=(255, 255, 255), anchor="mm")
    img.convert("RGB").save(out, quality=95)


def pdp(src, out):
    im = Image.open(src).convert("RGBA"); W, H = im.size
    for side in ((40, 60, W * 0.3, H * 0.75), (W * 0.7, 60, W - 40, H * 0.75)): sparkles(im, 9, int(side[0]), area=side, maxr=16)
    v = Image.new("L", (W, H), 0); ImageDraw.Draw(v).ellipse([-W * 0.15, -H * 0.15, W * 1.15, H * 1.15], fill=255)
    v = v.filter(ImageFilter.GaussianBlur(W * 0.12))
    im = Image.composite(im, Image.new("RGBA", (W, H), (30, 4, 32, 255)), v)
    im.convert("RGB").save(out, quality=95)
    # aperçu en rond, comme sur TikTok
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).ellipse([0, 0, W, H], fill=255)
    prev = Image.new("RGBA", (W + 80, H + 80), (255, 255, 255, 255)); c = im.copy(); c.putalpha(m)
    prev.alpha_composite(c, (40, 40)); prev.convert("RGB").save(out.replace(".png", "_apercu_rond.png"))


if __name__ == "__main__":
    src = os.path.join(HERE, "banner_3d.png")
    bg = (16, 3, 22)
    pdp(os.path.join(HERE, "pdp_3d.png"), os.path.join(HERE, "photo_de_profil.png"))
    banner(1640, 624, (60, 40, 1600, 584), os.path.join(HERE, "banniere_facebook.jpg"), src, bg)
    banner(2560, 1440, (507, 508, 2053, 931), os.path.join(HERE, "banniere_youtube.jpg"), src, bg)
    print("ok", bg)
