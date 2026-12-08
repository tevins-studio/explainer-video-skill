<!-- router: Roofs of London gutters short (vertical) — style preview sent 2026-12-08 (work/review/); waiting on approval and on the user's narration text -->
# roofs-of-london-gutters — Roofs of London: Why You Should Never Ignore Your Gutters (vertical short)

## What it is

Vertical 45–50 s explainer for Roofs of London (brief: `in/brief.md`). Stickman presenter in a
branded T-shirt, UK house, eaves cutaway. Edge Ryan voice. Separate from the documentary projects.

## Compositions

| Id | Storyboard | Output |
|---|---|---|
| `Full` | `storyboard.json` | `out/roofs-of-london-gutters-full.mp4` |

## Status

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

- 2026-12-08: logo used as the supplied image (cropped border only), never redrawn; the
  chest print counter-flips so it never mirrors. Free tools only.
