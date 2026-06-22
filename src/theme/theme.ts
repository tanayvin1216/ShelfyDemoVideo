/**
 * ShelfSight design tokens.
 * Aesthetic: warm editorial — paper-cream ground, ink type, trustworthy pantry green.
 * Amber = "needs a human check". Red = active recall. These two colors are load-bearing,
 * they encode the product's whole safety story, so they are never used decoratively.
 */

export const COLORS = {
  paper: "#F5F0E6", // warm cream ground
  paperDeep: "#EDE6D6", // slightly deeper panel
  ink: "#211D18", // near-black warm ink
  inkSoft: "#5B544A", // secondary text
  inkFaint: "#9A9285", // captions / meta
  line: "#D8CFBC", // hairline rules

  green: "#2F6B43", // keep / safe / verdict
  greenSoft: "#E2EBDF",
  amber: "#C2761E", // needs a check
  amberSoft: "#F4E6CF",
  red: "#B23A2E", // recall — remove
  redSoft: "#F2DAD3",

  ink90: "rgba(33,29,24,0.90)",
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
