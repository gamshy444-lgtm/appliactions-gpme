"""Assemble engine/scene.html = en-tête + briques de la vidéo postée (ep. 1) + persos/décors/moteur de la série."""
import os
H = os.path.dirname(os.path.abspath(__file__))
old = open(os.path.join(H, "../../la-cite-balance-ep1/build/scene.html")).read().split("\n")
R = lambda a, b: "\n".join(old[a - 1:b])
mc = R(257, 319).replace("  if (kind === 'ines') return makeInes(opts);\n", "")
pz = R(321, 342).replace("P.face.material.map = P.tex[", "P.face.material.emissiveMap = P.face.material.map = P.tex[").replace("((t + ph) % 3.7) < 0.13", "t > 0.4 && ((t + ph) % 3.7) < 0.13")   # jamais les yeux fermés sur l'image d'ouverture
parts = [open(os.path.join(H, "src/head.html")).read(), R(34, 41), R(44, 72), R(134, 145), mc, pz, R(345, 350), R(353, 395), R(397, 424), R(442, 455), R(459, 492),
         open(os.path.join(H, "src/persos.js")).read(), open(os.path.join(H, "src/tenues.js")).read(), open(os.path.join(H, "src/decors.js")).read(), open(os.path.join(H, "src/core.js")).read(), "</script></body></html>"]
open(os.path.join(H, "scene.html"), "w").write("\n".join(parts))
print("scene.html", sum(p.count("\n") for p in parts), "lignes")
