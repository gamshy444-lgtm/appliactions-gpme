"""python son3.py espoir|guerrier|sans  -> fin_<nom>.wav"""
import sys,json,subprocess,numpy as np,soundfile as sf,plan,trs
from scipy import signal as sg
K=sys.argv[1]; shots,texts,voice,m=plan.build(1); SR=44100; N=int((m["T"]+.02)*SR); t=np.arange(N)/SR
bp=lambda x,l,h,z=True:(sg.sosfiltfilt if z else sg.sosfilt)(sg.butter(2,[l,h],"bp",fs=SR,output="sos"),x,axis=0)
mu=np.zeros((N+SR*8,2))
def onset(a,c,w=.25):
    """temps exact de la frappe la plus nette autour de c"""
    i0=int((c-w)*SR); x=a[i0:int((c+w)*SR)].mean(1); h=220; e=np.sqrt((x[:len(x)//h*h].reshape(-1,h)**2).mean(1)); d=e[6:]-e[:-6]; return c-w+(int(np.argmax(d))+3)*h/SR
def put(a,src,at,d,g=1.,fi=.03,fo=.03):
    i=int(at*SR); j=int(src*SR); n=int(d*SR)
    if i<0: j-=i; n+=i; i=0
    x=a[j:j+n].copy(); n=len(x); q=min(n,int(fi*SR)); x[:q]*=np.sin(np.linspace(0,np.pi/2,q))[:,None]; q=min(n,int(fo*SR)); x[-q:]*=np.cos(np.linspace(0,np.pi/2,q))[:,None]; mu[i:i+n]+=x*g
bB,bk,rt,ch=m["bend"],m["black"],m["ret"],m["champ"]; end=m["T"]-ch+.05
rr=lambda x:np.sqrt((x**2).mean())
if K!="sans": a,_=sf.read(f"../mz/{dict(espoir='hope',guerrier='legion')[K]}.wav")
if K=="espoir":
    B=4.364; o1=onset(a,32.66); o2=onset(a,207.22,.5); cl=onset(a,290.09); mid=bB+B; lv=lambda s,d:rr(a[int(s*SR):int((s+d)*SR)]); g1=.11/lv(o1-4,8); g2=.13/lv(o2,10); g3=.10/lv(45.7,4); g4=.25/lv(cl,3)
    put(a,o1-bB,0,mid+.25,g1,.02,.5); put(a,o2-.03,mid-.03,bk-mid+.33,g2,.03,.30)
    put(a,onset(a,45.71)-.02,rt+.62,ch-rt-.3,g3*.55,.02,.5); put(a,cl-2.4,ch-2.4,2.4,g4*.7,2.2,.01); put(a,cl,ch,end,g4,.004,.05); print("frappes",round(o1,2),round(o2,2),round(cl,2))
if K=="guerrier":
    o1=onset(a,21.34); cl=onset(a,159.66); g1=.12/rr(a[int(17*SR):int(35*SR)]); g4=.25/rr(a[int(cl*SR):int((cl+3)*SR)])
    put(a,o1-bB,0,bk+.33,g1,.02,.30); put(a,cl-2.2,ch-2.2,2.2,g4*.6,2.0,.01); put(a,cl,ch,end,g4,.004,.05); lo=sg.sosfilt(sg.butter(2,300,"lp",fs=SR,output="sos"),a[int(1*SR):int(6*SR)],axis=0); put(lo,0,rt,ch-rt,g1*.9,.8,1.); print("frappes",round(o1,2),round(cl,2))
mu=mu[:N]
src,_=sf.read("../n/v44.wav",always_2d=True); src=src.mean(1); vo=np.zeros(N); act=np.zeros(N)
for a_,e,o in voice:
    x=src[int(a_*SR):int(e*SR)].copy(); q=int(.012*SR); x[:q]*=np.linspace(0,1,q); q=int(.04*SR); x[-q:]*=np.linspace(1,0,q); i=int(o*SR); n=min(len(x),N-i); vo[i:i+n]+=x[:n]; act[i:i+n]=1
vo=sg.sosfilt(sg.butter(2,85,"hp",fs=SR,output="sos"),vo); e=np.sqrt(sg.sosfiltfilt(sg.butter(1,12,fs=SR,output="sos"),vo**2).clip(1e-9)); th=.05; vo*=np.where(e>th,(th/e)**.55,1.)
vo=vo+.4*sg.sosfilt(sg.butter(2,[2500,6000],"bp",fs=SR,output="sos"),vo)+.3*sg.sosfilt(sg.butter(1,7000,"hp",fs=SR,output="sos"),vo)
rm=lambda x,k:np.sqrt((x[k]**2).mean()); av=act>0; vo*=.142/rm(vo,av&(np.abs(vo)>.004))
G=sg.sosfiltfilt(sg.butter(1,3,fs=SR,output="sos"),np.maximum.reduce([np.roll(act,k) for k in range(-int(.24*SR),int(.24*SR)+1,int(.04*SR))])).clip(0,1); G[t>=ch-.05]=0
J=json.load(open("../sfx/package/manifest.json"))["sounds"]; fx=np.zeros((N+SR*6,2))
def s(k,at,g,pan=0.):
    a,sr=sf.read(f"../sfx/package/audio/{J[k]['c']}/{k}.wav",always_2d=True); a=np.repeat(a,2,1) if a.shape[1]==1 else a; a=sg.resample_poly(a,SR,sr) if sr!=SR else a; a=a/(np.abs(a).max()+1e-9)*g*np.array([1-max(0,pan),1+min(0,pan)]); i=int((at-J[k]["s"])*SR)
    if i<0: a=a[-i:]; i=0
    L=min(len(a),len(fx)-i); fx[i:i+L]+=a[:L]
s("impact-deep-firm",.02,.22)
for tt,k,d in trs.cuts(shots,m):
    if k=="whip": s("whoosh-medium-soft",tt,.13,.45*d)
    if k=="zoom": s("whoosh-medium-soft",tt,.09)
    if k=="cut": s("riser-1s-soft",tt,.16); s("boom-hit-strong",tt,.34)
    if k=="slam": s("riser-2s-soft",tt,.20); s("cinematic-drum-massive",tt,.34); s("boom-hit-strong",tt,.26)
for a0,a1,pos,its in texts:
    for tb,w,ro in its:
        if ro=="B": s("impact-deep-soft",tb,.085)
        if w=="stylo" and tb<bk: s("writing-pencil-write",tb-.1,.20)
fx=fx[:N]
du=G[:,None]; lev=10**(-1.5/20) if K!="sans" else 0; mu=mu*(1-.42*du)*(lev or 1); mu-=.42*du*bp(mu,250,3800); fx=fx*(1-.45*du); fx-=.4*du*bp(fx,250,3800)
mu=sg.sosfilt(sg.butter(2,58,"hp",fs=SR,output="sos"),mu,axis=0); fx=sg.sosfilt(sg.butter(2,45,"hp",fs=SR,output="sos"),fx,axis=0); air=sg.sosfilt(sg.butter(2,6500,"hp",fs=SR,output="sos"),mu+fx,axis=0); mix=np.tanh((mu+vo[:,None]+fx+(3.6 if K=="espoir" else 1.9)*air)*1.1)/1.1; fo=int(.5*SR); mix[-fo:]*=(np.linspace(1,0,fo)**1.2)[:,None]
sf.write(f"mix_{K}.wav",mix,SR,subtype="FLOAT"); q=av&(t<bk); db=lambda x:round(float(20*np.log10(x+1e-9)),1); print(K,"voix",db(rm(vo,q)),"fond",db(rm((mu+fx).mean(1),q)),"final",db(rm((mu+fx).mean(1),t>=ch)))
# volume : gain fixe + limiteur (pas de pompage)
I=float(__import__("re").findall(r"I:\s+(-?[\d.]+)",subprocess.run(f"ffmpeg -hide_banner -i mix_{K}.wav -af ebur128 -f null -",shell=True,capture_output=True,text=True).stderr[-600:])[-1]); subprocess.run(f"ffmpeg -loglevel error -y -i mix_{K}.wav -af 'volume={-14-I}dB,alimiter=limit=0.84:level=false:attack=3:release=60,aresample=44100' -c:a pcm_s16le fin_{K}.wav",shell=True,check=True)
