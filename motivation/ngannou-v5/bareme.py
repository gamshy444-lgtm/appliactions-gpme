"""Barème sur 100. python bareme.py video.mp4 [ref]  -> seuils fixés avant de voir les résultats.
Une note mesure la vidéo, pas les vues : elle ne prédit pas 10 000 vues."""
import sys,subprocess,re,json,numpy as np,cv2
f=sys.argv[1]; ref=len(sys.argv)>2; v=cv2.VideoCapture(f); n=int(v.get(7)); fps=v.get(5); W=int(v.get(3)); H=int(v.get(4)); st=max(1,round(fps/30)); F=[];NT=[];BD=[];pr=None;D=[]
for i in range(n):
    if not v.grab(): break
    if i%st: continue
    x=v.retrieve()[1]; s=cv2.resize(x,(108,192),interpolation=cv2.INTER_AREA).astype(np.float32); D.append(0 if pr is None else np.abs(s-pr).mean()); pr=s
    if (i//st)%6==0:
        g=cv2.cvtColor(cv2.resize(x,(1080,int(1080*H/W)),interpolation=cv2.INTER_AREA if W>1080 else cv2.INTER_CUBIC),cv2.COLOR_BGR2GRAY).astype(np.float32); h=g.shape[0]
        if g.mean()<4: continue
        # netteté : part du détail fin par rapport au contraste général, sur les blocs les plus nets
        b1=g-cv2.GaussianBlur(g,(0,0),1.5); b2=g-cv2.GaussianBlur(g,(0,0),12); k=60; q=lambda z:cv2.resize(z*z,(1080//k,h//k),interpolation=cv2.INTER_AREA); e1,e2=np.sqrt(q(b1)),np.sqrt(q(b2)); m=e2>np.percentile(e2,60); NT.append((e1[m]/(e2[m]+1)).mean())
        r=np.sqrt((b1*b1).mean(1)); BD.append(min(r[:int(.09*h)].mean(),r[-int(.09*h):].mean()))
D=np.array(D); F30=30; med=np.array([np.median(D[max(0,i-8):i+9]) for i in range(len(D))]); c=[i for i in range(1,len(D)) if D[i]>14 and D[i]>3.2*med[i]+4]; c=[i for a,i in enumerate(c) if a==0 or i-c[a-1]>4]; dur=len(D)/F30; pl=np.diff([0]+c+[len(D)])/F30
R=dict(nettete=float(np.median(NT)),bords=float(np.median(BD)),coupes10s=len(c)/dur*10,plan_max=float(pl.max()),premiere_coupe=float(pl[0]),duree=dur,format=f"{W}x{H}")
if ref: print(f,json.dumps(R)); sys.exit()
json.dump(R,open(f+".json","w")); print(f,json.dumps(R))
