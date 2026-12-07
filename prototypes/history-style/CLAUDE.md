<!-- router: animated history explainer, new direction — stage 1 v2 still (Ink-Explainer-like look, user chose test B) sent 2026-12-07: work/review/stage1-sample-v2.png; waiting on approval, no video -->
# history-style — Animated history explainer: new visual direction, stage 1 sample scene

## What it is

A new visual direction for animated history/explainer documentaries (brief and reference
analysis: `in/brief.md`). Stage 1 only: one sample scene, a still. No script, no video yet.

## Compositions

| Id | Storyboard | Output |
|---|---|---|
| `Stage1Sample` | — | `work/review/stage1-sample.png` (first try, rejected: too cartoony) |
| — (local image model) | `in/stage1-ink-prompt-v3.txt` | `work/review/stage1-sample-v2.png` (the current stage 1 still) |
| `Full` | `storyboard.json` | not made yet |

## Status

- 2026-12-07: stage 1 redone with a free local image model (FLUX.1-schnell on the CPU,
  `scripts/gen-image-local.py`). The user wants the reference's own look (stickman characters,
  rich softly shaded scenery) and chose test B's style. Final still: prompt v3, seed 17, drafted
  at 576x320, repainted at 1152x640 with `--refine --strength 0.42`, the spearhead recoloured from
  an orange brush tip to grey flint, upscaled to 1920x1080. Waiting on approval.
- 2026-12-02: stage 1 sample scene "Morning at the river" (`src/history/Sample.tsx`), sent for
  approval. Stopped there, as asked.
- 2026-12-02: project created with `new-project.sh`.

## Render

```bash
cd prototypes/history-style
# the current still (free, local; ~7 min draft + ~13 min refine on 4 CPU cores)
pip install stable-diffusion-cpp-python      # model files: see the header of scripts/gen-image-local.py
python3 scripts/gen-image-local.py "$(cat in/stage1-ink-prompt-v3.txt)" work/drafts/ink-b3.png --size 576x320 --seed 17
python3 scripts/gen-image-local.py "$(cat in/stage1-ink-prompt-v3.txt)" work/drafts/ink-b3-hi.png --size 1152x640 --seed 17 --refine work/drafts/ink-b3.png --strength 0.42
# then the spearhead recolour and the 1920x1080 upscale (see the 2026-12-07 status entry)
```

## Layout

Follows `SCHEMA.md` of the explainer-video skill (layout schema v1).
Check it: `python3 -I ../../explainer-video/scripts/check-layout.py "$PWD"`.

Deviations: none.

## Decisions

- 2026-12-07: the hand-coded vector sample was rejected as childish. Images now come from an
  open, commercially licensed model run locally (FLUX.1-schnell, Apache-2.0): free, no paid API.
  Look: like the reference: stickman characters with big white round heads and clean outlines,
  over detailed, softly shaded, warm-lit scenery. The user chose test B's style.
- 2026-12-02: entire creative direction changed to match the new reference's presentation;
  earlier mascot, stickmen and cast not reused. Staged work, approval after each stage. Free only.
