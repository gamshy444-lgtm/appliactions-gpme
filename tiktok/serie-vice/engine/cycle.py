# Journal des cycles (grille master prompt /100) :
# python3 engine/cycle.py ep03 <n°cycle 1-10> "défauts trouvés" "corrections faites" model vet anim dyncam graph story tech audio
# barème : modélisation /15, vêtements /15, animations /15, dynamisme+caméra /15, graphisme /10, storytelling /15, technique /10, audio /5
import json, sys, os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "cycles100.json")
TYPES = {1: "inspection générale", 2: "personnages", 3: "vêtements", 4: "animations", 5: "caméra", 6: "dynamisme", 7: "qualité graphique", 8: "storytelling", 9: "contrôle technique", 10: "inspection finale"}
K = [("model", 15), ("vet", 15), ("anim", 15), ("dyncam", 15), ("graph", 10), ("story", 15), ("tech", 10), ("audio", 5)]
D = json.load(open(F)) if os.path.exists(F) else {}
if len(sys.argv) > 3:
    ep, n, found, fix, *sc = sys.argv[1:]; n = int(n); v = list(map(float, sc))
    for (k, m), x in zip(K, v): assert 0 <= x <= m, (k, x, m)
    D.setdefault(ep, []).append({"cycle": n, "type": TYPES[n], "trouve": found, "corrige": fix, **{k: x for (k, _), x in zip(K, v)}, "total": sum(v)})
    json.dump(D, open(F, "w"), ensure_ascii=False, indent=1); print(ep, f"cycle {n} ({TYPES[n]})", sum(v), "/100")
else:
    for ep, L in D.items(): print(ep, " → ".join(f"C{c['cycle']}:{c['total']:.0f}" for c in L))
