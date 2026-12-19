#!/bin/bash
# ./render_ep.sh ep01  -> ep01/ep01_final.mp4 (4 morceaux en parallèle + son)
set -e; EP=$1; cd "$(dirname "$0")"; D=../$EP
python3 assemble.py >/dev/null; python3 build_ep.py $D > $D/build.log
T=$(python3 -c "import json;print(json.load(open('$D/timeline.json'))['total'])")
Q=$(python3 -c "print($T/4)")
for i in 0 1 2 3; do a=$(python3 -c "print(round($Q*$i,3))"); b=$(python3 -c "print(round($Q*($i+1),3))")
  EP=$EP PORT=$((${PB:-8770}+i)) node render.js video $a $b part$i.mp4 > $D/part$i.log 2>&1 & done
wait
(cd $D && printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > parts.txt && ffmpeg -v error -y -f concat -safe 0 -i parts.txt -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart ${EP}_final.mp4 && rm part?.mp4)
echo FINI $D/${EP}_final.mp4
