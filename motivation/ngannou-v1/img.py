import sys,subprocess,numpy as np,cv2,plan
from PIL import Image,ImageDraw,ImageFont,ImageFilter
v=int(sys.argv[1]); shots,texts,voice,m=plan.build(v); W,H,Q=1080,1920,944; X0=(W-Q)//2; Y0=(H-Q)//2; FPS=30; NF=int(m["T"]*FPS)
FB="../as/tiktok/la-cite-balance-ep1/build/fonts/Montserrat.ttf"; FS="../as/InstrumentSerif-Italic.ttf"
COL=dict(c=(244,239,230),f=(255,90,31),y=(255,184,0))
mask=Image.new("L",(Q*2,Q*2),0); ImageDraw.Draw(mask).rounded_rectangle((0,0,Q*2-1,Q*2-1),108,fill=255); mask=np.asarray(mask.resize((Q,Q),Image.LANCZOS),np.float32)[...,None]/255
yy,xx=np.mgrid[0:Q,0:Q]/Q-.5; vig=(1-.75*np.clip((xx**2+yy**2)-.10,0,1))[...,None].astype(np.float32)
rng=np.random.default_rng(1); gr=[rng.normal(0,5,(Q,Q,1)).astype(np.float32) for _ in range(6)]
GR=(1-.55*np.clip((np.mgrid[0:Q,0:Q][0]/Q-.5)/.32,0,1))[...,None].astype(np.float32)
def grade(b,face=False):
    f=b.astype(np.float32); g=f.mean(2,keepdims=True); s=.86 if face else 0.; f=g+(f-g)*s; x=np.clip(f/255,0,1); x=x*x*(3-2*x)*.45+x*.55; x=x*(1.12 if face else .84); x=x*(np.array([.93,1.,1.05],np.float32) if face else 1.); return np.clip(x*255,0,255)
def srcf(times):
    need=sorted({int(round(t*60)) for t in times}); out={}; 
    cap2=cv2.VideoCapture("../n/cfr.mp4"); i=0; mx=need[-1]; s=set(need)
    while i<=mx:
        ok=cap2.grab()
        if not ok: break
        if i in s: out[i]=cap2.retrieve()[1]
        i+=1
    return out
CR=dict(t=(236,0,384),c=(306,0,376),cc=(350,14,296))
ft=[]
for i in range(NF):
    t=i/FPS
    s=next(x for x in shots if x[0]-1e-6<=t<x[1]-1e-6 or x is shots[-1]); ft.append(s)
tm={i:s[3][1]+(i/FPS-s[0])*s[3][2] for i,s in enumerate(ft) if s[2]=="face"}
SF=srcf(tm.values()); IM={}
def still(p,f):
    if p not in IM:
        a=cv2.imread(p); h,w=a.shape[:2]; c=int(min(h,w)*.96); x=int(np.clip(f[0]*w-c/2,0,w-c)); y=int(np.clip(f[1]*h-c/2,0,h-c)); a=cv2.resize(a[y:y+c,x:x+c],(int(Q*1.12),)*2,interpolation=cv2.INTER_LANCZOS4); IM[p]=grade(a)
    return IM[p]
def zoom(a,z):
    n=a.shape[0]; c=Q and n/z*(1 if n==Q else Q*1.12/n); M=np.float32([[Q/c,0,Q/2-n/2*Q/c],[0,Q/c,Q/2-n/2*Q/c]]); return cv2.warpAffine(a,M,(Q,Q),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
VF={}
for s in shots:
    if s[2]=="vid":
        _,n,t0,f,z,sp=s[3]; d=(s[1]-s[0])*sp+.3; src=f"../yv/mp/{plan.VS[n]['h']}.mp4"
        c=cv2.VideoCapture(src); w0,h0=int(c.get(3)),int(c.get(4)); cc=int(min(w0,h0)*z*.97)//2*2; x=int(np.clip(f[0]*w0-cc/2,0,w0-cc)); y=int(np.clip(f[1]*h0-cc/2,0,h0-cc))
        raw=subprocess.run(f"ffmpeg -loglevel error -ss {t0} -t {d} -i {src} -an -vf crop={cc}:{cc}:{x}:{y},hqdn3d=3:3:4:4,fps={30/sp},scale={Q}:{Q}:flags=lanczos,unsharp=7:7:0.7 -pix_fmt bgr24 -f rawvideo -".split(),capture_output=True).stdout
        VF[s[0]]=np.frombuffer(raw,np.uint8).reshape(-1,Q,Q,3); assert len(VF[s[0]])>=(s[1]-s[0])*30-1,(n,len(VF[s[0]]))
TC={}
FI="/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"
OR=np.array((26,84,255),np.float32); GO=np.array((40,190,255),np.float32)
def word(tx,sz,tr):
    k=(tx,sz)
    if k in TC: return TC[k]
    F=ImageFont.truetype(FI,sz); x=0; pos=[]
    for n,ch in enumerate(tx):
        pos.append(x); x+=(F.getlength(tx[n:n+2])-F.getlength(tx[n+1:n+2]) if n+1<len(tx) else F.getlength(ch))+tr*sz
    a=Image.new("L",(int(x-tr*sz)+24,int(sz*1.35)),0)
    for ch,px in zip(tx,pos):
        g=Image.new("L",a.size,0); ImageDraw.Draw(g).text((12+px,int(sz*1.02)),ch,font=F,fill=255,anchor="ls"); a=Image.fromarray(np.maximum(np.asarray(a),np.asarray(g)))
    TC[k]=np.asarray(a,np.float32)/255; return TC[k]
def layout(pos,its):
    B=next((x for x in its if x[2] in "BO"),None); out=[]; mw=dict(L=565,C=880,F=850)[pos]
    if B:
        sz=330
        while word(B[1],sz,-.065).shape[1]>mw: sz-=6
        bw=word(B[1],sz,-.065); 
    else: sz=0; bw=np.zeros((1,560))
    ss=96 if pos!="L" else 88; cy=dict(L=.40,C=.50,F=.80)[pos]*Q; bx=dict(L=20,C=(Q-bw.shape[1])/2,F=(Q-bw.shape[1])/2)[pos]
    base=cy+(sz*.36 if B else ss*.36)
    pre=[x for x in its if x[2]=="s" and (not B or its.index(x)<its.index(B))]; post=[x for x in its if x[2]=="s" and x not in pre]
    if B: out.append((B[0],bw,bx,base-sz*1.02,B[2],pos=="L"))
    for grp,after in((pre,0),(post,1)):
        if not grp: continue
        ws=[word(x[1],ss,-.05) for x in grp]; tot=sum(w.shape[1] for w in ws)+ss*.02*(len(ws)-1)
        if not B: x0=(Q-tot)/2 if pos!="L" else bx; by=base
        elif after: x0=min(bx+bw.shape[1]-tot*.96,Q-tot-26); by=base+ss*.80
        else: x0=bx+14; by=base-sz*(.66 if sz>230 else .80)
        if pos=="L" and after: x0=bx+14
        for x,w in zip(grp,ws): out.append((x[0],w,x0,by-ss*1.02,"s",False)); x0+=w.shape[1]+ss*.02
    return out
LT=[(a,b,layout(c,d)) for a,b,c,d in texts]
MK=np.load("mask.npz"); MI={int(k):n for n,k in enumerate(MK["i"])}; MM=MK["m"]
cr=Image.new("L",(W,60),0); ImageDraw.Draw(cr).text((W/2,30),"Francis Ngannou · interview RMC Sport",font=ImageFont.truetype("/usr/share/fonts/opentype/inter/Inter-Medium.otf",27),fill=120,anchor="mm"); cr=np.repeat(np.asarray(cr)[...,None],3,2)
P=subprocess.Popen(f"ffmpeg -loglevel error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -i fin{v}.wav -c:v libx264 -preset veryfast -crf 20 -threads 2 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart out{v}.mp4".split(),stdin=subprocess.PIPE)
for i in range(NF):
    t=i/FPS; s=ft[i]; u=t-s[0]; fr=np.zeros((H,W,3),np.uint8); blk=s[2]=="black"
    if s[2]=="face":
        a=SF[int(round(tm[i]*60))]; x,y,c=CR[s[3][0]]; a=cv2.resize(a[y:y+c,x:x+c],(Q,Q),interpolation=cv2.INTER_CUBIC); a=cv2.addWeighted(a,1.5,cv2.GaussianBlur(a,(0,0),3),-.5,0); a=grade(a,True)
        z=1+.03*min(u,2)+(.2*max(0,1-t/.6)**3 if t<.6 else 0)+(.12*max(0,1-u/.35)**3 if abs(s[0]-m["champ"])<1e-6 else 0); a=zoom(a,z)
        pm=MM[MI[int(round(tm[i]*60))]].astype(np.float32)/255; PM=np.clip(zoom(cv2.resize(pm[y:y+c,x:x+c],(Q,Q),interpolation=cv2.INTER_CUBIC),z),0,1)
    elif s[2]=="img":
        p,f,bu=s[3]; a=zoom(still(p,f),1+(.07*max(0,1-u/.15)**2 if bu else .04*u))
    elif s[2]=="vid":
        V=VF[s[0]]; a=grade(V[min(int(u*30+.01),len(V)-1)]); a=zoom(a,1+.03*u)
    if not blk:
        if s[2]=="face" and any(q[0]-1e-6<=t<q[1]-1e-6 and q[2]=="F" for q in texts): a=a*GR
        a=a*vig+gr[i%6]; fr[Y0:Y0+Q,X0:X0+Q]=np.clip(a*mask,0,255)
        fr[Y0+Q+26:Y0+Q+86]=np.maximum(fr[Y0+Q+26:Y0+Q+86],cr)
    R=fr[Y0:Y0+Q,X0:X0+Q].astype(np.float32)
    for a0,a1,its in LT:
        if not a0-1e-6<=t<a1-1e-6: continue
        for tb,w,wx,wy,ro,beh in sorted(its,key=lambda q:q[4]=="s"):
            if t<tb-1/60: continue
            e=1. if t<.12 else min(1,(t-tb+1/FPS)/(4/FPS)); e=1-(1-e)**3; yy0=int(wy+(1-e)*26); xx0=int(wx); h,ww=w.shape
            sy=max(0,-yy0); sx=max(0,-xx0); ye=min(Q,yy0+h); xe=min(Q,xx0+ww); al=w[sy:ye-yy0,sx:xe-xx0]*e; y1=max(0,yy0); x1=max(0,xx0)
            if al.size==0: continue
            if beh and s[2]=="face": al=al*(1-PM[y1:ye,x1:xe])
            r0=R[y1:ye,x1:xe]
            if ro=="s":
                sd=cv2.GaussianBlur(al,(0,0),9)*.55; r0=r0*(1-sd[...,None]); c=np.array((255,255,255),np.float32)
            else:
                l=r0.mean(2,keepdims=True)/255; c=np.clip((OR if ro=="B" else GO)*(.95+.22*l),0,255); al=al*.97
            R[y1:ye,x1:xe]=r0*(1-al[...,None])+c*al[...,None]
    fr[Y0:Y0+Q,X0:X0+Q]=np.clip(R*(1 if blk else mask),0,255)
    P.stdin.write(fr.tobytes())
P.stdin.close(); P.wait(); print(v,NF,"images",len(shots),"plans")
