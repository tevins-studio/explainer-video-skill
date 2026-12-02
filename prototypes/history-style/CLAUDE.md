<!-- router: animated history explainer, new direction — stage 1 sample scene sent 2026-12-02 (work/review/stage1-sample.png); waiting on approval, nothing else made -->
# history-style — Animated history explainer: new visual direction, stage 1 sample scene

## What it is

A new visual direction for animated history/explainer documentaries (brief and reference
analysis: `in/brief.md`). Stage 1 only: one sample scene, a still. No script, no video yet.

## Compositions

| Id | Storyboard | Output |
|---|---|---|
| `Stage1Sample` | — | `work/review/stage1-sample.png` (the stage 1 still) |
| `Full` | `storyboard.json` | not made yet |

## Status

- 2026-12-02: stage 1 sample scene "Morning at the river" (`src/history/Sample.tsx`), sent for
  approval. Stopped there, as asked.
- 2026-12-02: project created with `new-project.sh`.

## Render

```bash
cd prototypes/history-style
# node_modules is a symlink to ../prehistoric-day/node_modules
npx remotion still src/index.ts Stage1Sample work/review/stage1-sample.png
```

## Layout

Follows `SCHEMA.md` of the explainer-video skill (layout schema v1).
Check it: `python3 -I ../../explainer-video/scripts/check-layout.py "$PWD"`.

Deviations: none.

## Decisions

- 2026-12-02: entire creative direction changed to match the new reference's presentation;
  earlier mascot, stickmen and cast not reused. Staged work, approval after each stage. Free only.
