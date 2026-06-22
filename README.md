# ShelfSight — Pitch Video

A 4:32 pitch video built with [Remotion](https://remotion.dev). Animations are computed
frame-by-frame and rendered to a real MP4 — deterministic, so there is no jitter or
screen-capture glitch. Aesthetic: warm editorial (cream paper, ink type, pantry-green;
amber = "needs a human check", red = active recall).

## Preview it (watch live, scrub the timeline)

```bash
npm install
npm run dev
```

This opens **Remotion Studio** in your browser (usually http://localhost:3000). Hit play,
scrub, and jump between scenes in the left timeline. Edits to any file hot-reload instantly.

## Render the final MP4

```bash
npm run render        # → out/shelfsight-pitch.mp4
npm run render:hq     # higher quality (crf 16), larger file
```

(Remotion ships its own ffmpeg — nothing else to install.)

## Drop in your real assets — one file

I can't generate the app screens, the crowd/person photos, or your charts. Everywhere
those belong, the video currently shows a clean labeled placeholder. To swap a real asset in:

1. Put the file in `public/media/` (photos, app screen-recordings) or `public/charts/`
   (the chart PNGs).
2. Open **`src/theme/assets.ts`** and set that slot's filename. That's the only edit.

```ts
dentedCan: m("dented-can.jpg"),     // was m(null)
appSort:   m("sort-screen.mp4"),    // mp4/webm/mov play as video automatically
rocChart:  c("03_roc_recall.png"),  // c() = lives in public/charts
```

| Slot | What goes there | Script hint |
|------|------------------|-------------|
| `dentedCan` | Hand holding a dented, unlabeled can | Hook |
| `grandsonShelf` | Grandson at the shelf (reused in close) | Hook / Close |
| `pantryShelf` | Full shelf of mismatched cans | Reframe |
| `appHome` | App Home screen | Image 9 |
| `appScan` | Scan screen | Image 8 |
| `appSort` | Sort / results screen | Image 7 |
| `appFind` | Find food screen | Image 6 |
| `rocChart` | ROC curve | `03_roc_recall.png` |
| `routingMatrix` | Routing confusion matrix | `04_routing_confusion.png` |
| `extractionBars` | Extraction accuracy bars | `01_extraction_accuracy.png` |
| `logoCard` | Logo/tagline card (optional — a typographic one renders if omitted) | Close |

App screen-recordings as **mp4** look best — they animate inside the phone frame.

## Retime / re-record voiceover

- Scene durations live at the top of **`src/theme/theme.ts`** (`SCENES`). Change a number,
  the whole timeline re-flows.
- The video is the visual track. Record the narration separately and lay it over the MP4
  (the on-screen text is timed to the script beats so the two stay in sync). To bake audio
  in, drop a file in `public/` and add an `<Audio>` tag in `src/Video.tsx`.

## Scene map

| # | Scene | File | Window |
|---|-------|------|--------|
| 1 | Hook | `src/scenes/Hook.tsx` | 0:00–0:32 |
| 2 | Reframe / why AI | `src/scenes/Reframe.tsx` | 0:32–1:08 |
| 3 | How the AI works (pipeline) | `src/scenes/Pipeline.tsx` | 1:08–2:05 |
| 4 | Demo walkthrough | `src/scenes/Demo.tsx` | 2:05–3:10 |
| 5 | Accuracy & responsible AI | `src/scenes/Accuracy.tsx` | 3:10–4:02 |
| 6 | Impact & close | `src/scenes/Close.tsx` | 4:02–4:32 |
