/**
 * Asset manifest. This is the ONLY file you edit to drop in real media.
 *
 * For each slot, set the value to a filename you placed in `public/media`
 * (or `public/charts`). Leave it as `null` to show the labeled placeholder.
 *
 * Images: png/jpg. Video clips (e.g. screen recordings): mp4/webm — the slot
 * auto-detects by extension. Put app screen-recordings in as mp4 for motion.
 */

export type AssetKind = "image" | "video";

export interface AssetRef {
  file: string | null; // filename inside public/media or public/charts
  dir: "media" | "charts";
}

const m = (file: string | null): AssetRef => ({ file, dir: "media" });
const c = (file: string | null): AssetRef => ({ file, dir: "charts" });

export const ASSETS = {
  // --- Scene 1: Hook ---
  dentedCan: m(null), // close-up: a hand holding a dented, unlabeled can
  grandsonShelf: m(null), // a grandson scanning a pantry shelf (photo or clip)

  // --- Scene 2: Reframe ---
  pantryShelf: m(null), // full pantry shelf of mismatched cans (slow push-in)
  appHome: m(null), // Image 9 — app Home screen

  // --- Scene 4: Demo (app screen recordings preferred) ---
  appScan: m(null), // Image 8 — Scan screen
  appSort: m(null), // Image 7 — Sort / results screen
  appFind: m(null), // Image 6 — Find food screen

  // --- Scene 5: Accuracy charts ---
  rocChart: c(null), // 03_roc_recall.png (AUC 0.99)
  routingMatrix: c(null), // 04_routing_confusion.png
  extractionBars: c(null), // 01_extraction_accuracy.png

  // --- Scene 6: Close ---
  logoCard: m(null), // logo / tagline card (optional; we render a typographic one if null)
} satisfies Record<string, AssetRef>;

export type AssetSlot = keyof typeof ASSETS;

export const kindOf = (file: string): AssetKind =>
  /\.(mp4|webm|mov)$/i.test(file) ? "video" : "image";
