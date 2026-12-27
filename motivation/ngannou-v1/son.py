import sys,struct,subprocess,numpy as np,soundfile as sf,plan
from scipy import signal as sg
v=int(sys.argv[1]); shots,texts,voice,m=plan.build(v); SR=44100; N=int((m["T"]+.02)*SR); b=60/96
ev=[]
def note(ch,n,t,d,vel): ev.append((max(t,0),0x90|ch,n,vel)); ev.append((max(t,0)+d,0x80|ch,n,0))
def smf(path,ev,progs):
    tk=lambda t:int(round(t*960)); L=[(0,struct.pack("BB",0xC0|c,p)) for c,p in progs.items()]+[(tk(t),struct.pack("BBB",s,n,x)) for t,s,n,x in sorted(ev,key=lambda e:(e[0],e[1]))]
    def vl(n):
        o=[n&127]; n>>=7
        while n: o.append(128|(n&127)); n>>=7
        return bytes(o[::-1])
    d=b"\0\xff\x51\x03"+struct.pack(">I",1000000)[1:]; p=0
    for t,x in L: d+=vl(t-p)+x; p=t
    d+=b"\x60\xff\x2f\0"; open(path,"wb").write(b"MThd"+struct.pack(">IHHH",6,0,1,960)+b"MTrk"+struct.pack(">I",len(d))+d)
CH=[(38,[62,65,69]),(34,[58,62,65]),(41,[57,60,65]),(36,[60,64,67])]
# ouverture : quelques notes seules
for i,n in enumerate([74,69,77]): note(0,n,.02+i*2*b,2.5,46)
note(1,38,0,m["burst"],40); note(1,45,0,m["burst"],34)
# rafale : un accord par image
seqc=[0,0,0,1,1,1,2,2,2,3,3,3,0,0]
for i,h in enumerate(m["hits"]):
    r,c=CH[seqc[i]]; note(0,r,h,.5,112); note(0,r+12,h,.5,100)
    for n in c: note(0,n+12,h,.4,96); note(1,n,h,.28,100)
    note(2,43 if i%3 else 38,h,.5,118)
note(0,26,m["bend"],3,108); note(0,38,m["bend"],3,100); note(2,36,m["bend"],1,120)
def loop(t0,t1,lev,pad):
    i=0; pat=[0,1,2,1,3,2,1,2]; mel=[81,None,77,None,76,None,74,72]
    while t0+i*b/2<t1-.05:
        t=t0+i*b/2; r,c=CH[(i//8)%4]; ar=[c[0],c[1],c[2],c[0]+12]
        if i%8==0: note(0,r,t,4*b,lev+8); 
        if i%8==0 and pad:
            for n in c: note(1,n,t,min(4*b,t1-t),pad)
        note(0,ar[pat[i%8]],t,b,lev-(i%2)*8)
        if (i//8)%2==1 and mel[i%8]: note(0,mel[i%8],t,b,lev+4)
        i+=1
loop(m["bend"]+b,m["black"]-.02,58,30)
loop(m["ret"]+.64,m["champ"],70,58)
for k in range(8):
    t=m["champ"]-(8-k)*b/4; note(2,45,t,.2,50+k*8)
for n in(26,38,50,57,62,65,69,74): note(0,n,m["champ"],4,108)
for n in(50,57,62,65,69): note(1,n,m["champ"],4,92)
note(2,36,m["champ"],2,127)
smf(f"m{v}.mid",ev,{0:0,1:48,2:116})
subprocess.run(["fluidsynth","-ni","-g","0.6","-r","44100","-F",f"m{v}.wav","/usr/share/sounds/sf2/FluidR3_GM.sf2",f"m{v}.mid"],check=True,capture_output=True)
mu,_=sf.read(f"m{v}.wav",always_2d=True); mu=np.vstack([mu,np.zeros((max(0,N-len(mu)),2))])[:N]
t=np.arange(N)/SR
# coupure nette au noir
g=np.ones(N); k0,k1=int(m["black"]*SR),int(m["ret"]*SR); f=int(.25*SR); g[k0:k0+f]=np.linspace(1,0,f); g[k0+f:k1]=0; mu*=g[:,None]
# voix
src,_=sf.read("../n/v44.wav",always_2d=True); src=src.mean(1); vo=np.zeros(N); act=np.zeros(N)
for a,e,o in voice:
    x=src[int(a*SR):int(e*SR)].copy(); q=int(.012*SR); x[:q]*=np.linspace(0,1,q); q=int(.04*SR); x[-q:]*=np.linspace(1,0,q)
    i=int(o*SR); n=min(len(x),N-i); vo[i:i+n]+=x[:n]; act[i:i+n]=1
vo=sg.sosfilt(sg.butter(2,85,"hp",fs=SR,output="sos"),vo)
e=np.sqrt(sg.sosfiltfilt(sg.butter(1,12,fs=SR,output="sos"),vo**2).clip(1e-9)); th=.05; vo*=np.where(e>th,(th/e)**.55,1.); 
pr=sg.sosfilt(sg.butter(2,[2500,6000],"bp",fs=SR,output="sos"),vo); vo=vo+.35*pr
rm=lambda x,k:np.sqrt((x[k]**2).mean()); av=act>0
vo*=.125/rm(vo,av&(np.abs(vo)>.004))
du=sg.sosfiltfilt(sg.butter(1,3,fs=SR,output="sos"),act).clip(0,1); hot=(t>=m["burst"])&(t<m["bend"])
mm=mu.mean(1); mu*=.15/rm(mm,hot); quiet=av&~hot
mu*=(1-.5*du)[:,None]
# effets composés ici : boum grave, souffle montant
def boom(at,a,f0=95,f1=38,d=.9):
    n=int(d*SR); x=np.arange(n)/SR; fr=f1+(f0-f1)*np.exp(-x*18); y=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-x*4.5)*a; i=int(at*SR); n=min(n,N-i); fx[i:i+n]+=y[:n]
def rise(end,d,a):
    n=int(d*SR); x=np.linspace(0,1,n); z=np.random.default_rng(3).normal(size=n); y=sg.sosfilt(sg.butter(2,[900,7000],"bp",fs=SR,output="sos"),z)*x**3*a; i=int(end*SR)-n
    if i>=0: fx[i:i+n]+=y
fx=np.zeros(N); boom(0,.28); boom(m["burst"],.42); boom(m["bend"],.42); boom(m["black"],.35); boom(m["champ"],.5,110,34,1.6)
rise(m["burst"],.9,.16); rise(m["champ"],1.2,.18)
mix=mu+vo[:,None]*1.0+fx[:,None]; fo=int(.35*SR); mix[-fo:]*=np.linspace(1,0,fo)[:,None]
sf.write(f"mix{v}.wav",mix,SR,subtype="FLOAT"); sf.write(f"vo{v}.wav",vo,SR); sf.write(f"mu{v}.wav",mu+fx[:,None],SR)
db=lambda x:20*np.log10(x+1e-9); print(v,"voix",round(db(rm(vo,quiet)),1),"musique sous voix",round(db(rm((mu.mean(1)+fx),quiet)),1),"rafale",round(db(rm(mu.mean(1)+fx,hot)),1))
subprocess.run(f"ffmpeg -loglevel error -y -i mix{v}.wav -af 'loudnorm=I=-14:TP=-1.5:LRA=11,aresample=44100' -c:a pcm_s16le fin{v}.wav",shell=True,check=True)
