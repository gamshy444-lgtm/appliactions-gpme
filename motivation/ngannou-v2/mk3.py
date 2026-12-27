import plan,sys,cv2,numpy as np,mediapipe as mp
from mediapipe.tasks import python as P; from mediapipe.tasks.python import vision as V
W=int(sys.argv[1]); need=set()
for v in(1,2):
    sh,_,_,m=plan.build(v)
    for i in range(int(m["T"]*30)):
        s=next(x for x in sh if x[0]-1e-6<=i/30<x[1]-1e-6 or x is sh[-1])
        if s[2]=="face" and s[3][0]!="t": need.add(int(round((s[3][1]+(i/30-s[0])*s[3][2])*60)))
L=sorted(need); n=len(L); need=set(L[W*n//3:(W+1)*n//3])
S=V.ImageSegmenter.create_from_options(V.ImageSegmenterOptions(base_options=P.BaseOptions(model_asset_path="../ty/seg.tflite"),output_confidence_masks=True))
c=cv2.VideoCapture("../n/cfr.mp4"); M=[];K=[];I=[];i=0;mx=max(need)
while i<=mx:
    c.grab()
    if i in need:
        f=c.retrieve()[1][:,300:684]; r=S.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(f[:,:,::-1]))); k=[np.squeeze(z.numpy_view()) for z in r.confidence_masks]
        def full(b): z=np.zeros((384,848),np.uint8); z[:,300:684]=cv2.GaussianBlur((np.clip(b,0,1)*255).astype(np.uint8),(0,0),1.2); z[:,684:]=z[:,683:684]; return z
        M.append(full((1-k[0]-.35)/.3)); K.append(full(k[4]+k[5])); I.append(i)
    i+=1
np.savez(f"mc{W}.npz",i=np.array(I),m=np.array(M),k=np.array(K)); print(len(I),"ok")
