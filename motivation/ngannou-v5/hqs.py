import plan,cv2,numpy as np,onnxruntime as o,os
so=o.SessionOptions(); so.intra_op_num_threads=2; S=o.InferenceSession("../esr/g.onnx",so,providers=["CPUExecutionProvider"])
for p in sorted({s[3][0] for s in plan.build(1)[0] if s[2]=="img"}):
    if os.path.exists("hq/"+os.path.basename(p)): continue
    a=cv2.imread(p); h,w=a.shape[:2]; k=min(1,512/min(h,w)); b=cv2.resize(a,None,fx=k,fy=k,interpolation=cv2.INTER_AREA); y=S.run(None,{"x":b[:,:,::-1].transpose(2,0,1)[None].astype(np.float32)/255})[0][0]; y=(y.transpose(1,2,0)[:,:,::-1].clip(0,1)*255).astype(np.uint8); W,H=int(w*1600/min(h,w)),int(h*1600/min(h,w)); cv2.imwrite("hq/"+os.path.basename(p),cv2.addWeighted(cv2.resize(y,(W,H),interpolation=cv2.INTER_AREA),.55,cv2.resize(a,(W,H),interpolation=cv2.INTER_CUBIC),.45,0),[1,95]); print(p,w,h,flush=True)
