import sys,time,torch,soundfile as sf
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(4)
m=Qwen3TTSModel.from_pretrained('qwen_vd',device_map='cpu',dtype=torch.bfloat16 if len(sys.argv)>1 else torch.float32)
T="Dans ma ville, c'est mes règles ! Tu me voles mon mec ? Moi, je te vole ton mariage. Clock it ! Connasse, moi ? Attends… c'est toi qui étais avec mon mec. Sur mon canapé !"
D={'D1':"Native French speaker from Paris suburbs, woman in her mid twenties. Slightly low, warm, a little raspy voice, real everyday speech like a voice note sent to a friend. Sassy, teasing, amused, gossiping. Uneven natural rhythm, words sometimes rushed, sometimes dragged out, small audible breaths. Not a presenter, not an advertisement, no perfect diction.",
'D2':"Native French woman, 28 years old, Parisian banlieue attitude. Medium pitch, full chest voice with slight vocal fry at sentence ends. Outraged and laughing at the same time, telling drama to her best friends, very expressive, big pitch jumps on punchlines, casual relaxed articulation, close to a phone microphone.",
'D3':"French woman in her late twenties, dry cold sarcastic diva. Low, smooth, confident voice, slow burn, contempt and irony, long teasing vowels, then sudden sharp attack on insults. Spontaneous conversational delivery, realistic breathing."}
for n,d in D.items():
    t=time.time(); torch.manual_seed(7); w,sr=m.generate_voice_design(text=T,language='French',instruct=d); sf.write(f'Q/{n}.wav',w[0],sr); print(n,round(len(w[0])/sr,1),'s en',round(time.time()-t),flush=True)
