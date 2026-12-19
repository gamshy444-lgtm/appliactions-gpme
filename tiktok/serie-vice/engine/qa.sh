#!/bin/bash
# ./qa.sh ep01 it3 -> planche : plein pied face + dos + gros plans visages de tout le casting
EP=$1; N=$2; cd "$(dirname "$0")"; python3 assemble.py >/dev/null
for v in full back; do EP=$EP PORT=8791 node render.js lineup $v ${N}_$v.jpg 0 >/dev/null; done
for i in 0 1 2; do EP=$EP PORT=8791 node render.js lineup face ${N}_f$i.jpg $i >/dev/null; done
cd ../$EP/qa && ffmpeg -v error -y -i ${N}_full.jpg -i ${N}_back.jpg -i ${N}_f0.jpg -i ${N}_f1.jpg -i ${N}_f2.jpg -filter_complex "[0][1]hstack=2,scale=1080:960[a];[2][3][4]hstack=3,scale=1080:640[b];[a][b]vstack=2" ${N}_planche.jpg && echo ok
