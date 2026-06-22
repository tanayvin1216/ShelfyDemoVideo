import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { Figure } from "../components/Figure";
import { HandWithCan, Person } from "../components/Illustrations";
import { Beat } from "../components/Beat";
import { COLORS, FPS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, EASE } from "../components/motion";

/**
 * 0:00–0:32 · Hook. Two movements: the unreadable can (the problem),
 * then the person who picks it up. Text beats are time-exclusive — one fully
 * clears before the next, so nothing ever double-exposes.
 */
export const Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const canScale = interpolate(frame, [0, sec(18)], [1.05, 1.0], { extrapolateRight: "clamp", easing: EASE });
  const toPerson = interpolate(frame, [sec(17), sec(20)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <Stage>
      <AbsoluteFill style={{ padding: 90, flexDirection: "row", gap: 70 }}>
        {/* Left visual column */}
        <div style={{ flex: "0 0 44%", position: "relative" }}>
          <AbsoluteFill style={{ opacity: 1 - toPerson, transform: `scale(${canScale})`, alignItems: "center", justifyContent: "center" }}>
            <Figure slot="dentedCan">
              <HandWithCan scale={1.7} />
            </Figure>
          </AbsoluteFill>
          <AbsoluteFill style={{ opacity: toPerson, alignItems: "center", justifyContent: "flex-end", paddingBottom: 30 }}>
            <Figure slot="grandsonShelf">
              <Person height={440} holding />
            </Figure>
          </AbsoluteFill>
        </div>

        {/* Right text column — each statement is its own time-exclusive Beat */}
        <div style={{ flex: 1, position: "relative" }}>
          <Beat fromSec={1.2} durSec={10.5} fps={FPS} style={{ top: "30%", maxWidth: 660 }}>
            <Kicker color={COLORS.amber}>A food pantry, mid-shift</Kicker>
            <BigLine style={{ marginTop: 28 }}>
              This can has <Em color={COLORS.amber}>no date</Em> you can read.
            </BigLine>
          </Beat>

          <Beat fromSec={12} durSec={6} fps={FPS} style={{ top: "26%", maxWidth: 680 }}>
            <BigLine size={52}>Expired? Recalled? You can&rsquo;t even tell what&rsquo;s in it.</BigLine>
            <BigLine style={{ marginTop: 22 }}>
              So you shelve it — and you <Em color={COLORS.ink}>hope.</Em>
            </BigLine>
          </Beat>

          <Beat fromSec={18.6} durSec={12.6} fps={FPS} style={{ top: "24%", maxWidth: 660 }}>
            <Kicker color={COLORS.green}>Now think about who picks it up</Kicker>
            <BigLine size={52} style={{ marginTop: 26 }}>
              A grandson, looking for something his diabetic grandmother can safely eat.
            </BigLine>
            <div style={{ fontFamily: SANS, fontSize: 24, lineHeight: 1.5, color: COLORS.inkSoft, marginTop: 26, maxWidth: 600 }}>
              A grocery shopper gets recall alerts and clear labels — for free.{" "}
              <span style={{ color: COLORS.ink, fontWeight: 700 }}>He gets neither.</span>
            </div>
          </Beat>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const BigLine: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({
  children,
  size = 62,
  style,
}) => (
  <div
    style={{
      fontFamily: SERIF,
      fontWeight: 500,
      fontSize: size,
      lineHeight: 1.12,
      letterSpacing: "-0.015em",
      color: COLORS.ink,
      ...style,
    }}
  >
    {children}
  </div>
);

const Em: React.FC<{ children: React.ReactNode; color: string }> = ({ children, color }) => (
  <span style={{ color, fontStyle: "italic" }}>{children}</span>
);
