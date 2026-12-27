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
rv_=np.random.default_rng(5); nI=int(2.2*SR); IR=rv_.normal(size=(nI,2))*np.exp(-np.arange(nI)/SR/.42)[:,None]; IR=sg.sosfilt(sg.butter(2,[350,4200],"bp",fs=SR,output="sos"),IR,axis=0); IR[:int(.018*SR)]=0; IR/=np.sqrt((IR**2).sum(0))
def tail(a,b,g):
    z=np.zeros((N,2)); i,j=int(a*SR),int(b*SR); x=vo[i:j].copy(); q=int(.03*SR); x[:q]*=np.linspace(0,1,q); w=np.stack([sg.fftconvolve(x,IR[:,c]) for c in(0,1)],1); L=min(len(w),N-i); z[i:i+L]+=w[:L]*g; return z
rm=lambda x,k:np.sqrt((x[k]**2).mean()); av=act>0; vo*=.142/rm(vo,av&(np.abs(vo)>.004))
rev=tail(bk-.62,bk-.10,.42)+tail(m['end']-.95,m['end']-.30,.26); G=sg.sosfiltfilt(sg.butter(1,3,fs=SR,output="sos"),np.maximum.reduce([np.roll(act,k) for k in range(-int(.24*SR),int(.24*SR)+1,int(.04*SR))])).clip(0,1); G[t>=ch-.05]=0
J=json.load(open("../sfx/package/manifest.json"))["sounds"]; fx=np.zeros((N+SR*6,2))
def s(k,at,g,pan=0.):
    a,sr=sf.read(f"../sfx/package/audio/{J[k]['c']}/{k}.wav",always_2d=True); a=np.repeat(a,2,1) if a.shape[1]==1 else a; a=sg.resample_poly(a,SR,sr) if sr!=SR else a; a=a/(np.abs(a).max()+1e-9)*g*np.array([1-max(0,pan),1+min(0,pan)]); i=int((at-J[k]["s"])*SR)
    if i<0: a=a[-i:]; i=0
    L=min(len(a),len(fx)-i); fx[i:i+L]+=a[:L]
rg=np.random.default_rng(3)
def au(x,at,g,fi=.12,fo=.25,pan=0.):
    """pose un son brut (mono ou stéréo), niveau efficace g"""
    x=np.repeat(x[:,None],2,1) if x.ndim==1 else x.copy(); x=x/(np.sqrt((x**2).mean())+1e-9)*g; q=int(fi*SR); x[:q]*=np.linspace(0,1,q)[:,None]; q=int(fo*SR); x[-q:]*=np.linspace(1,0,q)[:,None]; x=x*np.array([1-max(0,pan),1+min(0,pan)]); i=int(at*SR)
    if i<0: x=x[-i:]; i=0
    L=min(len(x),len(fx)-i); fx[i:i+L]+=x[:L]
def clip(n,t0,d):
    raw=subprocess.run(f"ffmpeg -loglevel error -ss {t0} -t {d} -i ../yv/mp/{plan.VS[n]['h']}.mp4 -vn -ac 2 -ar {SR} -f f32le -".split(),capture_output=True).stdout; return bp(np.frombuffer(raw,np.float32).reshape(-1,2).astype(float),140,9000)
nz=lambda d,l,h:bp(rg.normal(size=(int(d*SR),2)),l,h)
def rain(d):
    x=nz(d,1200,7000)*.5
    for _ in range(int(d*38)):
        i=rg.integers(0,len(x)-900); f=rg.uniform(1400,4200); n=np.arange(800); x[i:i+800]+=(np.sin(2*np.pi*f*n/SR)*np.exp(-n/rg.uniform(60,190)))[:,None]*rg.uniform(.3,1.6)*np.array([rg.uniform(.3,1),rg.uniform(.3,1)])
    return x
def fire(d):
    x=nz(d,90,500)*.8
    for _ in range(int(d*30)):
        i=rg.integers(0,len(x)-700); n=int(rg.uniform(60,600)); x[i:i+n]+=rg.normal(size=(n,1))*np.exp(-np.arange(n)/(n/5))[:,None]*rg.uniform(.5,4)
    return sg.sosfilt(sg.butter(1,7500,"lp",fs=SR,output="sos"),x,axis=0)
def heart(at,g):
    for dt,k in((0,1.),(.27,.72)):
        n=np.arange(int(.30*SR))/SR; x=np.sin(2*np.pi*(62*n+34*.035*(1-np.exp(-n/.035))))*np.exp(-n/.075)*np.minimum(1,n/.004); x=np.tanh(2.6*x)*g*k; i=int((at+dt)*SR); L=min(len(x),len(fx)-i); fx[i:i+L]+=x[:L,None]
OF={}   # début de chaque plan, par clé
for a0,a1,k,d in shots:
    if k!="face" and k!="black": OF[d[1] if k=="vid" else d[0].split("/")[-1][:6]]=(a0,a1)
def at(k): return next(v for q,v in OF.items() if q.startswith(k))
# 1. transitions : jamais deux fois le même souffle, et il traverse les oreilles
WH=("whoosh-medium-soft","whoosh-fast-soft","swipe-medium-soft","whoosh-slow-soft","swish-soft"); ZM=("move-zoom-in","whoosh-fast-soft","reverse-whoosh-short-soft"); nw=nz_=0
s("impact-deep-firm",.02,.24); s("boom-hit-medium",.02,.16)
for tt,k,d in trs.cuts(shots,m):
    if k=="whip": s(WH[nw%5],tt,.15,.6*d); s("impact-light-soft",tt+.03,.05,-.4*d); nw+=1
    if k=="zoom": s(ZM[nz_%3],tt,.12); nz_+=1
    if k=="cut": s("riser-2s-soft",tt,.20); s("reverse-whoosh-medium-strong",tt,.16); s("boom-hit-strong",tt,.40); s("bass-sub-drop-medium",tt+.02,.16)
    if k=="open": s("reverse-whoosh-short-soft",tt,.08)
    if k=="slam": s("riser-2s-strong",tt,.20); s("reverse-whoosh-long-strong",tt,.14); s("cinematic-drum-massive",tt,.42); s("cinematic-slam-big",tt,.22); s("boom-hit-strong",tt,.30); s("shimmer-long-soft",tt+.05,.07)
# 2. bruits de l'image
a,b=at("afrique21"); [s("foley-wood-touch",a+.1+.27*k,.12,(-.35,.35)[k%2]) for k in range(4)]; au(clip("mer14",2,b-a+.3),a-.1,.006)
a,b=at("sport21"); s("writing-chalk-write",a+.02,.10,.4)
a,b=at("2e610c"); s("writing-pencil-write",a+.05,.30,-.2)
a,b=at("51b249"); au(sg.sosfilt(sg.butter(2,900,"lp",fs=SR,output="sos"),clip("mer14",4,b-a+.4),axis=0),a-.15,.018); s("props-drip",a+.45,.12,.5)
a,b=at("ecole9"); s("writing-wipe",a+.08,.13,-.4); s("writing-wipe",a+.68,.11,.4)
a,b=at("22aca7"); au(clip("mer14",6,b-a+.5),a-.15,.022)
a,b=at("marche30"); [s("foley-paper-touch",a+.12+.42*k,.12,(-.3,.3)[k%2]) for k in range(2)]
a,b=at("train2"); s("bass-rumble-medium",a+.05,.10); [s("mechanical-latch-heavy",a+.2+.5*k,.05,.3) for k in range(2)]
a,b=at("a55f15"); s("foley-glass-touch",a+.10,.14,.4); s("foley-glass-slide",a+.30,.10,-.3)
a,b=at("0e6e58"); s("foley-fabric-touch",a+.05,.12)
a,b=at("sport25"); s("mechanical-latch-heavy",a+.12,.12,-.3); s("cinematic-metal-big",a+.42,.10,.3)
a,b=at("e60393"); au(rain(b-a+.5),a-.12,.020,.2,.4); s("props-drip",a+.55,.10,-.5)
a,b=at("feu28"); au(fire(b-a+.1),a-.05,.030,.1,.03)
a,b=at("mer8"); au(clip("mer8",53,b-a+.9),a-.1,.030,.15,.7)
a,b=at("oc5"); s("celebration-applause-big",a+.02,.20); s("bass-rumble-medium",a,.12)
a,b=at("douala"); s("mechanical-shutter-heavy",a+.02,.22,-.3); s("mechanical-shutter-light",a+.20,.13,.4); s("mechanical-shutter-light",a+.33,.10,-.1); s("celebration-applause-big",a+.05,.12)
# 3. mots forts : frappe qui grossit avec l'histoire
nb=0
for a0,a1,pos,its in texts:
    for tb,w,ro in its:
        if ro=="B": s(("impact-deep-soft","impact-medium-soft","impact-deep-soft","impact-heavy-soft")[nb%4],tb,.075+.006*nb); nb+=1
# 4. battement : le coeur sur « accepté », puis seul dans le noir ; tambours calés sur la musique
hb=at("e60393")[0]
for x,g in((hb+.10,.10),(hb+1.10,.13),(hb+2.05,.16),(hb+2.95,.19),(bk+.42,.17)): heart(x,g)
if K!="sans":
    b_=4.364/4 if K=="espoir" else 2.82/4*1.0
    for k in range(4,40):
        x=bB+k*b_
        if x>hb-.1: break
        s("cinematic-drum-big",x,.05+.007*k,(-.2,.2)[k%2])
    for k in range(1,4): s("cinematic-drum-big",ch+k*b_,.16)
fx=fx[:N]
du=G[:,None]; lev=10**(-.3/20) if K!="sans" else 0; mu=mu*(1-.42*du)*(lev or 1); mu-=.42*du*bp(mu,250,3800); fx=fx*(1-.45*du); fx-=.4*du*bp(fx,250,3800)
mu=sg.sosfilt(sg.butter(2,58,"hp",fs=SR,output="sos"),mu,axis=0); fx=sg.sosfilt(sg.butter(2,45,"hp",fs=SR,output="sos"),fx,axis=0); air=sg.sosfilt(sg.butter(2,6500,"hp",fs=SR,output="sos"),mu+fx,axis=0); mix=np.tanh((mu+vo[:,None]+rev+fx+(3.6 if K=="espoir" else 1.9)*air)*1.1)/1.1; fo=int(.5*SR); mix[-fo:]*=(np.linspace(1,0,fo)**1.2)[:,None]
sf.write(f"mix_{K}.wav",mix,SR,subtype="FLOAT"); q=av&(t<bk); db=lambda x:round(float(20*np.log10(x+1e-9)),1); print(K,"voix",db(rm(vo,q)),"fond",db(rm((mu+fx).mean(1),q)),"final",db(rm((mu+fx).mean(1),t>=ch)))
# volume : gain fixe + limiteur (pas de pompage)
I=float(__import__("re").findall(r"I:\s+(-?[\d.]+)",subprocess.run(f"ffmpeg -hide_banner -i mix_{K}.wav -af ebur128 -f null -",shell=True,capture_output=True,text=True).stderr[-600:])[-1]); subprocess.run(f"ffmpeg -loglevel error -y -i mix_{K}.wav -af 'volume={-14-I}dB,alimiter=limit=0.84:level=false:attack=3:release=60,aresample=44100' -c:a pcm_s16le fin_{K}.wav",shell=True,check=True)
