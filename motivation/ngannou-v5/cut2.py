import plan,cv2,numpy as np,onnxruntime as o,os
ss=o.InferenceSession("isnet.onnx",providers=["CPUExecutionProvider"]); n=ss.get_inputs()[0].name; sh=[]
for p in dict.fromkeys(s[3][0] for s in plan.build(1)[0] if s[2]=="img"):
    b=os.path.basename(p); a=cv2.imread("hq/"+b); f="cut/"+b[:-4]+".png"
    if not os.path.exists(f):
        x=cv2.resize(a,(1024,1024))[:,:,::-1].astype(np.float32)/255-.5; m=ss.run(None,{n:x.transpose(2,0,1)[None]})[0][0,0]; m=(m-m.min())/(m.max()-m.min()+1e-6); cv2.imwrite(f,(cv2.resize(m,(a.shape[1],a.shape[0]))*255).astype(np.uint8))
    h=440; k=cv2.resize(a,(int(a.shape[1]*h/a.shape[0]),h)); m=cv2.resize(cv2.imread(f,0),(k.shape[1],h)); cv2.putText(k,b[:6],(5,24),0,.7,(0,255,255),2); sh.append(cv2.copyMakeBorder(np.vstack([k,cv2.merge([m]*3)//2+k//4]),0,0,0,max(0,790-k.shape[1]),0)[:,:790])
while len(sh)%5: sh.append(sh[0]*0)
cv2.imwrite("st.jpg",cv2.resize(np.vstack([np.hstack(sh[i:i+5]) for i in range(0,len(sh),5)]),None,fx=.5,fy=.5))
