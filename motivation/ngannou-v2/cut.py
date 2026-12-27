import onnxruntime as ort,cv2,numpy as np,plan,os
os.makedirs("cut",exist_ok=True); ss=ort.InferenceSession("isnet.onnx",providers=["CPUExecutionProvider"]); n=ss.get_inputs()[0].name
P=sorted({s[3][0] for v in(1,2) for s in plan.build(v)[0] if s[2]=="img"}); sh=[]
for p in P:
    a=cv2.imread(p); h,w=a.shape[:2]; k=1600/max(h,w); a=cv2.resize(a,None,fx=min(1,k),fy=min(1,k),interpolation=cv2.INTER_AREA)
    x=cv2.resize(a,(1024,1024))[:,:,::-1].astype(np.float32)/255-.5; m=ss.run(None,{n:x.transpose(2,0,1)[None]})[0][0,0]; m=(m-m.min())/(m.max()-m.min()+1e-6); m=cv2.resize(m,(a.shape[1],a.shape[0]))
    cv2.imwrite("cut/"+os.path.basename(p)[:-4]+".png",(m*255).astype(np.uint8)); c=(a*(.15+.85*m[...,None])).astype(np.uint8); sh.append(cv2.resize(c,(300,300)))
while len(sh)%5: sh.append(sh[0]*0)
cv2.imwrite("cut.jpg",np.vstack([np.hstack(sh[i:i+5]) for i in range(0,len(sh),5)])); print(len(P))
