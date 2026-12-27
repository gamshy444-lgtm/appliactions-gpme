import sys,glob,re,os,json,subprocess,numpy as np,soundfile as sf,librosa,plan,trs
from scipy import signal as sg
v=int(sys.argv[1]); shots,texts,voice,m=plan.build(v); SR=44100; N=int((m["T"]+.02)*SR); b=60/96; t=np.arange(N)/SR
R="/home/user/sgossner/vsco-2-ce/"; rng=np.random.default_rng(5); C={}
def trim(a,th=.02):
    e=np.abs(a).max(1); i=int(np.argmax(e>th*e.max())); return a[max(0,i-60):]
def bank(d,pat):
    o={}
    for f in sorted(glob.glob(R+d+"/*.wav")):
        g=re.search(pat,os.path.basename(f))
        if g: o.setdefault(librosa.note_to_midi(g[1]+g[2])+12,[]).append(f)
    return o
B=dict(cel=bank("Strings/Cello Section/susvib",r"_([A-G]#?)(\d)_v1"),celf=bank("Strings/Cello Section/susvib",r"_([A-G]#?)(\d)_v3"),csp=bank("Strings/Cello Section/spic",r"_([A-G]#?)(\d)_v2"),vln=bank("Strings/Violin Section/susVib",r"_([A-G]#?)(\d)_v1"),vlnf=bank("Strings/Violin Section/susVib",r"_([A-G]#?)(\d)_v2"),vsp=bank("Strings/Violin Section/Spic",r"_([A-G]#?)(\d)_v2"),vla=bank("Strings/Viola Section/susvib",r"_([A-G]#?)(\d)_v1"),bas=bank("Strings/Solo Contrabass/SusVib",r"_([A-G]#?)(\d)_v1"),hor=bank("Brass/F Horn/sus",r"_([A-G]#?)(\d)_v3"))
for k,p in(("pia","8"),("piaf","12")):
    B[k]={librosa.note_to_midi(re.match(r"([A-G]#?\d)v",os.path.basename(f))[1]):[f] for f in glob.glob(f"../pia/*velocity{p}*/package/audio/*.mp3")}
def load(f):
    if f not in C:
        a,sr=sf.read(f,always_2d=True)
        if a.shape[1]==1: a=np.repeat(a,2,1)
        if sr!=SR: a=sg.resample_poly(a,SR,sr)
        a=trim(a[:SR*9]); C[f]=a/(np.abs(a).max()+1e-9)
    return C[f]
dry=np.zeros((N+SR*2,2)); 
def note(ins,n,at,d,g,att=.004,rel=.25,pan=0.,bus=None):
    bk=B[ins]; k=min(bk,key=lambda x:abs(x-n)); a=load(bk[k][rng.integers(len(bk[k]))]); r=2**((n-k)/12)
    L=int(min((d+rel)*SR,(len(a)-2)/r)); 
    if at<0: at=0
    x=np.arange(L)*r; j=x.astype(int); f=(x-j)[:,None]; y=a[j]*(1-f)+a[j+1]*f
    e=np.ones(L); q=min(L,int(att*SR)); e[:q]=np.linspace(0,1,q)**1.5; q=min(L,int(rel*SR)); e[-q:]*=np.linspace(1,0,q)**2
    y=y*e[:,None]*g*np.array([1-max(0,pan),1+min(0,pan)]); i=int(at*SR); L=min(L,len(dry)-i); (dry if bus is None else bus)[i:i+L]+=y[:L]
def perc(f,at,g,d=3.):
    a=load(R+"VSCO 1 Percussion/"+f)[:int(d*SR)].copy(); q=int(.2*SR); a[-q:]*=np.linspace(1,0,q)[:,None]; i=int(at*SR); L=min(len(a),len(dry)-i); dry[i:i+L]+=a[:L]*g
J=json.load(open("../sfx/package/manifest.json"))["sounds"]; fx=np.zeros((N+SR*6,2))
def s(k,at,g,pan=0.,pitch=1.):
    a,sr=sf.read(f"../sfx/package/audio/{J[k]['c']}/{k}.wav",always_2d=True); a=np.repeat(a,2,1) if a.shape[1]==1 else a
    a=sg.resample_poly(a,int(SR*100),int(sr*pitch*100)) if sr*pitch!=SR else a; a=a/(np.abs(a).max()+1e-9); i=int((at-J[k]["s"]/pitch)*SR); a=a*g*np.array([1-max(0,pan),1+min(0,pan)])
    if i<0: a=a[-i:]; i=0
    L=min(len(a),len(fx)-i); fx[i:i+L]+=a[:L]
CH=[(38,[62,65,69]),(34,[58,62,65]),(41,[57,60,65]),(36,[60,64,67])]
at={round(a,2):o for a,_,o in voice}; tC,tD,tE,tG=at[29.75],at[35.77],at[47.16],at[55.72]
G="drums/other/ethnic/giant/sticks/EthnicLargeSticks_hit_"; BD="drums/bass/"; SU="varMetal/Cymbals/susp/"
# 1. ouverture : corde tenue, piano seul
note("bas",38,0,m["burst"],.20,.5,.3); note("cel",50,0,m["burst"],.13,.8,.3); note("vla",57,1.2,m["burst"]-1.2,.10,1.,.3)
for i,n in enumerate([74,69,77,76]):
    if .05+i*2*b<m["burst"]-.4: note("pia",n,.05+i*2*b,2.6,.34,pan=.2); note("pia",n-24,.05+i*2*b,2.6,.18,pan=-.2)
perc(SU+"susp_hit_softmall_roll2_cresc.wav",max(0,m["burst"]-1.6),.10,1.6)
# 2. rafale : cordes frappées + tambours, montée continue
sq=[0,0,0,1,1,1,2,2,2,3,3,3,0,0]; H=m["hits"]; hb=H+[m["bend"]]
for i,h in enumerate(H):
    r,c=CH[sq[i]]; k=.72+.28*i/13; acc=i%3==0
    note("csp",r+12,h,.4,.5*k); note("csp",r,h,.4,.5*k); 
    for j,n in enumerate(c): note("vsp",n+12,h,.35,.24*k,pan=.3-.3*j)
    perc(G+("fff_1.wav" if acc else "f_1.wav" if i%2 else "mf_1.wav"),h,(.62 if acc else .30)*k,1.2)
    if acc: note("hor",r+12,h,3*.27,.26*k,.03,.2); note("celf",r+12,h,3*.27,.26*k,.02,.2); note("pia",r,h,1.,.5*k)
    s("foley-card-slide" if i%2 else "whoosh-fast-medium",h,.16,.4*(-1)**i,1+.03*(i%4)); 
    if i<13: s("mechanical-shutter-light",h+.012,.13,.3*(-1)**i)
perc(G+"fff_1.wav",m["bend"],.7,2.5); perc(BD+"bdrum_ff_1.wav",m["bend"],.45,2.5); note("piaf",38,m["bend"],3,.5); note("piaf",26+12,m["bend"],3,.3); note("cel",50,m["bend"],2.4,.22,.05,.8)
# 3. récit : piano + cordes, puis pulsation
def bed(t0,t1,piano,pad,puls,mel,kick):
    pat=[0,1,2,3,2,1,2,1]; MEL=[81,None,None,77,None,None,76,74]; i=0
    while t0+i*b/2<t1-.08:
        x=t0+i*b/2; r,c=CH[(i//8)%4]; ar=c+[c[0]+12]; hu=rng.normal(0,.006)
        if i%8==0:
            d=min(4*b,t1-x)
            note("pia",r+0,x,d+.4,piano*.95,pan=-.2)
            if pad: note("bas",r,x,d,pad*1.05,.12,.4); note("cel",r+12,x,d,pad,.15,.5,-.2); note("vla",c[1],x,d,pad*.75,.25,.5,.2); note("vln",c[2]+(12 if c[2]<66 else 0),x,d,pad*.55,.35,.6,.35)
        note("pia",ar[pat[i%8]]+(0 if i%2 else 0),x+hu,b*1.1,piano*(.62 if i%2 else .8),pan=.1)
        if mel and MEL[i%8] and (i//8)%2==mel-1: note("pia",MEL[i%8],x+hu,b*2,piano*.95,pan=.3)
        if puls:
            note("csp",r+12,x,.22,puls*(1 if i%2==0 else .62)); note("vsp",c[i%3]+12,x+b/4,.18,puls*.32,pan=.4)
        if kick and i%2==0: perc(BD+"bdrum_mp_1.wav",x,kick*(1 if i%4==0 else .6),.8)
        i+=1
z=m["bend"]+b
bed(z,tC,.34,.13,0,1,0); bed(tC,tD,.36,.16,.17,2,.16); bed(tD,tE,.36,.17,.26,0,.24); bed(tE,m["black"]-.02,.32,.17,0,1,0)
# 4. noir puis retour nu, puis montée
for i,n in enumerate([69,74,77]): note("pia",n,m["ret"]+.02+i*2*b,2.4,.32,pan=.15)
for n,g in((50,.16),(57,.13),(65,.11)): note("cel" if n<56 else "vla",n,m["ret"]+.4,m["champ"]-m["ret"]-.4,g,1.,.05)
note("vlnf",74,m["end"]-.3,m["champ"]-m["end"]+.3,.13,1.2,.05,.3)
e0=m["champ"]-2*b
for k in range(8): x=e0+k*b/4; note("csp",38+12,x,.15,.2+.05*k); note("vsp",62+[0,3,7,12][k%4],x,.15,.12+.03*k,pan=.3); perc(G+"mf_2.wav",x,.12+.04*k,.4)
perc(SU+"susp_hit_softmall_roll2_cresc.wav",m["champ"]-1.7,.22,1.7)
# 5. champion : tout l'orchestre, thème qui monte
c0=m["champ"]; end=m["T"]-c0
perc(G+"fff_1.wav",c0,.8,3); perc(BD+"bdrum_fff_1.wav",c0,.6,3); perc(SU+"susp_hit_softmall_ff.wav",c0,.20,3)
for q,(r,c) in enumerate([CH[1],CH[0]]):
    x=c0+q*2*b; d=2*b if q==0 else end-2*b
    note("piaf",r,x,d+.3,.55); note("bas",r,x,d,.3,.02,.3); note("celf",r+12,x,d,.34,.02,.3,-.2); note("hor",r+24,x,d,.30,.04,.3); note("hor",c[1],x,d,.24,.04,.3,.2)
    for n in c: note("vla",n,x,d,.16,.03,.3,.2); note("vlnf",n+12,x,d,.18,.03,.3,.3); note("piaf",n,x,d,.24)
    if q: perc(G+"f_2.wav",x,.5,2)
for i,(n,k) in enumerate([(77,0),(81,1),(86,2)]): note("vlnf",n,c0+k*b,(1 if i<2 else 3)*b,.24,.03,.3,.3); note("piaf",n,c0+k*b,2,.32,pan=.3)
# réverbération de salle
ir=int(2.3*SR); q=np.arange(ir)/SR; I=rng.normal(size=(ir,2))*np.exp(-q*3.1)[:,None]; I=sg.sosfilt(sg.butter(1,[180,6500],"bp",fs=SR,output="sos"),I,axis=0); I[:int(.018*SR)]=0; I/=np.sqrt((I**2).sum(0))
wet=np.stack([sg.fftconvolve(dry[:,c],I[:,c])[:len(dry)] for c in(0,1)],1); mu=(dry+.42*wet)[:N]
mu=sg.sosfilt(sg.butter(2,42,"hp",fs=SR,output="sos"),mu,axis=0); hi=sg.sosfilt(sg.butter(1,5000,"hp",fs=SR,output="sos"),mu,axis=0); lo=sg.sosfilt(sg.butter(1,110,"lp",fs=SR,output="sos"),mu,axis=0); mu=mu+2.2*hi-.35*lo
g=np.ones(N); k0,k1=int(m["black"]*SR),int(m["ret"]*SR); f=int(.30*SR); g[k0:k0+f]=np.linspace(1,0,f)**1.5; g[k0+f:k1]=0; mu*=g[:,None]
# voix
src,_=sf.read("../n/v44.wav",always_2d=True); src=src.mean(1); vo=np.zeros(N); act=np.zeros(N)
for a,e,o in voice:
    x=src[int(a*SR):int(e*SR)].copy(); q=int(.012*SR); x[:q]*=np.linspace(0,1,q); q=int(.04*SR); x[-q:]*=np.linspace(1,0,q); i=int(o*SR); n=min(len(x),N-i); vo[i:i+n]+=x[:n]; act[i:i+n]=1
vo=sg.sosfilt(sg.butter(2,85,"hp",fs=SR,output="sos"),vo); e=np.sqrt(sg.sosfiltfilt(sg.butter(1,12,fs=SR,output="sos"),vo**2).clip(1e-9)); th=.05; vo*=np.where(e>th,(th/e)**.55,1.)
vo=vo+.4*sg.sosfilt(sg.butter(2,[2500,6000],"bp",fs=SR,output="sos"),vo)+.35*sg.sosfilt(sg.butter(1,7000,"hp",fs=SR,output="sos"),vo)
rm=lambda x,k:np.sqrt((x[k]**2).mean()); av=act>0; vo*=.142/rm(vo,av&(np.abs(vo)>.004))
du=sg.sosfiltfilt(sg.butter(1,3,fs=SR,output="sos"),np.maximum.reduce([np.roll(act,k_) for k_ in range(-int(.32*SR),int(.32*SR)+1,int(.04*SR))])).clip(0,1); hot=(t>=m["burst"])&(t<m["bend"]); quiet=av&~hot
# niveaux par partie
mm=mu.mean(1); mu*=.155/rm(mm,hot); k=.125*10**(-11.5/20)/rm(mu.mean(1)*1.,quiet)
gz=np.where(hot,1.,k); fin=t>=m["champ"]-.0; gz=np.where(fin,.165/rm(mu.mean(1),fin),gz); gz=np.interp(t,t[::441],gz[::441]); gz=sg.sosfiltfilt(sg.butter(1,14,fs=SR,output="sos"),gz); mu*=gz[:,None]
band=sg.sosfiltfilt(sg.butter(2,[230,4200],"bp",fs=SR,output="sos"),mu,axis=0); mu-=.58*du[:,None]*band
# effets posés sur les images
s("impact-deep-firm",.02,.30); s("bass-sub-drop-short",.0,.12)
s("riser-1s-strong",m["burst"],.22); s("cinematic-drum-big",m["burst"],.30); s("reverse-whoosh-medium-strong",m["bend"],.22); s("cinematic-slam-big",m["bend"],.34)
for tt,k,d in trs.cuts(shots,m):
    if abs(tt-m["burst"])<.01 or abs(tt-m["bend"])<.01: continue
    if k=="whip": s("whoosh-medium-medium",tt,.17,.45*d)
    if k=="zoom": s("reverse-whoosh-short-soft",tt,.12); s("impact-deep-soft",tt,.12)
    if k=="cut": s("riser-1s-soft",tt,.20); s("boom-hit-strong",tt,.36)
    if k=="open": s("whoosh-medium-soft",tt,.12)
    if k=="slam": s("riser-2s-strong",tt,.22); s("cinematic-drum-massive",tt,.40); s("impact-deep-hard",tt,.3)
for a0,a1,pos,its in texts:
    for tb,w,ro in its:
        if ro=="B": s("impact-deep-soft",tb,.10)
        if w=="stylo" and tb<m["black"]: s("writing-pencil-write",tb-.1,.22)
        if w=="chasser": s("cinematic-thunder-big",tb,.16)
        if w=="nulle part": s("whoosh-slow-soft",tb+.2,.10)
fx=fx[:N]*(1-.62*du*(~hot))[:,None]; fx=fx-.4*sg.sosfilt(sg.butter(1,60,"lp",fs=SR,output="sos"),fx,axis=0)
air=sg.sosfilt(sg.butter(2,6500,'hp',fs=SR,output='sos'),mu+fx,axis=0); fx-=.6*du[:,None]*sg.sosfiltfilt(sg.butter(2,[230,4200],'bp',fs=SR,output='sos'),fx,axis=0); mix=mu+vo[:,None]+fx+.9*air; mix=np.tanh(mix*1.15)/1.15; fo=int(.45*SR); mix[-fo:]*=(np.linspace(1,0,fo)**1.3)[:,None]
sf.write(f"mix{v}.wav",mix,SR,subtype="FLOAT"); sf.write(f"vo{v}.wav",vo,SR); sf.write(f"mu{v}.wav",mu+fx,SR)
db=lambda x:round(float(20*np.log10(x+1e-9)),1); print(v,"voix",db(rm(vo,quiet)),"fond",db(rm((mu+fx).mean(1),quiet)),"rafale",db(rm((mu+fx).mean(1),hot)),"final",db(rm((mu+fx).mean(1),fin)))
subprocess.run(f"ffmpeg -loglevel error -y -i mix{v}.wav -af 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100' -c:a pcm_s16le fin{v}.wav",shell=True,check=True)
