import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../theme/theme";
import { SANS } from "../theme/fonts";

// Fine-grain paper tooth, baked once as a data URI so it never re-renders or flickers.
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

/** Paper ground used by every scene. Radial warmth + a real paper grain — never a flat fill. */
export const Stage: React.FC<{ children: React.ReactNode; tint?: string }> = ({
  children,
  tint = COLORS.paper,
}) => (
  <AbsoluteFill style={{ backgroundColor: tint }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 90% at 78% 8%, rgba(255,252,244,0.6), rgba(255,252,244,0) 55%),
                     radial-gradient(100% 80% at 12% 100%, rgba(43,39,34,0.06), rgba(43,39,34,0) 60%)`,
      }}
    />
    {/* paper tooth — subtle, multiply so it darkens into the cream without graying highlights */}
    <AbsoluteFill
      style={{
        backgroundImage: GRAIN,
        backgroundSize: "180px 180px",
        opacity: 0.05,
        mixBlendMode: "multiply",
        pointerEvents: "none",
      }}
    />
    {children}
  </AbsoluteFill>
);

/** Small uppercase eyebrow label — anchors each scene without a heavy title bar. */
export const Kicker: React.FC<{
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, color = COLORS.inkFaint, style }) => (
  <div
    style={{
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: 18,
      letterSpacing: "0.26em",
      textTransform: "uppercase",
      color,
      display: "flex",
      alignItems: "center",
      gap: 14,
      ...style,
    }}
  >
    <span style={{ width: 30, height: 2, background: color, display: "inline-block" }} />
    {children}
  </div>
);
