import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../theme/theme";
import { EASE } from "./motion";

/**
 * Geometric line-art illustration kit. Everything is drawn from SVG primitives —
 * no external assets, no clip-art — so it renders deterministically and matches
 * the warm editorial aesthetic (ink strokes on paper, accent fills for meaning).
 * Each piece carries subtle, slow idle motion so a held frame never looks frozen.
 */

const SW = 2.4; // shared stroke weight

// ----------------------------------------------------------------------------
// Can — a tin. Variants encode the product's safety story by color, not decoration.
//   "unreadable" → smudged label (the hook's can)
//   "recall"     → red band
//   "check"      → amber band
//   "ok"         → green band
// ----------------------------------------------------------------------------

export const Can: React.FC<{
  variant?: "unreadable" | "recall" | "check" | "ok" | "plain";
  width?: number;
  dented?: boolean;
  bob?: number; // idle bob amplitude in px
  seed?: number; // varies idle phase so a row of cans doesn't move in lockstep
}> = ({ variant = "plain", width = 130, dented = false, bob = 4, seed = 0 }) => {
  const frame = useCurrentFrame();
  const y = Math.sin((frame + seed * 22) / 30) * bob;
  const accent =
    variant === "recall" ? COLORS.red :
    variant === "check" ? COLORS.amber :
    variant === "ok" ? COLORS.green :
    COLORS.inkSoft;
  const accentSoft =
    variant === "recall" ? COLORS.redSoft :
    variant === "check" ? COLORS.amberSoft :
    variant === "ok" ? COLORS.greenSoft :
    COLORS.paperDeep;

  const h = width * 1.32;
  const rightX = dented ? "M16 30 L104 30 L104 70 Q94 82 104 96 L104 138" : "M16 30 L104 30 L104 138";

  return (
    <svg width={width} height={h} viewBox="0 0 120 160" style={{ transform: `translateY(${y}px)`, overflow: "visible" }}>
      {/* body */}
      <path d="M16 30 L16 138" stroke={COLORS.ink} strokeWidth={SW} fill="none" strokeLinecap="round" />
      <path d={rightX} stroke={COLORS.ink} strokeWidth={SW} fill="none" strokeLinecap="round" />
      {/* bottom */}
      <ellipse cx={60} cy={138} rx={44} ry={11} stroke={COLORS.ink} strokeWidth={SW} fill="none" />
      {/* label band */}
      <rect x={16} y={60} width={88} height={46} fill={accentSoft} stroke={accent} strokeWidth={1.6} />
      {variant === "unreadable" ? (
        <>
          {[72, 80, 88, 96].map((ly, i) => (
            <line key={ly} x1={24} y1={ly} x2={i % 2 ? 78 : 96} y2={ly} stroke={COLORS.inkFaint} strokeWidth={2} strokeLinecap="round" />
          ))}
        </>
      ) : (
        <line x1={24} y1={83} x2={96} y2={83} stroke={accent} strokeWidth={3} strokeLinecap="round" />
      )}
      {/* top rim (drawn last so it sits above the body) */}
      <ellipse cx={60} cy={30} rx={44} ry={12} fill={COLORS.paperDeep} stroke={COLORS.ink} strokeWidth={SW} />
      <ellipse cx={60} cy={28} rx={38} ry={9} fill="none" stroke={COLORS.inkFaint} strokeWidth={1.4} />
    </svg>
  );
};

// ----------------------------------------------------------------------------
// Person — minimal line figure. Optional held can. Subtle breathing.
// ----------------------------------------------------------------------------

export const Person: React.FC<{
  height?: number;
  color?: string;
  holding?: boolean;
  seed?: number;
}> = ({ height = 220, color = COLORS.ink, holding = false, seed = 0 }) => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin((frame + seed * 20) / 36) * 0.012;
  return (
    <svg width={height * 0.62} height={height} viewBox="0 0 124 200" style={{ overflow: "visible" }}>
      <g style={{ transform: `scale(${breathe})`, transformOrigin: "62px 200px" }}>
        {/* head */}
        <circle cx={62} cy={36} r={22} stroke={color} strokeWidth={SW} fill={COLORS.paper} />
        {/* shoulders / torso */}
        <path d="M24 200 Q24 92 62 92 Q100 92 100 200" stroke={color} strokeWidth={SW} fill="none" strokeLinecap="round" />
        {/* shoulder line */}
        <path d="M30 116 Q62 104 94 116" stroke={color} strokeWidth={1.6} fill="none" />
        {holding && (
          <>
            {/* arms cradling */}
            <path d="M30 120 Q40 150 56 150" stroke={color} strokeWidth={SW} fill="none" strokeLinecap="round" />
            <path d="M94 120 Q84 150 68 150" stroke={color} strokeWidth={SW} fill="none" strokeLinecap="round" />
          </>
        )}
      </g>
    </svg>
  );
};

// ----------------------------------------------------------------------------
// Crowd — a line of people receding (the line out the door). Gentle sway.
// ----------------------------------------------------------------------------

export const Crowd: React.FC<{ count?: number; baseHeight?: number }> = ({ count = 6, baseHeight = 210 }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 6 }}>
      {Array.from({ length: count }).map((_, i) => {
        const depth = i / (count - 1);
        const h = baseHeight * (1 - depth * 0.34);
        const opacity = interpolate(depth, [0, 1], [1, 0.28]);
        const sway = Math.sin((frame + i * 14) / 40) * (2 + i);
        return (
          <div key={i} style={{ opacity, transform: `translateX(${sway}px)` }}>
            <Person height={h} color={COLORS.inkSoft} seed={i} />
          </div>
        );
      })}
    </div>
  );
};

// ----------------------------------------------------------------------------
// Shelf — rows of mismatched tins/boxes (the pantry shelf = "a document").
// Items pop in staggered so the shelf assembles rather than appearing at once.
// ----------------------------------------------------------------------------

const SHELF_ROWS: { variant: "unreadable" | "recall" | "check" | "ok" | "plain"; w: number; box?: boolean }[][] = [
  [
    { variant: "plain", w: 84 },
    { variant: "unreadable", w: 92 },
    { variant: "check", w: 78 },
    { variant: "plain", w: 96, box: true },
    { variant: "ok", w: 84 },
  ],
  [
    { variant: "ok", w: 90 },
    { variant: "plain", w: 80, box: true },
    { variant: "recall", w: 86 },
    { variant: "plain", w: 92 },
    { variant: "check", w: 78 },
  ],
];

export const Shelf: React.FC<{ appear?: boolean }> = ({ appear = true }) => {
  const frame = useCurrentFrame();
  let idx = 0;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {SHELF_ROWS.map((row, r) => (
        <div key={r} style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 22, paddingLeft: 14, paddingBottom: 10 }}>
            {row.map((item, c) => {
              const n = idx++;
              const op = appear
                ? interpolate(frame, [n * 4 + 6, n * 4 + 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE })
                : 1;
              const rise = appear ? interpolate(op, [0, 1], [14, 0]) : 0;
              return (
                <div key={c} style={{ opacity: op, transform: `translateY(${rise}px)` }}>
                  {item.box ? <Box variant={item.variant} width={item.w} seed={n} /> : <Can variant={item.variant} width={item.w} bob={2.2} seed={n} />}
                </div>
              );
            })}
          </div>
          {/* plank */}
          <div style={{ height: 8, background: COLORS.inkSoft, borderRadius: 2, boxShadow: `0 10px 18px -12px ${COLORS.ink}` }} />
        </div>
      ))}
    </div>
  );
};

// A boxed product, to vary the shelf silhouette.
const Box: React.FC<{ variant: "unreadable" | "recall" | "check" | "ok" | "plain"; width?: number; seed?: number }> = ({
  variant,
  width = 86,
  seed = 0,
}) => {
  const frame = useCurrentFrame();
  const y = Math.sin((frame + seed * 22) / 30) * 2.2;
  const accent =
    variant === "recall" ? COLORS.red :
    variant === "check" ? COLORS.amber :
    variant === "ok" ? COLORS.green :
    COLORS.inkSoft;
  const h = width * 1.18;
  return (
    <svg width={width} height={h} viewBox="0 0 100 118" style={{ transform: `translateY(${y}px)` }}>
      <rect x={10} y={12} width={80} height={96} rx={4} fill={COLORS.paperDeep} stroke={COLORS.ink} strokeWidth={SW} />
      <rect x={10} y={50} width={80} height={20} fill={variant === "plain" ? "none" : accent} opacity={variant === "plain" ? 0 : 0.18} />
      <line x1={22} y1={32} x2={64} y2={32} stroke={COLORS.inkFaint} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={22} y1={84} x2={78} y2={84} stroke={accent} strokeWidth={2.6} strokeLinecap="round" />
    </svg>
  );
};

// ----------------------------------------------------------------------------
// Hand holding a can — the hook's opening image, drawn.
// ----------------------------------------------------------------------------

export const HandWithCan: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
  const frame = useCurrentFrame();
  const y = Math.sin(frame / 32) * 4;
  return (
    <div style={{ position: "relative", transform: `scale(${scale}) translateY(${y}px)`, transformOrigin: "center" }}>
      <Can variant="unreadable" width={150} dented bob={0} />
      {/* fingers wrapping the front of the can */}
      <svg width={200} height={120} viewBox="0 0 200 120" style={{ position: "absolute", left: -8, bottom: -6 }}>
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={36 + i * 30} y={20} width={22} height={70} rx={11} fill={COLORS.paper} stroke={COLORS.ink} strokeWidth={SW} />
        ))}
        <path d="M30 90 Q100 116 176 90" stroke={COLORS.ink} strokeWidth={SW} fill={COLORS.paper} />
      </svg>
    </div>
  );
};
