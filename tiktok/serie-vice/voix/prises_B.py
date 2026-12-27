"""Cookie, voix B : gimmicks anglais à part (accent anglais), puis plusieurs prises par réplique. Reprend là où il s'est arrêté."""
import os, sys, torch, numpy as np, soundfile as sf
from omnivoice import OmniVoice
torch.set_num_threads(4); H = os.path.dirname(os.path.abspath(__file__)); O = sys.argv[1]
m = OmniVoice.from_pretrained('k2-fsa/OmniVoice', device_map='cpu', dtype=torch.float32)
REF = dict(ref_audio=f'{H}/casting/cookie_B_vive.wav', ref_text="Connasse, moi ? Attends, c'est toi qui étais avec mon mec. Sur mon canapé !")
G = {'clock': ["Clock it!", "[K L AA1 K] [IH1 T]!", "Girl, clock it!"], 'period': ["Period!", "[P IH1 R IY0 AH0 D]!", "And that's it. Period!"]}
L = {'00': "Dans ma ville, c'est mes règles ! Tu me voles mon mec ? Je te vole ton mariage !", '01': "Partie deux ! La daronne de Shaïna, elle est par terre. Et Shaïna ? Elle fonce sur moi !",
     '03': "Connasse, moi ? Attends… C'est toi qui étais avec mon mec ! Sur mon canapé !", '05': "Et là, Ryan prend le micro. Moi, je me dis : c'est bon, il va s'excuser, ce bâtard.",
     '07': "Devant sa femme ! Devant le gâteau !", '08': "Ryan ? T'es qu'une merde ! Moi, je reprends pas les restes. Suivant !",
     '10': "Toute la salle regarde Ryan. Mais moi, je regarde son témoin… Il est devenu tout blanc !", '11': "Alors, je suis en tort ou pas ? Et le bébé, il est de qui ? Dites-moi en commentaire !"}
def go(name, t, lang, s, **k):
    f = f'{O}/{name}.wav'
    if os.path.exists(f): return
    torch.manual_seed(s); w = m.generate(text=t, language=lang, seed=s, num_step=24, **REF, **k)[0]
    sf.write(f, np.asarray(w.cpu() if hasattr(w, 'cpu') else w, dtype=np.float32).squeeze(), 24000); print(name, flush=True)
for g, T in G.items():
    for i, t in enumerate(T): go(f'{g}_{i}_a', t, 'en', 3 + i); 
for s, k in ((21, {}), (34, dict(class_temperature=0.5)), (55, dict(guidance_scale=3.0))):
    for i, t in L.items(): go(f'l{i}_s{s}', t, 'fr', s + int(i), **k)
print('FINI')
