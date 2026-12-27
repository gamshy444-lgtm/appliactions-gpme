import sys,plan,cv2,numpy as np,onnxruntime as o,os
W=int(sys.argv[1]); so=o.SessionOptions(); so.intra_op_num_threads=2; S=o.InferenceSession("../esr/g.onnx",so,providers=["CPUExecutionProvider"])
sh,_,_,m=plan.build(1); CR=dict(t=(236,0,384),c=(306,0,376),cc=(306,0,376)); need=[]
for i in range(int(m["T"]*30)):
    s=next(x for x in sh if x[0]-1e-6<=i/30<x[1]-1e-6 or x is sh[-1])
    if s[2]=="face": q=(int(round((s[3][1]+(i/30-s[0])*s[3][2])*60)),s[3][0]); need.append(q) if q not in need else 0
need=sorted(need); mine=[q for n,q in enumerate(need) if n%2==W and not os.path.exists(f"hd3/f{q[1]}_{q[0]}.jpg")]; print(len(need),len(mine),flush=True); D={}
for k,c in mine: D.setdefault(k,[]).append(c)
v=cv2.VideoCapture("../n/cfr.mp4"); i=0
while D and i<=max(D):
    v.grab()
    if i in D:
        f=v.retrieve()[1]
        for k in D[i]:
            x,y,z=CR[k]; a=f[y:y+z,x:x+z]; b=cv2.bilateralFilter(a,5,9,3); r=S.run(None,{"x":b[:,:,::-1].transpose(2,0,1)[None].astype(np.float32)/255})[0][0]; r=(r.transpose(1,2,0)[:,:,::-1].clip(0,1)*255).astype(np.uint8); cv2.imwrite(f"hd3/f{k}_{i}.jpg",cv2.resize(r,(1400,1400),interpolation=cv2.INTER_AREA),[1,95])
    i+=1
print("FINI",flush=True)
