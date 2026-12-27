import cv2,numpy as np
Q=944
def smooth(x,a,b): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
def etalon(o,h,M,cl,look,flou=7):
    """o = image source agrandie, h = image restaurée, M = lui (0-1), cl = vêtement (0-1), en BGR 0-255"""
    a=o.astype(np.float32)*.42+h.astype(np.float32)*.58
    # contours : on retire le halo d'accentuation de l'enregistrement, puis un piqué très fin
    b=cv2.GaussianBlur(a,(0,0),1.1); a=b+(a-b)*.85+(b-cv2.GaussianBlur(a,(0,0),3.2))*.10
    # profondeur de champ : le décor passe dans le flou, il cache la compression
    m=cv2.GaussianBlur(np.clip(M,0,1),(0,0),2.5)[...,None]; w=cv2.GaussianBlur(np.clip(M,0,1),(0,0),flou)[...,None]
    bg=cv2.GaussianBlur(a*(1-m),(0,0),flou)/(cv2.GaussianBlur((1-m)[...,0],(0,0),flou)[...,None]+1e-3); a=a*m+bg*(1-m)
    x=np.clip(a/255,0,1); L=(x*np.array([.0722,.7152,.2126],np.float32)).sum(2,keepdims=True)
    # lumière : ombres ouvertes, hautes lumières douces
    N=L**.94*1.03; N=N*(1-.08*N)+.010; N=N*(1-.20*cl*smooth(L,.25,.8)); N=N*(1-.22*(1-m)); x=x*(N/(L+1e-3)).clip(0,2.6); L=N
    # couleur : peau naturelle, chemise calmée, décor presque neutre
    sat=.93*np.ones_like(L); sat=sat*(1-m*0)-(1-m)*.45-cl*dict(nat=.30,froid=.52,nb=0)[look]; 
    if look=="nb": sat=sat*0
    x=L+(x-L)*np.clip(sat,0,1.2)
    if look!="nb":
        sh=1-smooth(L,0,.35); hi=smooth(L,.45,.95); t=np.array(dict(nat=(.012,.004,-.004),froid=(.030,.012,-.012))[look],np.float32); x=x+sh*t+hi*np.array((-.022,-.002,.014),np.float32)
    else: x=x*np.array((1.02,1.,.985),np.float32)
    # lueur douce autour des reflets, comme un objectif
    g=cv2.GaussianBlur(np.clip(x-.55,0,1),(0,0),16); x=1-(1-np.clip(x,0,1))*(1-g*.35)
    return np.clip(x*255,0,255)
