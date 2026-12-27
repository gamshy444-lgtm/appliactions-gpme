import sys,sherpa_onnx as so,librosa,plan
D="../tag/m2/sherpa-onnx-whisper-base/base-"; r=so.OfflineRecognizer.from_whisper(encoder=D+"encoder.int8.onnx",decoder=D+"decoder.int8.onnx",tokens=D+"tokens.txt",language="fr",num_threads=1)
a,sr=librosa.load(f"fin_{sys.argv[1]}.wav",sr=16000)
for x,e,o in plan.build(1)[2]: s=r.create_stream(); s.accept_waveform(sr,a[int(o*sr):int((o+e-x+.1)*sr)]); r.decode_stream(s); print(sys.argv[1],round(o,1),s.result.text)
