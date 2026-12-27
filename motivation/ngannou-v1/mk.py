import plan,cv2,numpy as np,mediapipe as mp
from mediapipe.tasks import python as P; from mediapipe.tasks.python import vision as V
need=set()
for v in(1,2):
    sh,_,_,m=plan.build(v)
    for i in range(int(m["T"]*30)):
        s=next(x for x in sh if x[0]-1e-6<=i/30<x[1]-1e-6 or x is sh[-1])
        if s[2]=="face": need.add(int(round((s[3][1]+(i/30-s[0])*s[3][2])*60)))
S=V.ImageSegmenter.create_from_options(V.ImageSegmenterOptions(base_options=P.BaseOptions(model_asset_path="../ty/seg.tflite"),output_confidence_masks=True))
c=cv2.VideoCapture("../n/cfr.mp4"); M=[];I=[];i=0;mx=max(need)
while i<=mx:
    ok=c.grab()
    if i in need:
        f=c.retrieve()[1][:,236:620]; r=S.segment(mp.Image(image_format=mp.ImageFormat.SRGB,data=np.ascontiguousarray(f[:,:,::-1]))); b=1-np.squeeze(r.confidence_masks[0].numpy_view()); b=np.clip((b-.35)/.3,0,1)
        full=np.zeros((384,848),np.uint8); full[:,236:620]=cv2.GaussianBlur((b*255).astype(np.uint8),(0,0),1.2); M.append(full); I.append(i)
    i+=1
np.savez("mask.npz",i=np.array(I),m=np.array(M)); print(len(I),"masques")
