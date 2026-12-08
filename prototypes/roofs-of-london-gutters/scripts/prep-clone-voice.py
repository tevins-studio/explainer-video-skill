#!/usr/bin/env python3
"""Turn the approved cloned-voice lines into the project's voice track, from the project root.

    python3 scripts/prep-clone-voice.py

1. Trims each assets/voice/clone/sNN.wav to its speech (level based), writes 44.1 kHz mono 16-bit
   to assets/voice-norm and public/voice-norm. No EQ or compression: the voice stays as generated.
2. Lays the lines out with short pauses (shorter inside a sentence that runs across two scenes),
   writes storyboard.json with absolute start frames and the frame count per beat.
Then run: level-voices.py (gain only), this script with --env, gen-envelopes.mjs, and --words.
   --env   writes public/mouth/sNN.json, the per-frame loudness envelope for the lip-sync
   --words writes src/words.json, the subtitle word timings (Whisper word stamps, script spelling)
"""
import json, math, subprocess, sys
import numpy as np

FPS, SR = 30, 44100
LINES = [
    ("s01", "Your gutters could be damaging your home right now, and you'd never even know."),
    ("s02", "Moss, leaves and debris build up over time..."),
    ("s03", "...until heavy rain has nowhere to go but over the edge."),
    ("s04", "Worn joints start leaking, sending water down your walls."),
    ("s05", "Over time, that water can lead to damp patches and even mould inside."),
    ("s06", "It can rot your fascias, soffits and roof timbers..."),
    ("s07", "...and stain and damage your brickwork."),
    ("s08", "And here's what most people miss: if your eaves support tray is missing or damaged, water running down the roof underlay can escape behind the gutter."),
    ("s09", "A small blockage can turn into a big repair bill."),
    ("s10", "The good news? It's easy to prevent."),
    ("s11", "Our team will clear your gutters safely and keep your roofline in good shape."),
    ("s12", "Don't wait for water to get in. Book your gutter clean with Roofs of London today. A local company you can trust."),
]
JOINED = {"s03", "s07"}  # continues the previous line's sentence
LEAD_F, GAP_S, GAP_JOINED_S, TAIL_HOLD_F = 6, 0.2, 0.1, 48


def load(path, sr=SR):
    return np.frombuffer(subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-i", path, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"],
                                        capture_output=True, check=True).stdout, np.float32)


def trim():
    sb = {"gap_s": GAP_S, "voices": {"presenter": {"voice_id": "chatterbox-clone:owner"}}, "voice_model": "chatterbox (local clone)", "beats": []}
    t = LEAD_F
    for bid, line in LINES:
        a = load(f"assets/voice/clone/{bid}.wav")
        w = int(0.02 * SR); n = len(a) // w
        db = 20 * np.log10(np.sqrt((a[: n * w].reshape(n, w) ** 2).mean(1)) + 1e-9)
        loud = np.flatnonzero(db > db.max() - 40)
        s, e = max(0, loud[0] * w - int(0.04 * SR)), min(len(a), (loud[-1] + 1) * w + int(0.10 * SR))
        y = a[s:e]
        y.astype(np.float32).tofile("/tmp/v.f32")
        for d in ("assets/voice-norm", "public/voice-norm"):
            subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "/tmp/v.f32",
                            "-sample_fmt", "s16", f"{d}/{bid}.wav"], check=True)
        if sb["beats"]:
            t += round((GAP_JOINED_S if bid in JOINED else GAP_S) * FPS)
        frames = math.ceil(len(y) / SR * FPS)
        sb["beats"].append({"id": bid, "speaker": "presenter", "line": line, "start": t, "frames": frames,
                            "voice_s": round(len(y) / SR, 3), "start_frame": t, "start_s": round(t / FPS, 3)})
        t += frames
    sb["total_frames"] = t + TAIL_HOLD_F
    sb["total_s"] = round(sb["total_frames"] / FPS, 2)
    json.dump(sb, open("storyboard.json", "w"), indent=1, ensure_ascii=False)
    print("total", sb["total_s"], "s")


def env():
    sb = json.load(open("storyboard.json"))
    for b in sb["beats"]:
        a = load(f"public/voice-norm/{b['id']}.wav")
        hop = SR // FPS
        r = np.array([np.sqrt(np.mean(a[i * hop:(i + 1) * hop] ** 2)) for i in range(b["frames"])])
        r = r / (r.max() + 1e-9)
        json.dump({"env": [round(float(v), 3) for v in r]}, open(f"public/mouth/{b['id']}.json", "w"))
    print("envelopes written")


def words():
    from faster_whisper import WhisperModel
    m = WhisperModel("small.en", device="cpu", compute_type="int8")
    sb = json.load(open("storyboard.json"))
    out = {}
    for b in sb["beats"]:
        a = load(f"public/voice-norm/{b['id']}.wav", 16000)
        heard = [w for seg in m.transcribe(a, word_timestamps=True)[0] for w in seg.words]
        script = b["line"].replace("...", "").split()
        if len(heard) == len(script):
            out[b["id"]] = [[round(w.start, 2), round(w.end, 2), s] for w, s in zip(heard, script)]
        else:  # fall back to spacing the script words across the line by length
            tot = sum(len(s) for s in script); acc = 0; dur = b["voice_s"]; res = []
            for s in script:
                res.append([round(acc / tot * dur, 2), round((acc + len(s)) / tot * dur, 2), s]); acc += len(s)
            out[b["id"]] = res
            print(b["id"], "word count differs:", len(heard), "vs", len(script), "(spaced by length)")
    json.dump(out, open("src/words.json", "w"), indent=1)
    print("words written")


if __name__ == "__main__":
    {"--env": env, "--words": words}.get(sys.argv[1] if len(sys.argv) > 1 else "", trim)()
