import sys,plan,cv2,numpy as np,subprocess,onnxruntime as o,os
W=int(sys.argv[1]); so=o.SessionOptions(); so.intra_op_num_threads=2; S=o.InferenceSession("../esr/g.onnx",so,providers=["CPUExecutionProvider"]); Q=944
def up(a,out,n):
    a=cv2.resize(a,(n,n),interpolation=cv2.INTER_AREA if a.shape[0]>n else cv2.INTER_CUBIC); y=S.run(None,{"x":a[:,:,::-1].transpose(2,0,1)[None].astype(np.float32)/255})[0][0]; return cv2.resize((y.transpose(1,2,0)[:,:,::-1].clip(0,1)*255).astype(np.uint8),(out,out),interpolation=cv2.INTER_AREA)
sh,_,_,m=plan.build(1); CR=dict(t=(236,0,384),c=(306,0,376),cc=(350,14,296))
if W==0:
    need={}
    for i in range(int(m["T"]*30)):
        s=next(x for x in sh if x[0]-1e-6<=i/30<x[1]-1e-6 or x is sh[-1])
        if s[2]=="face": need.setdefault(int(round((s[3][1]+(i/30-s[0])*s[3][2])*60)),set()).add(s[3][0])
    print(len(need),flush=True); c=cv2.VideoCapture("../n/cfr.mp4"); i=0
    while i<=max(need):
        c.grab()
        if i in need:
            f=c.retrieve()[1]
            for k in need[i]:
                if not os.path.exists(f"hd/f{k}_{i}.jpg"): x,y,z=CR[k]; cv2.imwrite(f"hd/f{k}_{i}.jpg",up(f[y:y+z,x:x+z],1040,min(z,256)),[1,94])
        i+=1
else:
    for s in sh:
        if s[2]!="vid": continue
        _,n,t0,f,z,sp=s[3]; d=(s[1]-s[0])*sp+.3; src=f"../yv/mp/{plan.VS[n]['h']}.mp4"; c=cv2.VideoCapture(src); w0,h0=int(c.get(3)),int(c.get(4)); cc=int(min(w0,h0)*z*.97)//2*2; x=int(np.clip(f[0]*w0-cc/2,0,w0-cc)); y=int(np.clip(f[1]*h0-cc/2,0,h0-cc))
        if os.path.exists(f"hd/{n}_{t0}.npy"): continue
        B_=.4 if n=='afrique21' else .75
        raw=subprocess.run(f"ffmpeg -loglevel error -ss {t0} -t {d} -i {src} -an -vf crop={cc}:{cc}:{x}:{y},hqdn3d=3:3:5:5,fps={30/sp} -pix_fmt bgr24 -f rawvideo -".split(),capture_output=True).stdout
        A=np.frombuffer(raw,np.uint8).reshape(-1,cc,cc,3); np.save(f"hd/{n}_{t0}.npy",np.array([cv2.addWeighted(up(a,Q,min(cc,240)),B_,cv2.resize(a,(Q,Q),interpolation=cv2.INTER_CUBIC),1-B_,0) for a in A])); print(n,cc,len(A),flush=True)
print("FINI",flush=True)
