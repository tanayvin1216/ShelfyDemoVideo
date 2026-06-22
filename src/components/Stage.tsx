import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../theme/theme";
import { SANS } from "../theme/fonts";

/** Paper ground used by every scene. Subtle radial warmth, no flat fill. */
export const Stage: React.FC<{ children: React.ReactNode; tint?: string }> = ({
  children,
  tint = COLORS.paper,
}) => (
  <AbsoluteFill style={{ backgroundColor: tint }}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(120% 90% at 78% 8%, rgba(255,255,255,0.55), rgba(255,255,255,0) 55%),
                     radial-gradient(100% 80% at 12% 100%, rgba(33,29,24,0.05), rgba(33,29,24,0) 60%)`,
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
