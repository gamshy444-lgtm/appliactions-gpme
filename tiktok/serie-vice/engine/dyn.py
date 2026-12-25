# Mesure de dynamisme d'un épisode : événements visuels / 10 s et plus long passage sans changement.
import json, sys, os
def wt(s, pre):
    import re
    if isinstance(pre, (int, float)): return s["start"] + pre
    for w in s["words"]:
        if re.sub(r"[^\w']", "", w["w"].lower()).startswith(str(pre).lower()): return w["s"]
    return None
def measure(ep, recut=1.25):
    T = json.load(open(os.path.join(ep, "timeline.json"))); ev = []
    for s in T["shots"]:
        ev.append(s["start"])
        if not s.get("city") and not s.get("nocut") and recut:
            k = 1
            while s["start"] + k * recut < s["vend"]: ev.append(s["start"] + k * recut); k += 1
        for it in s.get("ui", []):
            t = wt(s, it["at"])
            if t is not None and it["type"] not in ("hit",): ev.append(t)
    ev = sorted(set(round(e, 2) for e in ev)); tot = T["total"]
    gaps = [b - a for a, b in zip(ev, ev[1:] + [tot])]
    return round(len(ev) / tot * 10, 1), round(max(gaps), 2), len(T["shots"])
if __name__ == "__main__":
    for ep in sys.argv[1:]: print(ep, measure(ep), "ancien (recadrage 1,6 s)", measure(ep, 1.6))
