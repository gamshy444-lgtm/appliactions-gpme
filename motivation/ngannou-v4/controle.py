"""Contrôle d'une version : python controle.py video.mp4  -> liste ce qui ne va pas"""
import sys,subprocess,re,numpy as np,cv2,soundfile as sf
f=sys.argv[1]; bad=[]; ok=[]
def c(n,x,a,b,u=""): (ok if a<=x<=b else bad).append(f"{n} : {x:.2f}{u} (visé {a} à {b})")
o=subprocess.run(f"ffmpeg -hide_banner -i {f} -af ebur128=peak=true -vn -f null -",shell=True,capture_output=True,text=True).stderr[-900:]
c("volume",float(re.findall(r"I:\s+(-?[\d.]+)",o)[-1]),-15.5,-13.5," LUFS"); c("crête",float(re.findall(r"Peak:\s+(-?[\d.]+)",o)[-1]),-9,-.8," dB")
subprocess.run(f"ffmpeg -loglevel error -y -i {f} -ar 44100 -ac 1 {f}.wav",shell=True); a,sr=sf.read(f+".wav"); P=np.abs(np.fft.rfft(a))**2; q=np.fft.rfftfreq(len(a),1/sr); T=P.sum(); B=lambda l,h:100*P[(q>=l)&(q<h)].sum()/T
c("grondement 20-60 Hz",B(20,60),0,3," %"); c("grave 60-150",B(60,150),1,26," %"); c("aigu 6-16 kHz",B(6000,16000),.3,2.5," %")
v=cv2.VideoCapture(f); n=int(v.get(7)); fps=v.get(5); L=[];S=[];pr=None;D=[]
for i in range(n):
    r,x=v.read()
    if not r: break
    g=cv2.resize(cv2.cvtColor(x[488:1432,68:1012],cv2.COLOR_BGR2GRAY),(96,96)).astype(np.float32); L.append(g.mean()); D.append(0 if pr is None else np.abs(g-pr).mean()); pr=g
L=np.array(L);D=np.array(D); c("durée",n/fps,20,35," s"); c("images figées",100*(D[1:]<.05).mean(),0,8," %")
fl=0
for k in range(0,len(L)-30):  # alternance clair/sombre par seconde
    w=L[k:k+30]; d=np.diff(w); s=[z for z in d if abs(z)>26]; fl=max(fl,sum(1 for a_,b_ in zip(s,s[1:]) if a_*b_<0))
c("flashs par seconde",fl,0,5); c("luminosité 1re image",L[0],25,200)
print(f); print("  OK  "+"\n  OK  ".join(ok)); print("  A CORRIGER  "+"\n  A CORRIGER  ".join(bad) if bad else "  rien à corriger dans les mesures")
