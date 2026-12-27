import cv2,numpy as np
def smooth(x,a,b): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
def etalon(o,h,M,cl,look='froid'):
    """o = image source agrandie, h = image restaurée, M = lui (0-1), cl = vêtement (0-1), en BGR 0-255"""
    a=o.astype(np.float32)*.30+h.astype(np.float32)*.70
    # contours : on retire le halo d'accentuation de l'enregistrement, puis un piqué très fin
    b=cv2.GaussianBlur(a,(0,0),1.1); a=a+(a-cv2.GaussianBlur(a,(0,0),2.6))*.45
    m=np.clip(M,0,1)[...,None]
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
    return np.clip(x*255,0,255)
