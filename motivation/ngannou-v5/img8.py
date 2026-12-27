"""V5 : plein écran 9:16 net, coupes franches, aucun flou. python img8.py partie [images]"""
import sys,os,subprocess,numpy as np,cv2,plan,col8
from PIL import Image,ImageDraw,ImageFont
PA=int(sys.argv[1]); MODE=sys.argv[2] if len(sys.argv)>2 else "full"; cv2.setNumThreads(1); shots,texts,voice,m=plan.build(1)
W,H,FPS=1080,1920,30; NF=int(m["T"]*FPS); OPT="B"
FX=dict(zip(("11c78b","afecec","2e610c","51b249","22aca7","3cdf4e","065808","a55f15","0e6e58","319430","e60393","oc5.jp","douala"),(.60,.50,.40,.50,.47,.50,.42,.66,.74,.52,.50,.50,.36)))
VX=dict(ecole9=.56,feu28=.5,mer8=.5)
TC={}
OPT=os.environ.get("OPT","B"); FI="/usr/share/texmf/fonts/opentype/public/tex-gyre/texgyreheros-bold.otf" if OPT=="A" else "../ft/it700.ttf"; FL="../ft/it400.ttf"
def st(*c): return np.array([x[::-1] for x in c],np.float32)
DK=st((214,18,32),(226,92,48),(246,208,160)); LG=st((84,4,16),(160,12,26),(208,48,30)); GD=st((222,150,60),(255,212,120),(255,246,220)); GL=st((90,44,8),(150,86,16),(196,124,36))
def ramp(S,u): u=np.clip(u,0,1)[...,None]*2; return np.where(u<1,S[0]*(1-u)+S[1]*u,S[1]*(2-u)+S[2]*(u-1))
def ink(r0,ro,x0,w,wtot,tt):
    """l'image traverse le mot : la teinte suit la lumière de dessous, comme un calque en fusion"""
    l=r0.mean(2)/255; L=cv2.GaussianBlur(l,(0,0),2.2); W_=cv2.GaussianBlur(l,(0,0),26)
    hh=r0.shape[0]; X=np.linspace(x0/wtot,(x0+r0.shape[1])/wtot,r0.shape[1],dtype=np.float32)[None]+np.linspace(.12,-.12,hh,dtype=np.float32)[:,None]+.12*np.sin(tt*1.6)
    k=np.clip((L*.7+W_*.3-.34)/.26,0,1); k=(k*k*(3-2*k))[...,None]
    if ro=="B": d=ramp(st((226,10,30),(236,38,34),(255,118,60)),X); g=ramp(st((74,0,14),(128,4,22),(170,14,24)),X)
    else: d=ramp(GD,X); g=ramp(GL,X)
    c=d*(1-k)+g*k; tex=np.clip(.86+1.5*(l-W_)+.55*l*(1-k[...,0]),.45,1.45)[...,None]; return np.clip(c*tex+26*l[...,None]*(1-k),0,255)
def word(tx,sz,tr):
    k=(tx,sz)
    li=tx[0]=="~"; tx=tx.lstrip("~")
    if k in TC: return TC[k]
    F=ImageFont.truetype(FL if li else FI,sz); x=0; pos=[]
    for n,ch in enumerate(tx):
        pos.append(x); x+=(F.getlength(tx[n:n+2])-F.getlength(tx[n+1:n+2]) if n+1<len(tx) else F.getlength(ch))+tr*sz
    a=Image.new("L",(int(x-tr*sz)+24,int(sz*1.35)),0)
    for ch,px in zip(tx,pos):
        g=Image.new("L",a.size,0); ImageDraw.Draw(g).text((12+px,int(sz*1.02)),ch,font=F,fill=255,anchor="ls"); a=Image.fromarray(np.maximum(np.asarray(a),np.asarray(g)))
    TC[k]=np.asarray(a,np.float32)/255; return TC[k]

def layout(pos,its):
    """pos = (x,y) en fraction ; zone sûre TikTok : x 60-930, y 380-1480"""
    B=next((x for x in its if x[2] in "BO"),None); out=[]; fx,fy=pos
    ss=92; mw=850; sz=0; bw=np.zeros((1,500))
    if B:
        sz=330
        while word(B[1],sz,-.050).shape[1]>mw: sz-=6
        bw=word(B[1],sz,-.050)
    cl=lambda w,x: min(max(x,54),946-w)
    bx=cl(bw.shape[1],fx*W-bw.shape[1]/2); base=fy*H+(sz*.36 if B else ss*.36)
    pre=[x for x in its if x[2]=="s" and (not B or its.index(x)<its.index(B))]; post=[x for x in its if x[2]=="s" and x not in pre]
    if B: out.append((B[0],bw,bx,base-sz*1.02,B[2],False))
    for grp,after in((pre,0),(post,1)):
        if not grp: continue
        ws=[word(x[1],ss,-.036) for x in grp]; tot=sum(w.shape[1] for w in ws)+(ss*.20-24)*(len(ws)-1)
        if not B: x0=fx*W-tot/2; by=base
        elif after: x0=bx+bw.shape[1]-tot*.96; by=base+ss*.66
        else: x0=bx+14; by=base-sz*(.60 if any(c in "bdfhklté" for c in B[1]) else .49)-(4 if sz>200 else 22)
        x0=cl(tot,x0)
        for x,w in zip(grp,ws): out.append((x[0],w,x0,by-ss*1.02,"s",False)); x0+=w.shape[1]+ss*.20-24
    return out
def place(pos,t):
    k=next(s for s in shots if s[0]-1e-6<=t+.02<s[1]-1e-6)
    if k[2]=="face": return (.46,.625) if k[3][0]=="t" else (.46,.695)
    if k[2]=="black": return (.5,.48)
    return (.46,.60) if not isinstance(pos,tuple) else (.46,.44+.24*pos[1])
LT=[(a,b,layout(place(c,a),d)) for a,b,c,d in texts]
ft=[next(x for x in shots if x[0]-1e-6<=i/FPS<x[1]-1e-6 or x is shots[-1]) for i in range(NF)]
RG=list(range(PA*NF//4,(PA+1)*NF//4)) if MODE=="full" else [int(x) for x in MODE.split(",")][PA::4]
MK=np.load("mask.npz"); MI={int(k):n for n,k in enumerate(MK["i"])}; MM=list(MK["m"]); CL={}
for k in(0,1):
    z=np.load(f"cl{k}.npz"); zm=z["m"]
    for n,a in zip(z["i"],zm): CL[int(n)]=a
for k in(0,1,2):
    z=np.load(f"mc{k}.npz"); z1=z["m"]; z2=z["k"]
    for n,a,b in zip(z["i"],z1,z2): MM[MI[int(n)]]=a; CL[int(n)]=b
near=lambda D,k: D[k] if k in D else D[min(D,key=lambda z:abs(z-k))]
CR=dict(t=(236,0,384),c=(306,0,376),cc=(306,0,376))
def src(i): s=ft[i]; return int(round((s[3][1]+(i/FPS-s[0])*s[3][2])*60))
# suivi du visage : centre de la tête, très lissé, pour un cadrage stable
from scipy.ndimage import gaussian_filter1d as gf
CXF={}
for s in shots:
    if s[2]!="face": continue
    ii=[i for i in range(NF) if ft[i] is s]; c=[]
    for i in ii:
        M=near(MI,src(i)); M=MM[M].astype(np.float32); a,b=(40,150) if s[3][0]=="t" else (90,280); p=M[a:b].sum(0); p=p*(p>p.max()*.45); c.append((p*np.arange(len(p))).sum()/p.sum())
    c=gf(np.array(c),12,mode="nearest"); c=c*.5+np.median(c)*.5
    for i,x in zip(ii,c): CXF[i]=x
SF={}; need={src(i) for i in RG if ft[i][2]=="face"}
if need:
    cap=cv2.VideoCapture("../n/cfr.mp4"); i=0
    while i<=max(need):
        cap.grab()
        if i in need: SF[i]=cap.retrieve()[1]
        i+=1
ease=lambda x:1-(1-min(1,max(0,x)))**3
IM=[None,None,None]
def img(p):
    if IM[0]!=p:
        a=cv2.imread("hq/"+os.path.basename(p)); g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32)/255; lo,hi=np.percentile(g[::4,::4],(1,99)); g=np.clip((g-lo)/(hi-lo+.02),0,1); g=g**(1.18 if g.mean()<.5 else 1.45); g=(g*g*(3-2*g)*.5+g*.5)*.90
        IM[:]=[p,(np.repeat(g[...,None],3,2)*np.array([1.02,1.,.985],np.float32)*255).astype(np.float32),None]
    return IM[1]
VN=[None,None]
def frame(i):
    s=ft[i]; t=i/FPS; u=t-s[0]; n=shots.index(s); d=s[1]-s[0]; punch=.075*(1-ease(u*FPS/7)); drift=.045*min(u,2.2)
    if s[2]=="black": return None
    if s[2]=="face":
        k=src(i); f=SF[k]; x,y,c=CR[s[3][0]]; h=cv2.imread(f"hd3/f{s[3][0]}_{k}.jpg"); z=5.0*(1.0+(punch if t>.3 else .12*(1-ease(t/.5)))+drift*.6)*(1.0 if s[3][0]=="t" else 1.02)
        cx=CXF[i]+(6 if s[3][0]=="t" else 0); cy=192 if s[3][0]=="t" else 188; tx=W/2-cx*z; ty=H/2-cy*z; ty=min(0,max(H-384*z,ty))
        A=np.float32([[z,0,tx],[0,z,ty]]); r=c/h.shape[0]; B=np.float32([[z*r,0,tx+z*(x+.5*r-.5)],[0,z*r,ty+z*(y+.5*r-.5)]])
        wa=lambda a,M,fl=cv2.INTER_CUBIC:cv2.warpAffine(a,M,(W,H),flags=fl,borderMode=cv2.BORDER_REPLICATE)
        o=wa(f,A); e=wa(h,B,cv2.INTER_LANCZOS4); M=np.clip(wa(MM[near(MI,k)].astype(np.float32)/255,A),0,1); cl=np.clip(wa(near(CL,k).astype(np.float32)/255,A),0,1)[...,None]
        return col8.etalon(o,e,M,cl)
    if s[2]=="img":
        a=img(s[3][0]); h,w=a.shape[:2]; c=FX[os.path.basename(s[3][0])[:6]]; sg=1 if n%2 else -1; z=max(H/h,W/w)*(1.03+punch+drift); cx=c*w+sg*14*(u/d-.5)*2; cx=min(max(cx,W/2/z),w-W/2/z); cy=h/2; return cv2.warpAffine(a,np.float32([[z,0,W/2-cx*z],[0,z,H/2-cy*z]]),(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
    _,nm,t0,f,_,sp=s[3]
    if VN[0]!=nm:
        V=np.load(f"hd/{nm}_{t0}.npy"); hi=np.percentile(V[::8,::8,::8],97); V=V if hi>150 or nm=="feu28" else cv2.LUT(V.reshape(-1,944,3),np.clip(((np.arange(256)/hi).clip(0,1)**.8)*205,0,255).astype(np.uint8)).reshape(V.shape); VN[:]=[nm,V]
    V=VN[1]; g=cv2.cvtColor(V[min(int(u*30+.01),len(V)-1)],cv2.COLOR_BGR2GRAY).astype(np.float32)/255; g=(g*g*(3-2*g)*.5+g*.5)*.90; z=H/944*(1.02+punch+drift); cx=VX[nm]*944; cx=min(max(cx,W/2/z),944-W/2/z)
    a=cv2.warpAffine(g,np.float32([[z,0,W/2-cx*z],[0,z,H/2-472*z]]),(W,H),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT).clip(0,1); a=np.clip(a+(a-cv2.GaussianBlur(a,(0,0),2.4))*.5,0,1); return np.repeat(a[...,None],3,2)*255
yo=np.arange(H,dtype=np.float32)/H; SHA=(1-.42*np.clip((yo-.42)/.33,0,1)-.30*np.clip((.17-yo)/.17,0,1))[:,None,None]
SHT=(1-.66*np.clip((yo-.47)/.10,0,1)*(1-.45*np.clip((yo-.74)/.12,0,1))-.30*np.clip((.17-yo)/.17,0,1))[:,None,None]
OM={}
def ombre(i,R,act,t):
    """assombrit d'autant plus que l'image est claire derrière les mots ; fixé une fois par texte, donc sans clignoter"""
    k=(act[0][0],shots.index(ft[i]))
    if k not in OM:
        its=act[0][2]; a=max(0,int(min(x[3] for x in its))); b=min(H,int(max(x[3]+x[1].shape[0] for x in its))); L=float(np.percentile(R[a:b,60:940].mean(2),70))/255; c=min(1.,.20/max(L,.05)); f=np.clip((yo-a/H+.24)/.26,0,1); f=f*f*(3-2*f); OM[k]=(1-(1-min(c,.72))*f)*(1-.45*np.clip((.21-yo)/.10,0,1)*(1 if a0T(t) else .5))
    return OM[k][:,None,None]
a0T=lambda t:t<m["bend"]
gr=[np.random.default_rng(k).normal(0,3.0,(H,W,1)).astype(np.float32) for k in range(4)]
def titre(txts,sz,y):
    L=Image.new("L",(W,H),0); D=ImageDraw.Draw(L); F=[ImageFont.truetype("../ft/it700.ttf" if b else "../ft/it400.ttf",sz) for _,b in txts]; x=(W-sum(f.getlength(a) for f,(a,_) in zip(F,txts)))/2
    for f,(a,_) in zip(F,txts): D.text((x,y),a,font=f,fill=255,anchor="ls"); x+=f.getlength(a)
    return np.asarray(L,np.float32)[...,None]/255
TI=titre((("Francis Ngannou, ",1),("avant d'être champion",0)),50,300); CRD=titre((("interview RMC Sport",0),),28,356)*.6; TEND=m["bend"]
P=subprocess.Popen("cat > /dev/null" if MODE!="full" else f"ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -vf scale=out_color_matrix=bt709:out_range=tv -c:v libx264 -preset fast -crf 15 -threads 1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv s8_{PA}.mp4".split(),stdin=subprocess.PIPE,shell=MODE!="full"); SH=[]
for i in RG:
    t=i/FPS; s=ft[i]; R=frame(i); blk=R is None; R=np.zeros((H,W,3),np.float32) if blk else R.astype(np.float32)
    act=[q for q in LT if q[0]-1e-6<=t<q[1]-1e-6]
    if not blk:
        if act: R=R*(SHT if s[2]=="face" and s[3][0]=="t" else ombre(i,R,act,t))
        n=int(round((t-m["champ"])*FPS))
        if 0<=n<5: R=R*(1+(.9,.5,.25,.1,.04)[n])
        if 0<=t-m["ret"]-.64<.2: R=R*min(1,(t-m["ret"]-.64)/.2+.3)
        R=R+gr[i%4]
    for a0,a1,its in act:
        for tb,w,wx,wy,ro,_ in sorted(its,key=lambda q:q[4]=="s"):
            if t<tb-1/60: continue
            big=ro!="s"; e=1. if t<.12 else ease((t-tb+1/FPS)*FPS/(6 if big else 4)); h,ww=w.shape; z=1+(.12*(1-e) if big else 0)+.020*min(1.6,max(0,t-tb)); cx=wx+ww/2; cy=wy+h*.62; oy=(1-e)*(30 if big else 18)
            if big and e<.99: w=w*np.clip((e*1.25-np.linspace(0,1,ww,dtype=np.float32))/.12,0,1)[None]
            x0=cx+(wx-cx)*z; y0=cy+(wy-cy)*z+oy; xi=int(np.floor(x0))-4; yi=int(np.floor(y0))-4; w=cv2.warpAffine(w,np.float32([[z,0,x0-xi],[0,z,y0-yi]]),(int(ww*z)+10,int(h*z)+10),flags=cv2.INTER_LINEAR); h,ww=w.shape
            sx,sy=max(0,-xi),max(0,-yi); xe,ye=min(W,xi+ww),min(H,yi+h); x1,y1=max(0,xi),max(0,yi); al=w[sy:ye-yi,sx:xe-xi]*(1 if big else e)
            r0=R[y1:ye,x1:xe]; sd=cv2.GaussianBlur(al,(0,0),14 if big else 8)*(.42 if big else .55); r0=r0*(1-sd[...,None]); c=np.array((255,255,255),np.float32) if not big else ink(np.clip(r0,0,255),ro,x1-xi,xe-x1,ww,t); al=al[...,None]*(1 if not big else .97); R[y1:ye,x1:xe]=r0*(1-al)+c*al
    if t<TEND: k=min(1,(TEND-t)/.15); sd=cv2.GaussianBlur(TI,(0,0),9)[...,None]*.5*k if i in(RG[0],) or "SD" not in globals() else SD; SD=sd; R=R*(1-sd)+(TI*k)*(255-R*(1-sd))
    if not blk: R=R+CRD*(255-R)
    fr=np.clip(R,0,255).astype(np.uint8); P.stdin.write(fr.tobytes()) if MODE=="full" else SH.append((i,cv2.resize(fr,(540,960),interpolation=cv2.INTER_AREA)))
P.stdin.close(); P.wait()
if MODE!="full": np.savez(f"z8_{PA}.npz",i=[x[0] for x in SH],m=[x[1] for x in SH])
print("fini",PA,len(RG))
