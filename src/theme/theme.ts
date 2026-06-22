/**
 * Shelfy design tokens.
 * Aesthetic: warm editorial — paper-cream ground, warm charcoal type, pantry green.
 * Palette pulled straight from the Shelfy mark: terracotta clay + cream + charcoal.
 * clay = "needs a human check". red (oxblood) = active recall. These two warm tiers
 * are load-bearing — they encode the product's safety story and are never decorative.
 * (The `amber`/`amberSoft` keys are kept for call-site stability; the value is clay.)
 */

export const COLORS = {
  paper: "#EFE6D4", // warm cream ground (logo background)
  paperDeep: "#E7DBC4", // slightly deeper panel
  ink: "#2B2722", // warm charcoal (logo eye)
  inkSoft: "#5A5349", // secondary text
  inkFaint: "#9C9384", // captions / meta
  line: "#D6CCB8", // hairline rules

  green: "#3D6B4E", // keep / safe / verdict
  greenSoft: "#DDE7DC",
  amber: "#B4533C", // clay / terracotta — needs a check (the brand accent)
  amberSoft: "#ECD6C9",
  red: "#7C2C20", // oxblood — active recall, remove
  redSoft: "#E4C2B8",

  ink90: "rgba(43,39,34,0.90)",
} as const;

export const FONTS = {
  // Resolved at runtime by @remotion/google-fonts (see fonts.ts)
  serif: "var(--font-serif)",
  sans: "var(--font-sans)",
} as const;

// 30fps everywhere. Helper to turn seconds into frame counts.
export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);

// Master timeline — one entry per scene, in order. Durations in seconds.
// Sum is the total composition length. Edit here to retime the whole film.
export const SCENES = [
  { id: "hook", label: "Hook", seconds: 32 },
  { id: "reframe", label: "Reframe / why AI", seconds: 36 },
  { id: "pipeline", label: "How the AI works", seconds: 57 },
  { id: "demo", label: "Demo walkthrough", seconds: 65 },
  { id: "accuracy", label: "Accuracy & responsible AI", seconds: 52 },
  { id: "close", label: "Impact & close", seconds: 30 },
] as const;

export const TOTAL_SECONDS = SCENES.reduce((a, s) => a + s.seconds, 0);
