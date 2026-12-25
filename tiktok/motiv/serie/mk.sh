#!/bin/bash
# usage: mk.sh NN [voice|stills|video]  — builds episode NN from SCRIPTS.md + epNN/ep.json
set -e; S=$(cd "$(dirname "$0")" && pwd); N=$1; D=$S/ep$N; R=$S/../../historia/render
mkdir -p $D; cp $S/engine/index.html $D/; cat $S/engine/base.js $S/engine/scene.js > $D/stick.js; ln -sfn ../../m6/fonts $D/fonts
[ "$N" = "15" ] && export FPITCH=+40Hz; [ -f $D/voice/voix.wav ] || python3 $S/gen_voice.py $N $D/voice 2>/dev/null | tail -1
cp $D/voice/lines.json $D/voice/meta.json $D/
case "$2" in
  stills) cd $R && node render.mjs $D still ${@:3} | tail -1 ;;
  video) cd $R && node render.mjs $D events | tail -1 && LIB=$PWD python3 $S/engine/${MIX:-mix}.py $D | tail -1 && node render.mjs $D video --fps 30 --workers 4 2>&1 | tail -1 && \
    ffmpeg -y -loglevel error -i $D/out/video.mp4 -i $D/out/mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 44100 -c:a aac -b:a 192k -shortest -movflags +faststart $S/videos/toi_du_futur_$N.mp4 && \
    ffmpeg -i $S/videos/toi_du_futur_$N.mp4 -vf "blackdetect=d=0.3:pix_th=0.1,freezedetect=n=0.003:d=1.5" -af ebur128 -f null - 2>&1 | grep -E "black_start|freeze_start|^    I:" ; echo "ep$N ok $(ffprobe -v error -show_entries format=duration -of csv=p=0 $S/videos/toi_du_futur_$N.mp4)s" ;;
esac
