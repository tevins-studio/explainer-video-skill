<!-- router: Roofs of London gutters short (vertical) — new cartoon presenter + storyboard frame 1 sent for approval 2026-12-08 (work/review-v2/); frame-by-frame approval, no animation yet -->
# roofs-of-london-gutters — Roofs of London: Why You Should Never Ignore Your Gutters (vertical short)

## What it is

Vertical 45–50 s explainer for Roofs of London (brief: `in/brief.md`). Cartoon presenter (navy
quarter-zip, small logo on the left chest), UK house, 12-frame storyboard approved frame by frame. Edge Ryan voice. Separate from the documentary projects.

## Compositions

| Id | Storyboard | Output |
|---|---|---|
| `Full` | `storyboard.json` | `out/roofs-of-london-gutters-full.mp4` |

## Status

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
cd /home/user/explainer-video-skill/prototypes/roofs-of-london-gutters
npm install
npx remotion still src/index.ts Full work/stills/f45.png --frame=45
npx remotion render src/index.ts Full out/roofs-of-london-gutters-full.mp4
```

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
