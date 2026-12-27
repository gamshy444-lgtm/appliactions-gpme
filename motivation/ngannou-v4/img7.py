import sys,os,subprocess,numpy as np,cv2,plan,trs,col
from PIL import Image,ImageDraw,ImageFont,ImageFilter
v=int(sys.argv[1]); PA=int(sys.argv[2]); MODE=sys.argv[3] if len(sys.argv)>3 else 'full'; cv2.setNumThreads(1); shots,texts,voice,m=plan.build(v); W,H,Q=1080,1920,1400; X0=(Q-W)//2; Y0=(H-Q)//2; LQ=944; XT=56; FPS=30; NF=int(m["T"]*FPS)
FB="../as/tiktok/la-cite-balance-ep1/build/fonts/Montserrat.ttf"; FS="../as/InstrumentSerif-Italic.ttf"
COL=dict(c=(244,239,230),f=(255,90,31),y=(255,184,0))
mask=Image.new("L",(Q*2,Q*2),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,Q*2-1,Q*2-1),108,fill=255); mask=np.asarray(mask.resize((Q,Q),Image.LANCZOS),np.float32)[...,None]/255
yy,xx=np.mgrid[0:Q,0:Q]/Q-.5; vig=(1-.75*np.clip((xx**2+yy**2)-.10,0,1))[...,None].astype(np.float32)
rng=np.random.default_rng(1); gr=[rng.normal(0,4.2,(H,W,1)).astype(np.float32) for _ in range(6)]
GR=(1-.55*np.clip((np.mgrid[0:Q,0:Q][0]/Q-.5)/.32,0,1))[...,None].astype(np.float32)
SKIP=("oc5.jpg",os.path.basename(plan.im("Shadow",1)),os.path.basename(plan.im("Shadow",8)),os.path.basename(plan.im("Rain",7)),os.path.basename(plan.im("Alley",1)),os.path.basename(plan.pk("Tyson",12)))
def grade(b,face=False,cl=None):
    f=b.astype(np.float32); g=f.mean(2,keepdims=True); s=.92 if face else 0.;
    if cl is not None: s=s*(1-.88*cl); f=f*(1-.38*cl); g=g*(1-.38*cl)
    f=g+(f-g)*s; x=np.clip(f/255,0,1); x=x*x*(3-2*x)*.45+x*.55; x=x*(1.12 if face else .84); x=x*(np.array([.93,1.,1.05],np.float32) if face else 1.); return np.clip(x*255,0,255)
def srcf(times):
    need=sorted({int(round(t*60)) for t in times}); out={}; 
    cap2=cv2.VideoCapture("../n/cfr.mp4"); i=0; mx=need[-1]; s=set(need)
    while i<=mx:
        ok=cap2.grab()
        if not ok: break
        if i in s: out[i]=cap2.retrieve()[1]
        i+=1
    return out
CR=dict(t=(236,0,384),c=(306,0,376),cc=(306,0,376))
ft=[]
for i in range(NF):
    t=i/FPS
    s=next(x for x in shots if x[0]-1e-6<=t<x[1]-1e-6 or x is shots[-1]); ft.append(s)
tm={i:s[3][1]+(i/FPS-s[0])*s[3][2] for i,s in enumerate(ft) if s[2]=="face"}
SF=srcf(list(tm.values())); IM={}
PX=("Pencil",)
def still(p,f):
    if p not in IM:
        a=cv2.imread('hq/'+os.path.basename(p)) if os.path.exists('hq/'+os.path.basename(p)) else cv2.imread(p); h,w=a.shape[:2]; k=min(1,2100/max(h,w)); a=cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_AREA); h,w=a.shape[:2]; mk=cv2.resize(cv2.imread("cut/"+os.path.basename(p)[:-4]+".png",0),(w,h))
        c=int(min(h,w)*.96); x=int(np.clip(f[0]*w-c/2,0,w-c)); y=int(np.clip(f[1]*h-c/2,0,h-c)); n=int(Q*1.12); a=cv2.resize(a[y:y+c,x:x+c],(n,n),interpolation=cv2.INTER_LANCZOS4); mk=cv2.resize(mk[y:y+c,x:x+c],(n,n),interpolation=cv2.INTER_CUBIC).astype(np.float32)/255
        a=grade(a); IM[p]=(a,None,None)
        if p in DEEP:
            s=264; q0=cv2.resize(a,(s,s),interpolation=cv2.INTER_AREA).astype(np.uint8); d=cv2.dilate((cv2.resize(mk,(s,s))>.15).astype(np.uint8),np.ones((9,9)))
            bg=cv2.resize(cv2.inpaint(q0,d,7,cv2.INPAINT_TELEA),(n,n),interpolation=cv2.INTER_CUBIC).astype(np.float32); D=cv2.GaussianBlur(cv2.resize(d.astype(np.float32),(n,n)),(0,0),6)[...,None]; bg=a*(1-D)+bg*D; IM[p]=(cv2.GaussianBlur(bg,(0,0),1.6)*.86,a,np.clip(mk,0,1)[...,None])
    return IM[p]
def depth(p,f,u,d=1,k=1.):
    B,F,M=still(p,f)
    if F is None: return zoom(B,1+.05*u*k)
    b=zoom(B,1.02+.02*u*k,dx=-d*10*u*k); z=1.02+.085*u*k; dx=d*16*u*k; m=zoom(M,z,dx)[...,None]; return b*(1-m)+zoom(F,z,dx)*m
def zoom(a,z,dx=0.,dy=0.):
    n=a.shape[0]; c=Q and n/z*(1 if n==Q else Q*1.12/n); M=np.float32([[Q/c,0,Q/2-n/2*Q/c+dx],[0,Q/c,Q/2-n/2*Q/c+dy]]); return cv2.warpAffine(a,M,(Q,Q),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
DEEP=[s[3][0] for s in shots if s[2]=="img" and not any(k in s[3][0] for k in SKIP)]
def blurx(a,k,ver=False):
    k=int(k)
    return a if k<3 else cv2.blur(a,(1,k) if ver else (k,1),borderType=cv2.BORDER_REFLECT)
def shift(a,dx): return cv2.warpAffine(a,np.float32([[1,0,dx],[0,1,0]]),(Q,Q),borderMode=cv2.BORDER_REFLECT)
def radial(a,s): return sum(zoom(a,1+s*k/6) for k in range(7))/7
def near(D,k): return D[k] if k in D else D[min(D,key=lambda z:abs(z-k))]
FI_={}
for i_,s_ in enumerate(ft):
    if s_[2]=="face": FI_.setdefault(s_[0],[]).append(i_)
def content(s,u,t):
    d=s[1]-s[0]; u=min(max(u,0),d)
    if s[2]=="black": return np.zeros((Q,Q,3),np.float32),None
    if s[2]=="face":
        i=min(max(int(np.floor((s[0]+u)*FPS+.011)),FI_[s[0]][0]),FI_[s[0]][-1]); k=int(round(tm[i]*60)); a=SF[k]; x,y,c=CR[s[3][0]]; o_=cv2.resize(a[y:y+c,x:x+c],(Q,Q),interpolation=cv2.INTER_CUBIC); h_=cv2.imread(f'hd3/f{s[3][0]}_{k}.jpg'); h_=o_ if h_ is None and MODE!='full' else cv2.resize(h_,(Q,Q),interpolation=cv2.INTER_AREA)
        up=lambda z:cv2.resize(z.astype(np.float32)[y:y+c,x:x+c]/255,(Q,Q),interpolation=cv2.INTER_CUBIC); cl=np.clip(cv2.GaussianBlur(up(near(CL,k)),(0,0),3),0,1)[...,None]; M_=np.clip(up(MM[near(MI,k)]),0,1); a=col.etalon(o_,h_,M_,cl,'froid')
        tt=s[0]+u; z=1+.03*min(u,2)+(.2*max(0,1-tt/.6)**3 if tt<.6 else 0); dx_=-52 if s[3][0]=='t' else 0; return shift(zoom(a,z),dx_),np.clip(shift(zoom(up(MM[near(MI,k)]),z),dx_),0,1)
    if s[2]=="img": return (burst(s,u,t) if s[3][2] else shift(depth(s[3][0],s[3][1],u),120 if 'douala' in s[3][0] else 0)),None
    V=VF[s[0]]; return (burst(s,u,t) if s in BU else zoom(cv2.resize(grade(V[min(int(u*30+.01),len(V)-1)]),(Q,Q),interpolation=cv2.INTER_CUBIC).clip(0,255),1+.03*u)*vig),None
TR=[(c,k,d,next(x for x in shots if abs(x[1]-c)<1e-6),next(x for x in shots if abs(x[0]-c)<1e-6)) for c,k,d in trs.cuts(shots,m)]
sm=lambda x:(lambda y:y*y*(3-2*y))(min(1,max(0,x)))
def over(bg,F,M,dx,z,k):
    """sujet détouré F/M posé sur bg, décalé de dx, avec flou de vitesse k"""
    M=zoom(M,z,dx) if abs(dx)<1 else cv2.warpAffine(M,np.float32([[z,0,Q/2*(1-z)+dx],[0,z,Q*(1-z)]]),(Q,Q)); 
    F=cv2.warpAffine(F,np.float32([[z,0,Q/2*(1-z)+dx],[0,z,Q*(1-z)]]),(Q,Q),borderMode=cv2.BORDER_REPLICATE); M=blurx(M,k); F=blurx(F,k)
    sh=cv2.GaussianBlur(M,(0,0),22)[...,None]*.5; M=M[...,None]; return bg*(1-sh)*(1-M)+F*M
def trans(a,t,s,PM):
    for c,k,d,A,B in TR:
        n=int(np.floor((t-c)*FPS+.011))
        if k=="whip" and B[2]=="face" and -6<=n<=5:   # il entre en glissant sur l'image précédente
            F,M=(a,PM) if n>=0 else content(B,0,c)
            P_=content(A,t-A[0],min(t,c-1e-4))[0]; P_=zoom(P_,1+.05*sm((n+6)/11))
            if n<0:
                e=lambda x:(1-x)**3; g=(n+7)/7; dx=d*Q*.98*e(g); sp=Q*.98*(e(max(0,g-1/7))-e(g)); return over(P_*(1-.35*g),F,M,dx,1.06-.06*g,sp*.8)
            g=sm((n+1)/6); m_=PM[...,None]; bg=P_*.65*(1-g)+a*g; return bg*(1-m_)+a*m_
        if k=="whip" and A[2]=="face" and -4<=n<=6:  # l'image suivante arrive derrière lui, puis il sort
            F,M=(a,PM) if n<0 else content(A,9,c); I=content(B,t-B[0],max(t,c))[0]; I=zoom(I,1.14-.14*(1-(1-(n+4)/10)**3))
            if n<0: g=sm((n+5)/5); m_=M[...,None]; return (F*(1-g)+I*g)*(1-m_)+F*m_
            e=lambda x:x**2.4; g=(n+1)/7; dx=d*Q*1.0*e(g); sp=Q*(e(g)-e(max(0,g-1/7))); return over(I,F,M,dx,1+.05*g,sp*.8)
        if k=="zoom" and -4<=n<=5:                     # on traverse l'image pour arriver dans la suivante
            g=(n+4.5)/10; x=sm((g-.28)/.44); z1=1+1.1*g**2.2; z2=.72+.28*(1-(1-g)**3)
            I1=a if n<0 else content(A,9,c-1e-4)[0]; I2=a if n>=0 else content(B,0,c)[0]; bl=.17*np.sin(np.pi*g)**2
            o=0
            if x<1: o=o+radial(zoom(I1,z1),bl)*(1-x)
            if x>0: o=o+radial(zoom(I2,z2),bl)*x
            return o
        if k=="slam" and 0<=n<7: g_=np.random.default_rng(n).normal(size=2)*(14,10,7,4,2,1,0)[n]; return zoom(radial(a,(.22,.10,.04,.01,0,0,0)[n]),1.12-.12*(1-(1-(n+1)/7)**3),*g_)*(1+(.55,.3,.12,.04,0,0,0)[n])
        if k=="open" and 0<=n<7: return cv2.GaussianBlur(a,(0,0),(14,9,6,3.5,2,1,.5)[n])*(.3,.5,.7,.85,.94,.98,1)[n]
    return a
# rafale : pile de photos dans un studio
gy,gx=np.mgrid[0:Q,0:Q]/Q-.5; STU=np.repeat((206-150*(gx**2+(gy+.08)**2))[...,None],3,2).astype(np.float32)
CW,CHH=664,760; cm=Image.new("L",(CW*2,CHH*2),0); ImageDraw.Draw(cm).rounded_rectangle((0,0,CW*2-1,CHH*2-1),52,fill=255); cm=np.asarray(cm.resize((CW,CHH),Image.LANCZOS),np.float32)/255
ANG=(-5,4,-2.5,6,-6,3,-3.5,5,-4,2.5,-5.5,4.5,-1.5); OFF=((-14,8),(18,-6),(-6,-14),(20,10),(-22,4),(10,-12),(-12,14),(16,2),(-18,-10),(8,12),(-8,-4),(14,-12),(0,0))
def card(bg,im,i,j):
    """pose la carte i ; j = image depuis son arrivée"""
    e=(1.,.30,.07,0.)[min(j,3)]; d=1 if i%2 else -1; an=ANG[i]+d*9*e; z=1+.10*e; ox=OFF[i][0]+d*620*e; oy=OFF[i][1]+60*e
    M=cv2.getRotationMatrix2D((CW/2,CHH/2),an,z); M[:,2]+=(Q/2-CW/2+ox,Q/2-CHH/2+oy); im=cv2.resize(im,(CHH,CHH),interpolation=cv2.INTER_AREA); c=np.clip(im[:,(CHH-CW)//2:(CHH-CW)//2+CW]*1.16+6,0,255)
    A=cv2.warpAffine(cm,M,(Q,Q),flags=cv2.INTER_LINEAR); I=cv2.warpAffine(c,M,(Q,Q),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    if j<2: kk=(150,46)[j]; A=blurx(A,kk); I=blurx(I,kk)
    sh=cv2.GaussianBlur(np.roll(A,22,0),(0,0),20)[...,None]*.62; A=A[...,None]; return bg*(1-sh)*(1-A)+I*A
BU=[s for s in shots if m["burst"]-1e-6<=s[0]<m["bend"]-1e-6 and s[2]!="face"]; PILE={}
def burst(s,u,t):
    i=BU.index(s); j=int(round(u*FPS))
    def pic(x,uu): 
        if x[2]=="img": return depth(x[3][0],x[3][1],uu,1 if BU.index(x)%2 else -1,1.6)
        V=VF[x[0]]; return grade(V[min(int(uu*30+.01),len(V)-1)])*1.12
    if i not in PILE:
        b=STU
        for k in range(max(0,i-4),i): b=card(b,pic(BU[k],BU[k][1]-BU[k][0]),k,9)
        PILE[i]=b*(.93 if i else 1)
    return zoom(card(PILE[i],pic(s,u),i,j),1+.075*(t-m["burst"])/(m["bend"]-m["burst"])+.03*max(0,1-u/.12)**2)
VF={}
for s in shots:
    if s[2]=="vid":
        _,n,t0,f,z,sp=s[3]; d=(s[1]-s[0])*sp+.3; src=f"../yv/mp/{plan.VS[n]['h']}.mp4"
        c=cv2.VideoCapture(src); w0,h0=int(c.get(3)),int(c.get(4)); cc=int(min(w0,h0)*z*.97)//2*2; x=int(np.clip(f[0]*w0-cc/2,0,w0-cc)); y=int(np.clip(f[1]*h0-cc/2,0,h0-cc))
        VF[s[0]]=np.load(f'hd/{n}_{t0}.npy'); hi=np.percentile(VF[s[0]][::8,::8,::8],97)
        if hi<150 and n not in('feu28',): VF[s[0]]=cv2.LUT(VF[s[0]].reshape(-1,944,3),np.clip(((np.arange(256)/hi).clip(0,1)**.8)*205,0,255).astype(np.uint8)).reshape(-1,944,944,3)
        if n=='afrique21': VF[s[0]]=cv2.LUT(VF[s[0]].reshape(-1,944,3),((np.arange(256)/255)**1.7*185).astype(np.uint8)).reshape(-1,944,944,3)
        assert len(VF[s[0]])>=(s[1]-s[0])*30-1,(n,len(VF[s[0]]))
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
    B=next((x for x in its if x[2] in "BO"),None); out=[]; P_=pos if isinstance(pos,tuple) else None; pos="C" if P_ else pos; mw=dict(L=462,C=820,F=780)[pos]
    if B:
        sz=dict(L=330,C=290,F=290)[pos]
        while word(B[1],sz,-.050).shape[1]>mw: sz-=6
        bw=word(B[1],sz,-.050); 
    else: sz=0; bw=np.zeros((1,560))
    ss=84; cy=(P_[1] if P_ else dict(L=.40,F=.78)[pos])*Q+Y0; bx=20 if pos=="L" else min(max((P_[0] if P_ else .5)*LQ-bw.shape[1]/2,34),LQ-34-bw.shape[1])
    base=cy+(sz*.36 if B else ss*.36)
    pre=[x for x in its if x[2]=="s" and (not B or its.index(x)<its.index(B))]; post=[x for x in its if x[2]=="s" and x not in pre]
    if B: out.append((B[0],bw,bx,base-sz*1.02,B[2],pos=="L"))
    for grp,after in((pre,0),(post,1)):
        if not grp: continue
        ws=[word(x[1],ss,-.036) for x in grp]; tot=sum(w.shape[1] for w in ws)+(ss*.20-24)*(len(ws)-1)
        if not B: x0=(P_[0] if P_ else .5)*LQ-tot/2; by=base
        elif after: x0=min(bx+bw.shape[1]-tot*.96,LQ-tot-26); by=base+ss*.62
        else: x0=bx+14; by=base-sz*(.60 if any(c in 'bdfhklté' for c in B[1]) else .49)-(0 if sz>200 else 24)
        if pos!="L": x0=min(max(x0,30),LQ-30-tot)
        if pos=="L" and after: x0=bx+14
        for x,w in zip(grp,ws): out.append((x[0],w,x0,by-ss*1.02,"s",False)); x0+=w.shape[1]+ss*.20-24
    return [(o_[0],o_[1],o_[2]+XT)+tuple(o_[3:]) for o_ in out]
texts_=[(a,b,d) for a,b,c,d in texts]
LT=[(a,b,layout(c,d)) for a,b,c,d in texts]
MK=np.load("mask.npz"); MI={int(k):n for n,k in enumerate(MK["i"])}; MM=MK["m"]
CL={}
for k in(0,1):
    z=np.load(f'cl{k}.npz'); zm=z['m']
    for n,a in zip(z['i'],zm): CL[int(n)]=a
MM=list(MM)
for k in(0,1,2):
    z=np.load(f'mc{k}.npz'); z1=z['m']; z2=z['k']
    for n,a,b_ in zip(z['i'],z1,z2): MM[MI[int(n)]]=a; CL[int(n)]=b_
cr=Image.new("L",(W,60),0); ImageDraw.Draw(cr).text((W/2,30),"Francis Ngannou · interview RMC Sport",font=ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Medium.otf",27),fill=120,anchor="mm"); cr=np.repeat(np.asarray(cr)[...,None],3,2)
P=subprocess.Popen('cat > /dev/null' if MODE!='full' else f"ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -vf scale=out_color_matrix=bt709:out_range=tv -c:v libx264 -preset fast -crf 16 -threads 1 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv seg{v}_{PA}.mp4".split(),stdin=subprocess.PIPE,shell=MODE!='full')
SHEET=[]
yf=np.arange(Q,dtype=np.float32); FE=np.clip(np.minimum(yf/200,(Q-1-yf)/200),0,1); FE=(FE*FE*(3-2*FE))[:,None,None]
yo=np.arange(H,dtype=np.float32); FO=(.62-.42*np.clip(np.maximum((Y0+60-yo)/320,(yo-(H-Y0-60))/320),0,1))[:,None,None]
def plein(a):
    """image Q de haut -> plein écran : le haut et le bas se fondent dans leur propre flou"""
    p=cv2.copyMakeBorder(a,Y0,Y0,0,0,cv2.BORDER_REFLECT); p=cv2.GaussianBlur(cv2.resize(p,(W//8,H//8),interpolation=cv2.INTER_AREA),(0,0),9); p=cv2.resize(p,(W,H),interpolation=cv2.INTER_CUBIC)*FO
    p[Y0:Y0+Q]=p[Y0:Y0+Q]*(1-FE)+a*FE; return p

RG=range(PA*NF//4,(PA+1)*NF//4) if MODE=='full' else ([i for i in range(NF)][PA::2][::6] if MODE=='prev' else [int(x) for x in MODE.split(',')][PA::2])
for i in RG:
    t=i/FPS; s=ft[i]; u=t-s[0]; fr=np.zeros((H,W,3),np.uint8); blk=s[2]=="black"
    if not blk: a,PM=content(s,u,t); a=trans(a,t,s,PM)
    R=np.zeros((H,W,3),np.float32); PC=np.zeros((H,W),np.float32)
    if not blk:
        if s[2]=="face" and any(q_[0]-1e-6<=t<q_[1]-1e-6 and q_[2]=="F" for q_ in texts): a=a*GR
        R=plein(np.clip(a,0,255).astype(np.float32)[:,X0:X0+W])
        if s[2]=="face": PC[Y0:Y0+Q]=PM[:,X0:X0+W]
        R=R+gr[i%6]*(.55 if s[2]=="face" else .8)
    bw_=[q_[0] for a0,a1,its in texts_ if a0-1e-6<=t<a1-1e-6 for q_ in its if q_[2] in 'BO' and q_[0]<=t]
    if bw_ and s[2] in('img','vid'): R=R*(1-.20*min(1,(t-bw_[0])/.2))
    for a0,a1,its in LT:
        if not a0-1e-6<=t<a1-1e-6: continue
        for tb,w,wx,wy,ro,beh in sorted(its,key=lambda q:q[4]=="s"):
            if t<tb-1/60: continue
            n_=(t-tb+1/FPS)*FPS; big=ro!="s"; e=1. if t<.12 else min(1,n_/(7 if big else 4)); e=1-(1-e)**3; ex=min(1,(a1-t)*FPS/2.5); h,ww=w.shape
            z=1+(.10*(1-e) if big else 0)+.022*min(1.6,max(0,t-tb)); cx_=wx+ww/2; cy_=wy+h*.62; oy=(1-e)*(26 if big else 16)
            if beh: cx_=wx
            if big and e<.99: pr=np.clip((e*1.35-np.linspace(0,1,ww,dtype=np.float32)*1.0)/.35,0,1)[None]; w=cv2.GaussianBlur(w*pr,(0,0),.3+(1-e)*7)
            elif e<.99: w=cv2.GaussianBlur(w,(0,0),.3+(1-e)*5)
            pad=14; M_=np.float32([[z,0,wx-cx_+0],[0,z,0]]); x_0=cx_+(wx-cx_)*z; y_0=cy_+(wy-cy_)*z+oy; xx0=int(np.floor(x_0))-pad; yy0=int(np.floor(y_0))-pad
            w=cv2.warpAffine(w,np.float32([[z,0,x_0-xx0],[0,z,y_0-yy0]]),(int(ww*z)+2*pad+2,int(h*z)+2*pad+2),flags=cv2.INTER_LINEAR); h,ww=w.shape; e=min(1,e*1.15)*ex
            sy=max(0,-yy0); sx=max(0,-xx0); ye=min(H,yy0+h); xe=min(W,xx0+ww); al=w[sy:ye-yy0,sx:xe-xx0]*e; y1=max(0,yy0); x1=max(0,xx0)
            if al.size==0: continue
            if beh and s[2]=="face": al=al*(1-PC[y1:ye,x1:xe])
            r0=R[y1:ye,x1:xe]
            if ro=="s":
                sd=cv2.GaussianBlur(al,(0,0),7)*.42; r0=r0*(1-sd[...,None]); c=np.array((255,255,255),np.float32)
            else:
                sd=cv2.GaussianBlur(al,(0,0),16)*.30; r0=r0*(1-sd[...,None]); c=ink(r0,ro,x1-xx0,xe-x1,ww,t); al=al*.96
            R[y1:ye,x1:xe]=r0*(1-al[...,None])+c*al[...,None]
    if not blk: R[196:256]=np.maximum(R[196:256],cr)
    fr=np.clip(R,0,255).astype(np.uint8)
    P.stdin.write(fr.tobytes()) if MODE=='full' else SHEET.append((i,cv2.resize(fr,(180,320) if MODE=='prev' else (540,960),interpolation=cv2.INTER_AREA)))
P.stdin.close(); P.wait()
if MODE!='full': np.savez(f'sh{v}_{PA}.npz',i=[x[0] for x in SHEET],m=[x[1] for x in SHEET])
print(v,NF,"images",len(shots),"plans")
