import json
O="../oi/"; J=json.load(open(O+"cand.json")); M=json.load(open(O+"more.json")); P=json.load(open(O+"refpick.json"))
def im(w,k): return O+f"im/{J[w][k][1]}.jpg"
def mo(i): return O+f"ref/{M[str(i)][0]}.jpg"
def pk(w,i): return O+f"ref/{P[w][i][0]}.jpg"
S16=60/96/4
VS=json.load(open('../yv/sel.json'))
def vd(n,t,f=(.5,.5),z=1.,sp=1.): return ('vid',n,t,f,z,sp)
# segment: src in/out ; shots (src time, kind, value, focus xy, zoomcrop) ; texts (src time, text, style, colour)
F=("face",)
SEG={
"A":dict(a=9.79,b=14.0,shots=[(9.79,"face","t"),(11.10,vd("afrique21",50.5,(.47,.5),.9),0),(12.18,vd("sport21",47.0,(.5,.5)),0),(12.70,"face","c"),(13.36,im("Pencil",3),(.4,.5))],
  texts=[(9.79,"J'étais l'enfant","s","c"),(10.74,"qu'on devait","s","c"),(11.10,"à chaque fois","s","c"),(11.62,"CHASSER","b","f"),(12.18,"DE L'ÉCOLE","b","c"),(12.72,"parce qu'il n'avait","s","c"),(13.40,"PAS\nDE STYLO","b","y")]),
"B":dict(a=24.43,b=29.74,shots=[(24.43,"face","t"),(26.08,im("Alley",1),(.4,.5)),(27.34,vd("ecole9",2.4,(.6,.5)),0),(28.62,im("Shadow",1),(.42,.4))],
  texts=[(24.43,"PAS D'AMIS","b","c"),(26.10,"ni à la","s","c"),(26.72,"MAISON","b","c"),(27.36,"ni à","s","c"),(28.02,"L'ÉCOLE","b","c"),(28.64,"ni","s","c"),(28.92,"NULLE PART","b","y")]),
"C":dict(a=29.75,b=33.38,shots=[(29.75,"face","c"),(30.52,vd("marche30",2.0,(.5,.5),1.,1.6),0),(31.52,vd("train2",3.6,(.45,.5)),0),(32.50,im("Shadow",8),(.6,.45))],
  texts=[(29.75,"J'AI ESSAYÉ","b","c"),(30.54,"pendant très longtemps","s","c"),(31.54,"de me faire des amis","s","c"),(32.52,"DE M'INTÉGRER","b","c")]),
"D":dict(a=35.77,b=37.82,shots=[(35.77,"face","c"),(36.62,mo(111),(.62,.5)),(37.02,vd("sport25",6.4,(.5,.5),1.,1.5),0)],
  texts=[(35.77,"à chaque fois","s","c"),(36.62,"il fallait","s","c"),(37.02,"RECOMMENCER","b","f")]),
"E":dict(a=47.16,b=50.5,shots=[(47.16,im("Rain",7),(.4,.5)),(49.18,"face","c"),(49.94,vd("feu28",20.,(.42,.75),.75,.7),0)],
  texts=[(47.16,"j'ai accepté","s","c"),(48.14,"LA SITUATION","b","c"),(49.2,"et je n'ai","s","c"),(49.92,"PLUS ESSAYÉ","b","c")]),
"G":dict(a=55.72,b=57.965,shots=[(55.72,"black",None),(56.36,vd("mer8",53.0,(.78,.5)),0),(57.2,"face","t")],
  texts=[(55.74,"aujourd'hui","s","c"),(56.38,"ça me dérange pas","s","c"),(57.22,"D'ÊTRE","b","c"),(57.68,"SEUL.","b","y")]),
}

# groupes de texte : (debut source, position, [(moment, mot, role)])  s=petit blanc  B=gros couleur  O=gros or
GT={
"A":[(9.79,"L",[(9.79,"j'étais","s"),(9.79,"l'enfant","B"),(10.56,"~qu'on","s"),(10.74,"~devait","s")]),(11.10,(.50,.70),[(11.10,"~à","s"),(11.16,"~chaque","s"),(11.36,"fois","s"),(11.60,"chasser","B")]),(12.18,(.42,.66),[(12.18,"de","s"),(12.34,"l'école","B")]),(12.70,"F",[(12.70,"~parce","s"),(12.86,"~qu'il","s"),(13.02,"n'avait","s")]),(13.36,(.38,.36),[(13.38,"pas","s"),(13.50,"de","s"),(13.62,"stylo","B")])],
"B":[(24.43,"L",[(24.43,"pas","s"),(24.60,"d'amis","B")]),(26.08,(.42,.62),[(26.12,"ni","s"),(26.38,"à","s"),(26.54,"la","s"),(26.72,"maison","B")]),(27.34,(.40,.64),[(27.36,"ni","s"),(27.88,"à","s"),(28.04,"l'école","B")]),(28.62,(.56,.62),[(28.64,"ni","s"),(28.88,"nulle part","B")])],
"C":[(29.75,"F",[(29.75,"j'ai","s"),(29.97,"essayé","B")]),(30.52,(.44,.58),[(30.54,"~pendant","s"),(30.74,"très","s"),(30.92,"longtemps","B")]),(31.52,(.52,.74),[(31.52,"de","s"),(31.58,"me","s"),(31.70,"faire","s"),(31.90,"des amis","B")]),(32.50,(.46,.66),[(32.50,"de","s"),(32.64,"m'intégrer","B")])],
"D":[(35.77,"F",[(35.98,"~à","s"),(36.20,"~chaque","s"),(36.42,"fois","s")]),(36.62,(.50,.84),[(36.62,"il","s"),(36.74,"fallait","s"),(37.04,"recommencer","B")])],
"E":[(47.16,(.46,.50),[(47.36,"j'ai","s"),(47.58,"accepté","B"),(48.18,"~la","s"),(48.36,"~situation","s")]),(49.18,"F",[(49.22,"~et","s"),(49.44,"~je","s"),(49.62,"n'ai","s")]),(49.94,(.50,.60),[(49.94,"plus","s"),(50.18,"essayé","B")])],
"G":[(55.72,(.5,.5),[(55.84,"~aujourd'hui","s")]),(56.36,(.62,.56),[(56.36,"~ça","s"),(56.48,"~me","s"),(56.68,"dérange","s"),(57.0,"pas","B")]),(57.2,"L",[(57.22,"d'être","s"),(57.64,"seul.","B")])],
}
BURST=[(mo(2),2,(.5,.28)),(pk("Tyson",12),2,(.5,.48)),(vd("train12",28.),1,0),(pk("Rocky",4),2,(.5,.3)),(vd("feu17",7.,(.55,.6),.8),1,0),(mo(91),2,(.6,.4)),(mo(131),2,(.45,.4)),(vd("mer14",2.7,(.5,.5),.8),1,0),(mo(97),2,(.42,.45)),(mo(28),2,(.5,.6)),(vd("foule7",35.3),1,0),(mo(65),2,(.5,.4)),(pk("Serena",10),2,(.45,.3)),("FACE",2,None)]
def build(v):
    T=0.;shots=[];texts=[];voice=[];mk={}
    def seg(k,gap=0.):
        nonlocal T
        s=SEG[k];o=T-s["a"]; voice.append((s["a"],s["b"],T))
        sh=s["shots"]
        for i,x in enumerate(sh):
            e=sh[i+1][0] if i+1<len(sh) else s["b"]+gap
            if x[1]=="face": shots.append((x[0]+o,e+o,"face",(x[2],x[0],1.)))
            elif x[1]=="black": shots.append((x[0]+o,e+o,"black",None))
            elif x[1][0]=="vid": shots.append((x[0]+o,e+o,"vid",x[1]))
            else: shots.append((x[0]+o,e+o,"img",(x[1],x[2],0)))
        tx=GT[k]
        for i,x in enumerate(tx): texts.append((x[0]+o,(tx[i+1][0] if i+1<len(tx) else s["b"]+gap)+o,x[1],[(a+o,b,c) for a,b,c in x[2]]))
        T=s["b"]+gap+o
    def burst():
        nonlocal T
        mk["burst"]=T;h=[]
        for p,n,f in BURST:
            e=T+n*S16; h.append(T)
            shots.append((T,e,"face",("c",13.2,1.)) if p=="FACE" else (T,e,"vid",p) if p[0]=="vid" else (T,e,"img",(p,f,1))); T=e
        mk["hits"]=h; mk["bend"]=T
    def noburst(): mk["burst"]=mk["bend"]=T; mk["hits"]=[]
    if v==1: seg("A",.12);noburst();seg("B");seg("C")
    else: seg("B",.05);burst();seg("A",.12);seg("C")
    seg("D",.10);seg("E",7/30)
    mk["black"]=T; shots.append((T,T+1.0,"black",None)); T+=1.0; mk["ret"]=T
    seg("G",.5); mk["end"]=T
    b=60/96
    shots.append((T,T+1.5*b,"face",("c",53.05,.55))); shots.append((T+1.5*b,T+2.5*b,"img",("../ng/oc5.jpg",(.47,.27),0))); shots.append((T+2.5*b,T+3.75*b,"face",("cc",51.6,.45))); shots.append((T+3.75*b,T+5.5*b,"img",("../ng/douala2.jpg",(.5,.5),0))); shots.append((T+5.5*b,T+7.4*b,"face",("cc",51.6+3*b*.45+.15,.32)))
    texts+=[(T,T+1.5*b,"F",[(T,"~l'enfant","s"),(T+.22*b,"sans","s"),(T+.5*b,"stylo","B")]),(T+1.5*b,T+2.5*b,"F",[(T+1.5*b,"~est","s"),(T+1.8*b,"devenu","s")]),(T+2.5*b,T+7.4*b,"F",[(T+2.5*b,"champion","O"),(T+3.5*b,"du","s"),(T+3.75*b,"monde.","s")])]
    mk["champ"]=T+2.5*b; T+=7.4*b; mk["T"]=T
    return shots,texts,voice,mk
if __name__=="__main__":
    for v in(1,2):
        s,t,vo,m=build(v); print(v,len(s),"plans",{k:(round(x,2) if not isinstance(x,list) else len(x)) for k,x in m.items()})
