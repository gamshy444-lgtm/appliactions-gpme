import torch, soundfile as sf, numpy as np, sys, time
from omnivoice import OmniVoice
torch.set_num_threads(4)
m = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map="cpu", dtype=torch.float32)
L = ["Wesh ! Dans ma ville, les meufs, elles sont TOUTES fans de moi ! [laughter] Elles ont que du vice ! Parce que moi, je suis la queen !",
 "Shaïna, elle a acheté MA doudoune ! Alors qu'elle a même pas de tal ! En quatre fois ! Gra, gra !",
 "Maëva, elle a copié ma coiffure… alors qu'elle a même pas les cheveux ! Un brocoli ! Flop !",
 "Lina, elle me suit sur trois comptes ! Dont Cookie fan officiel ! Avec le wifi du grec ! Périodt !",
 "Normal ! Moi je suis une bête ! Les poubelles, c'est mon défilé ! Gra, gra, gra !",
 "… Le compte Cookie fan officiel… c'est moi qui l'ai créé.",
 "[laughter] Croc !"]
inst = sys.argv[1] if len(sys.argv) > 1 else "female, teenager, high pitch"
seed = int(sys.argv[2]) if len(sys.argv) > 2 else 0
out = []
for i, t in enumerate(L):
    torch.manual_seed(seed + i); t0 = time.time()
    st = "female, teenager, high pitch, whisper" if i == 5 else inst
    a = m.generate(text=t, instruct=st, speed=1.12)[0]
    sf.write(f"l{i}.wav", a, 24000); out += [a, np.zeros(int(24000 * (0.5 if i == 4 else 0.18)), np.float32)]
    print(i, round(len(a) / 24000, 2), "s en", round(time.time() - t0, 1), "s", flush=True)
sf.write("cookie_omnivoice.wav", np.concatenate(out), 24000)
