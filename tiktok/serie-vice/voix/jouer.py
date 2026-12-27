"""jouer.py lignes.json dossier [graine] [n° de lignes…] — fait jouer un dialogue par les voix du casting (voix ORIGINALES créées par description avec OmniVoice, aucune vraie personne clonée)."""
import sys, os, json, torch, numpy as np, soundfile as sf
from omnivoice import OmniVoice
torch.set_num_threads(4); H = os.path.dirname(os.path.abspath(__file__))
REF = json.load(open(os.path.join(H, 'casting/casting.json'))); L = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
seed = int(sys.argv[3]) if len(sys.argv) > 3 else 3; only = [int(x) for x in sys.argv[4:]]
m = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='cpu', dtype=torch.float32)
for i, l in enumerate(L):
    if only and i not in only: continue
    r = REF[l['qui']]; torch.manual_seed(seed + i)
    w = m.generate(text=l['dit'], language='fr', ref_audio=os.path.join(H, 'casting', r['wav']), ref_text=r['texte'], seed=seed + i, num_step=24, speed=l.get('vitesse', 1.0))[0]
    w = np.asarray(w.cpu() if hasattr(w, 'cpu') else w, dtype=np.float32).squeeze(); f = f"{out}/l{i:02d}_s{seed}.wav"; sf.write(f, w, 24000); print(f, l['qui'], round(len(w) / 24000, 2), flush=True)
