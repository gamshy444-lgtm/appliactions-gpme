#!/bin/bash
# ./qa.sh ep03 it2 1.2 5.0 ...  -> ../ep03/qa_it2.jpg (planche de stills, 1 seul navigateur)
set -e; EP=$1; IT=$2; shift 2; cd "$(dirname "$0")"; D=../$EP
python3 assemble.py >/dev/null; python3 build_ep.py $D > $D/build.log
rm -rf $D/stills; EP=$EP PORT=${PORT:-8790} node render.js stills "$@" > $D/qa.log 2>&1
python3 - "$D" "$IT" "$@" <<'PY'
import sys, subprocess
D, IT, ts = sys.argv[1], sys.argv[2], sys.argv[3:]
ins = sum([["-i", f"{D}/stills/t{t}.jpg"] for t in ts], [])
n = len(ts); cols = 4 if n > 4 else n; rows = (n + cols - 1) // cols
f = "".join(f"[{i}:v]scale=400:-1[v{i}];" for i in range(n))
pad = "".join(f"[v{i}]" for i in range(n))
lay = "|".join(f"{(i%cols)*400}_{(i//cols)*711}" for i in range(n))
subprocess.run(["ffmpeg","-v","error","-y",*ins,"-filter_complex",f+pad+f"xstack=inputs={n}:layout={lay}:fill=black",f"{D}/qa_{IT}.jpg"],check=True)
print("ok", f"{D}/qa_{IT}.jpg")
PY
