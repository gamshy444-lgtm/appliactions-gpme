# Graphes qualité : score /100 par cycle et par épisode + dynamisme vs ép. 1 posté.
# python3 engine/graphs.py -> GRAPHES.png
import json, subprocess, sys
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

R = __file__.rsplit('/engine/', 1)[0]
C = json.load(open(f'{R}/cycles100.json'))
DYN = {'ep01 posté': 11.4, 'ep01': 13.2, 'ep02': 13.2, 'ep03': 12.5, 'ep04': 14.9, 'ep05': 15.2, 'ep06': 16.2, 'ep07': 14.6, 'ep08': 13.8}
for ep in list(DYN):
    if ep.startswith('ep0') and ' ' not in ep:
        try:
            out = subprocess.run([sys.executable, f'{R}/engine/dyn.py', ep], capture_output=True, text=True, cwd=R).stdout
            DYN[ep] = float(out.split('(')[1].split(',')[0])
        except Exception:
            pass

fig, ax = plt.subplots(1, 2, figsize=(13, 5.2), facecolor='#ffffff')
cols = ['#2a78d6', '#d64e9a', '#1f9e74', '#e08a1e', '#7a5ad6', '#c23b3b']
for i, (ep, cy) in enumerate(sorted(C.items())):
    ys = [c['total'] for c in cy]
    ax[0].plot(range(1, len(ys) + 1), ys, marker='o', lw=2, color=cols[i % len(cols)], label=f'{ep} ({ys[-1]:.0f})')
ax[0].axhline(95, color='#1f9e74', ls='--', lw=1.2); ax[0].text(1, 95.6, 'objectif 95', color='#1f9e74', fontsize=9)
ax[0].axhline(72, color='#999', ls=':', lw=1.2); ax[0].text(1, 72.6, 'ép. 1 posté ≈ 72 (≈ 800 vues)', color='#777', fontsize=9)
ax[0].set_title('Score /100 après chaque cycle (ordre réalisé)'); ax[0].set_xlabel('cycle n°'); ax[0].set_ylabel('/100')
ax[0].set_ylim(60, 100); ax[0].legend(fontsize=8, frameon=False); ax[0].grid(alpha=0.25)
ks = list(DYN); vs = [DYN[k] for k in ks]
ax[1].bar(ks, vs, color=['#999'] + ['#d64e9a' if v >= 13 else '#e08a1e' for v in vs[1:]])
ax[1].axhline(13, color='#1f9e74', ls='--', lw=1.2); ax[1].text(-0.4, 13.2, 'seuil post ≥ 13 év./10 s', color='#1f9e74', fontsize=9)
for x, v in enumerate(vs): ax[1].text(x, v + 0.15, f'{v:.1f}', ha='center', fontsize=9)
ax[1].set_title('Dynamisme : événements visuels / 10 s'); ax[1].set_ylim(0, 19); ax[1].grid(axis='y', alpha=0.25)
plt.setp(ax[1].get_xticklabels(), rotation=30)
fig.tight_layout(); fig.savefig(f'{R}/GRAPHES.png', dpi=130)
print('ok', f'{R}/GRAPHES.png')
