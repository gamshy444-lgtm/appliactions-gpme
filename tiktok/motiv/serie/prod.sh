#!/bin/bash
# Production d'un épisode en voix féminine (casting fixe voices/) : voix OmniVoice contrôlée Whisper → mastering → vidéo (bruitages earshot) → QC.
# usage: prod.sh NN [NN ...]
S=$(cd "$(dirname "$0")" && pwd); PY=/tmp/claude-0/s/591739027846/scratchpad/omni/bin/python; OLD=/tmp/claude-0/s/591739027846/scratchpad/old_voices
export OMNI_REF_P="$S/voices/P_ref.wav|Attends… treize mille euros ?! Je fais quoi, moi ?"
export OMNI_REF_F="$S/voices/F_ref.wav|Ce soir, vire dix euros sur un compte à part. Chaque semaine. Sans y toucher."
for N in "$@"; do
  D=$S/ep$N; echo "=== ep$N $(date +%H:%M)"
  mkdir -p $OLD; [ -d $D/voice ] && rm -rf $OLD/ep$N && mv $D/voice $OLD/ep$N; mkdir -p $D/voice
  if [ "$N" = "15" ]; then export OMNI_DESIGN_F="female, child"; else unset OMNI_DESIGN_F; fi
  (cd $S && $PY omni_lines.py $N $D/voice 2>&1 | grep "entendu") || { echo "ep$N VOIX ECHEC"; continue; }
  (cd $S && ENGINE=omni python3 gen_voice.py $N $D/voice 2>&1 | tail -1)
  (cd $S && MIX=mix_real ./mk.sh $N video 2>&1 | tail -3)
done
