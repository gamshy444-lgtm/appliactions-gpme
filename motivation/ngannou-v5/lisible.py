"""contraste et position de chaque mot dans la vidéo finale"""
import sys,numpy as np,cv2
f=sys.argv[1]; q=open("img8.py").read(); q=q[:q.index("ft=[next(")]; sys.argv=["x","0","0"]; exec(q)
v=cv2.VideoCapture(f); lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4); out=[];hors=[];dur=[]
for a0,a1,its in LT:
    tl=max(x[0] for x in its); i=min(int((max(tl+.25,a1-.12))*30),int(a1*30)-1); v.set(1,i); x=v.read()[1][:,:,::-1]/255.; Y=lin(x)@np.array([.2126,.7152,.0722])
    for tb,w,wx,wy,ro,_ in its:
        m=np.zeros((H,W),np.float32); h,ww=w.shape; X,Yy=int(wx),int(wy); ys,xs=np.where(w>.9); ys=ys+Yy; xs=xs+X; k=(ys>=0)&(ys<H)&(xs>=0)&(xs<W); m[ys[k],xs[k]]=1
        if not k.any(): continue
        ring=cv2.dilate(m,np.ones((41,41)))-cv2.dilate(m,np.ones((15,15))); a,b=np.median(Y[m>0]),np.median(Y[ring>0]); c=(max(a,b)+.05)/(min(a,b)+.05); out.append((round(float(c),1),round(i/30,2),ro))
        if xs.min()<50 or xs.max()>960 or ys.min()<130 or ys.max()>1520: hors.append((round(i/30,2),int(xs.min()),int(xs.max()),int(ys.max())))
    dur.append(a1-its[-1][0])
out.sort(); print("contraste min",out[:8],"médian",np.median([o[0] for o in out]),"part>=3",round(np.mean([o[0]>=3 for o in out]),2)); print("hors zone",hors,"| lecture min",round(min(dur),2),"mots",len(out))
