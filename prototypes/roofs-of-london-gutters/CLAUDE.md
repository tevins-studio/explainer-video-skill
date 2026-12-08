<!-- router: Roofs of London gutters short — FULL VIDEO rendered 2026-12-08: out/roofs-of-london-gutters.mp4 (1080x1920, 50.8 s, owner's cloned voice); awaiting the owner's review -->
# roofs-of-london-gutters — Roofs of London: Why You Should Never Ignore Your Gutters (vertical short)

## What it is

Vertical 45–50 s explainer for Roofs of London (brief: `in/brief.md`). Cartoon presenter (navy
quarter-zip, small logo on the left chest), UK house, 12-frame storyboard approved frame by frame.
Narration in the owner's own voice, AI-cloned with Chatterbox at his request. Separate from the documentary projects.

## Compositions

| Id | Storyboard | Output |
|---|---|---|
| `Video` | `storyboard.json` (12 beats, absolute `start`) | `out/roofs-of-london-gutters.mp4`, 1080x1920, 50.8 s |
| `Frame01` … `Frame12`, `DesignSheet` | — | the approved stills, `work/review-v2/` |

## Status

- 2026-12-08: full video rendered: `out/roofs-of-london-gutters.mp4`. All 12 frames and the cloned
  voice approved. check-audio PASS on the master mix; final loudness -14 LUFS for social.
- 2026-12-08: presenter + frame 1 APPROVED (logo embroidered, inside the left chest). Frame 2 (view along the gutter run) APPROVED. Frame 3 APPROVED. Frame 4 APPROVED. Frame 5 APPROVED (below-sill damp removed). Frame 6 APPROVED. Frame 7 APPROVED. Frame 8 APPROVED. Frame 9 APPROVED. Frame 10 APPROVED. Frame 11 APPROVED (no stand-off; ladder rests on brickwork below the gutter). Frame 12 (end card: logo, website, call to action, trust badges, presenter waving, `Frame12`) sent for approval. Narration: the owner recorded the tightened script himself (`in/ref/owner-voice-take1.m4a`, 52 s); polished take made, then not wanted: the owner asked for an AI clone instead. Chatterbox clone (`scripts/clone-voice.py`, sample `assets/voice/owner-sample.wav`, lines `assets/voice/clone/sNN.wav`) sent for approval.
- 2026-12-08: stickman rejected. New presenter (`src/rol/Presenter.tsx`, one design posed in
  code) and storyboard frame 1 (`Frame01`) sent: `work/review-v2/`. Process: every frame is a
  full 1080x1920 still, approved before it is animated.
- 2026-12-08: style preview made: presenter still, eaves cutaway still, 6 s motion clip
  (`work/review/`). Rig copied from `../stone-age-test/src/stick/` (that project untouched).
  Waiting on approval and on the narration text.
- 2026-12-08: project created with `new-project.sh`.

## Render

```bash
cd prototypes/roofs-of-london-gutters
# voice: owner's sample -> 12 cloned lines (Chatterbox, local; ~25 s per line on 4 CPU cores)
/root/.venvs/chatterbox/bin/python scripts/clone-voice.py assets/voice/owner-sample.wav assets/voice/clone
python3 scripts/prep-clone-voice.py && python3 scripts/level-voices.py     # trim, lay out, gain-only levelling
python3 scripts/prep-clone-voice.py --env && node scripts/gen-envelopes.mjs  # lip-sync envelopes
HF_HUB_DISABLE_XET=1 python3 scripts/prep-clone-voice.py --words            # subtitle word timings
GEN_SFX="python3 $PWD/scripts/sfx-offline.py" python3 scripts/gen-sfx-set.py
python3 scripts/make-music.py 50.9 assets/music/score.wav
ffmpeg -y -i assets/music/score.wav -af "acompressor=threshold=-18dB:ratio=3:attack=5:release=80,alimiter=limit=0.7" -b:a 192k public/music.mp3
npx remotion render src/index.ts Video work/mix/mix.wav && python3 scripts/check-audio.py work/mix/mix.wav
npx remotion render src/index.ts Video work/drafts/master.mp4
ffmpeg -y -i work/drafts/master.mp4 -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:a aac -b:a 192k -movflags +faststart out/roofs-of-london-gutters.mp4
```

Add `--browser-executable=<local chrome-headless-shell>` if Remotion cannot download its Chrome.
Run check-audio.py on the master, not on the -14 LUFS file: it rebuilds the voice at unity gain.

## Layout

Follows `SCHEMA.md` of the explainer-video skill (layout schema v1).
Check it: `python3 /home/user/explainer-video-skill/explainer-video/scripts/check-layout.py /home/user/explainer-video-skill/prototypes/roofs-of-london-gutters`.

Deviations: none.

## Decisions

- 2026-12-08: presenter is a proper 2D cartoon character (not a stickman), natural proportions,
  navy quarter-zip, the supplied logo small on the left chest. Same presenter, house and palette
  in every frame. 12-frame storyboard (see in/brief.md); frame-by-frame approval.
- 2026-12-08: logo used as the supplied image (cropped border only), never redrawn; the
  chest print counter-flips so it never mirrors. Free tools only.
