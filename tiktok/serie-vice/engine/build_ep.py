"""python3 build_ep.py ../ep01 -> timeline.json + mix.wav (voix + bruitages auto, -16 LUFS), même DA que la vidéo postée."""
import sys, json, subprocess, numpy as np, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); D = os.path.abspath(sys.argv[1]); SR = 48000
EPJ = json.load(open(os.path.join(D, "episode.json"))); raw = json.load(open(os.path.join(D, "words.json")))
def load(p):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).copy()
FIX = EPJ.get("fix", {})
toks = []
for w, s, e in raw:
    if w in ("!", "?", "?!", "…") and toks: toks[-1][0] += w; toks[-1][2] = e; continue
    if (w.startswith("'") or w.startswith("-")) and toks and w not in ("-ce",): toks[-1][0] += w; toks[-1][2] = e; continue
    toks.append([w, s, e])
out = []
for w, s, e in toks:
    core = re.sub(r"[,.!?…]+$", "", w); p = w[len(core):]
    key = f"{core}@{s:.2f}"
    if key in FIX or core in FIX:
        v = FIX[key] if key in FIX else FIX[core]
        if v == "": continue
        core = v
    out.append([core + p, s, e])
OFF = 0.12
shots = []
for sh in EPJ["shots"]:
    ws = [{"w": w, "s": round(OFF + s, 3), "e": round(OFF + min(e, sh["b"]), 3)} for w, s, e in out if sh["a"] - 0.05 <= s < sh["b"] - 0.05]
    d = {k: v for k, v in sh.items() if k not in ("a", "b")}
    d.update(start=round(OFF + sh["a"], 3), end=round(OFF + sh["b"], 3), words=ws, who=sh.get("who", "reine")); shots.append(d)
TOTAL = round(OFF + EPJ["shots"][-1]["b"] + 0.5, 2)
for i, s in enumerate(shots): s["vend"] = shots[i + 1]["start"] if i + 1 < len(shots) else TOTAL
shots[0]["start"] = 0.0
N = int(TOTAL * SR); voice = np.zeros(N, np.float32)
v = load(os.path.join(D, "voix.mp3")); i0 = int(OFF * SR); voice[i0:i0 + len(v)] += v[:N - i0]
SFX = {n[:-4]: load(os.path.join(HERE, "sfx", n)) for n in os.listdir(os.path.join(HERE, "sfx")) if n.endswith(".wav")}
fx = np.zeros(N, np.float32); cues = []
LP = json.load(open(os.path.join(HERE, "sfx", "lux_peaks.json")))
def cue(name, at, db=0.0, peak=0.0):
    if at is None or name not in SFX: return
    snd = SFX[name] * (10 ** (db / 20)); a = int(max(0, at - peak) * SR); n = min(len(snd), N - a)
    if n > 0: fx[a:a + n] += snd[:n]; cues.append({"sfx": name, "t": round(at, 3)})
def bed(name, a, b, db):
    snd = SFX[name]; i0, i1 = int(a * SR), int(min(b, TOTAL) * SR); L = i1 - i0
    rep = np.tile(snd, L // len(snd) + 1)[:L] * (10 ** (db / 20)); f = int(0.3 * SR); rep[:f] *= np.linspace(0, 1, f); rep[-f:] *= np.linspace(1, 0, f); fx[i0:i1] += rep
def wt(s, pre):
    if isinstance(pre, (int, float)): return s["start"] + pre
    for w in s["words"]:
        if re.sub(r"[^\w']", "", w["w"].lower()).startswith(pre.lower()): return w["s"]
    print("  ! mot introuvable", s["id"], pre); return None
for s in shots:
    if s["set"] in EPJ.get("beds", {}): nm, db = EPJ["beds"][s["set"]]; bed(nm, s["start"], s["vend"], db)
    if s.get("city"):
        st = s["start"]; cue("reload", st + 0.55, -5); cue("whoosh_fast", st + 0.95, 2, 0.04); cue("slam", st + 1.32, 0, 0.2); cue("boom", st + 1.32, 2, 0.15)
    elif s is not shots[0]: cue("lux_whoosh", s["start"] + 0.02, -5, LP["lux_whoosh"])
    if not s.get("city") and not s.get("nocut"):
        L = s.get("cutLen", 1.25); k = 1
        while s["start"] + k * L < s["vend"] - 0.3: cue("lux_whoosh", s["start"] + k * L, -19, LP["lux_whoosh"]); k += 1
    for it in s.get("ui", []):
        t = wt(s, it["at"]); ty = it["type"]
        if t is None: continue
        if ty == "stamp": cue("lux_hit", t + 0.03, -3, LP["lux_hit"])
        elif ty == "tag": cue("lux_pop", t, -1, LP["lux_pop"])
        elif ty == "sms": cue("lux_notif", t, -11, LP["lux_notif"])
        elif ty == "call": cue("lux_ring", t, -9, LP["lux_ring"])
        elif ty == "lock":
            for j in range(6): cue("lux_notif", t + 0.15 + j * 0.17, -12 - j * 1.5, LP["lux_notif"])
        elif ty == "pot":
            cue("lux_pop", t, -2, LP["lux_pop"])
            if not it.get("done"):
                for j in range(9): cue("lux_tick", t + 0.2 + 1.3 * (j / 8) ** 0.6, -2 - j * 0.3, LP["lux_tick"])
                cue("lux_shimmer", t + 1.55, -8, LP["lux_shimmer"])
        elif ty == "clock": cue("lux_tick", t, 2, LP["lux_tick"])
        elif ty == "crown": cue("lux_shimmer", t, -12, LP["lux_shimmer"])
        elif ty == "poll": cue("lux_poll", t + 0.35, -6, LP["lux_poll"])
        elif ty == "sub": cue("lux_shimmer", t, -9, LP["lux_shimmer"])
        elif ty == "flash": cue("lux_flash", t, -5, LP["lux_flash"])
        elif ty == "hook": cue("lux_hit", t + 0.3, -1, LP["lux_hit"]); cue("lux_whoosh", t + 0.05, -6, 0.0)
        elif ty == "hit": cue("clack", t - 0.05, -4); cue("lux_hit", t + 0.25, -2, LP["lux_hit"])
    for nm, at, db, pk in s.get("sfx", []): cue(nm, wt(s, at), db, pk)
mix = voice * 1.0 + fx * 0.40
mix = (mix / max(np.max(np.abs(mix)), 1e-6) * 0.89).astype(np.float32)
wav = os.path.join(D, "mix.wav"); PRE = "alimiter=limit=0.7:attack=3:release=60:level=false,"
m = subprocess.run(["ffmpeg", "-v", "info", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", PRE + "loudnorm=I=-16:TP=-2:LRA=11:print_format=json", "-f", "null", "-"], input=mix.tobytes(), capture_output=True, check=True).stderr.decode()
st = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
ln = ("loudnorm=I=-16:TP=-2:LRA=11:linear=true:measured_I={input_i}:measured_TP={input_tp}:measured_LRA={input_lra}:measured_thresh={input_thresh}:offset={target_offset}").format(**st)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", PRE + ln, "-ar", str(SR), wav], input=mix.tobytes(), check=True)
json.dump({"total": TOTAL, "fps": 30, "shots": shots, "cues": cues}, open(os.path.join(D, "timeline.json"), "w"), ensure_ascii=False, indent=1)
print("durée", TOTAL, "s ;", len(shots), "plans ;", len(cues), "bruitages")
for s in shots: print(s["id"], s["start"], " ".join(w["w"] for w in s["words"]))
