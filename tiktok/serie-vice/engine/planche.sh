#!/bin/bash
# ./planche.sh ep15 nom t1 t2 …  -> ../ep15/qa_nom.jpg (3 navigateurs en parallèle)
EP=$1; N=$2; shift 2; cd "$(dirname "$0")"; D=../$EP; T=("$@"); python3 assemble.py >/dev/null; python3 build_ep.py $D > $D/build.log; grep "!" $D/build.log | grep introuvable; rm -rf $D/stills
for k in 0 1 2; do L=(); for ((i=k;i<${#T[@]};i+=3)); do L+=(${T[$i]}); done; [ ${#L[@]} -gt 0 ] && EP=$EP PORT=$((8790+k)) node render.js stills "${L[@]}" > $D/qa.log 2>&1 & done; wait
python3 - "$D" "$N" "${T[@]}" <<'P'
import sys, subprocess; D, N, *t = sys.argv[1:]; n = len(t); c = min(6, n)
subprocess.run(["ffmpeg","-v","error","-filter_complex_threads","1","-y",*sum([["-i",f"{D}/stills/t{x}.jpg"] for x in t],[]),"-filter_complex","".join(f"[{i}:v]scale=300:-1[v{i}];" for i in range(n))+"".join(f"[v{i}]" for i in range(n))+f"xstack=inputs={n}:fill=black:layout="+"|".join(f"{i%c*300}_{i//c*533}" for i in range(n)),f"{D}/qa_{N}.jpg"],check=True)
P
rm -rf $D/stills
