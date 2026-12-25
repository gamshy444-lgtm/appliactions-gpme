"""Outil commun pour les gen.py (ép. 10+) : plans ancrés sur des PHRASES de words.json (avec n° d'occurrence)."""
import json, re, os
def toks_of(raw):
    toks = []
    for w, s, e in raw:
        if w in ("!", "?", "?!", "…") and toks: toks[-1][0] += w; toks[-1][2] = e; continue
        if (w.startswith("'") or w.startswith("-")) and toks and w not in ("-ce",): toks[-1][0] += w; toks[-1][2] = e; continue
        toks.append([w, s, e])
    return toks
N = lambda w: re.sub(r"[^\w']", "", w.lower())
def make(D, S, titre, hook, beds, fix=None, fixp=(), end_pad=0.9):
    raw = json.load(open(os.path.join(D, "words.json"))); T = toks_of(raw)
    def find(ph, k=0):
        ws = [N(x) for x in ph.split()]; hits = [i for i in range(len(T) - len(ws) + 1) if all(N(T[i + j][0]).startswith(ws[j]) for j in range(len(ws)))]
        if not hits: raise SystemExit(f"introuvable : {ph}")
        return hits[k]
    F = dict(fix or {})
    for ph, k, rep in fixp:
        i = find(ph, k)
        for j, r in enumerate(rep):
            w, s, _ = T[i + j]; core = re.sub(r"[,.!?…]+$", "", w); F[f"{core}@{s:.2f}"] = r
    END = T[-1][2] + end_pad; shots = []
    for i, (sid, st, (ph, k), do, cam, ui, ex) in enumerate(S):
        a = 0.0 if i == 0 else round(T[find(ph, k)][1] - 0.04, 2)
        shots.append({"id": sid, "a": a, "set": st, "do": do, "cam": cam, "ui": ui, **ex})
    for i, s in enumerate(shots):
        s["b"] = shots[i + 1]["a"] if i + 1 < len(shots) else round(END, 2)
        assert s["b"] > s["a"], s["id"]
    ep = {"titre": titre, "hook": hook, "fix": F, "beds": beds, "shots": shots}
    json.dump(ep, open(os.path.join(D, "episode.json"), "w"), ensure_ascii=False, indent=1)
    print(len(shots), "plans,", round(END, 1), "s")
Q = lambda **o: {"talk": True, **o}
def close(on, z=3.4, dy=0.5, x=0.18): return {"on": on, "a": [x + 0.15, -0.2, z + 0.8], "b": [x, -0.2, z], "dy": dy}
def mid(on): return {"on": on, "a": [0.6, -0.4, 5.6], "b": [0.4, -0.4, 4.7], "dy": 0.95}
def stamp(at, text, color="#ffd23f", rot=-0.05, size=100, **o): return {"type": "stamp", "at": at, "text": text, "color": color, "y": 250, "rot": rot, "size": size, **o}
