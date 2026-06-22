import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { Figure } from "../components/Figure";
import { Shelf } from "../components/Illustrations";
import { PhoneFrame } from "../components/PhoneFrame";
import { MediaSlot } from "../components/MediaSlot";
import { Beat } from "../components/Beat";
import { COLORS, FPS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, EASE } from "../components/motion";

/**
 * 0:32–1:08 · Reframe. The shelf IS a document. A web search can't read it.
 * Only something that reads the actual cans can. Lands on the app Home screen.
 * Headlines are time-exclusive Beats; the drawn shelf carries the visual.
 */
export const Reframe: React.FC = () => {
  const frame = useCurrentFrame();

  const shelfScale = interpolate(frame, [0, sec(22)], [0.98, 1.08], { extrapolateRight: "clamp", easing: EASE });
  const shelfOut = interpolate(frame, [sec(22), sec(26)], [1, 0.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const phoneIn = interpolate(frame, [sec(24), sec(28)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  return (
    <Stage>
      {/* Drawn shelf, right side, behind the headlines — fixed-size box so it never overflows */}
      <AbsoluteFill style={{ opacity: shelfOut }}>
        <div
          style={{
            position: "absolute",
            right: 70,
            top: "50%",
            width: 720,
            height: 560,
            transform: `translateY(-50%) scale(${shelfScale})`,
            transformOrigin: "right center",
          }}
        >
          <Figure slot="pantryShelf">
            <Shelf />
          </Figure>
        </div>
      </AbsoluteFill>
      {/* legibility scrim from the left */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg, rgba(245,240,230,0.97) 0%, rgba(245,240,230,0.82) 40%, rgba(245,240,230,0) 78%)",
          opacity: 0.4 + 0.6 * shelfOut,
        }}
      />

      {/* Headline beats — time-exclusive */}
      <AbsoluteFill style={{ padding: 100 }}>
        <div style={rise(frame, sec(0.6))}>
          <Kicker color={COLORS.green}>The reframe</Kicker>
        </div>
        <div style={{ position: "relative", height: "100%" }}>
          <Beat fromSec={2.2} durSec={6.6} fps={FPS} style={{ top: "32%", maxWidth: 900 }}>
            <Headline>
              That shelf is a <Italic>document.</Italic>
            </Headline>
          </Beat>
          <Beat fromSec={9} durSec={5.6} fps={FPS} style={{ top: "30%", maxWidth: 920 }}>
            <Headline size={60}>Scattered, technical, written for nobody who&rsquo;s in a hurry.</Headline>
          </Beat>
          <Beat fromSec={15} durSec={7.4} fps={FPS} style={{ top: "30%", maxWidth: 860 }}>
            <Headline>
              A web search <Strike>can&rsquo;t</Strike> fix it.
            </Headline>
            <div style={{ fontFamily: SANS, fontSize: 24, lineHeight: 1.5, color: COLORS.inkSoft, maxWidth: 640, marginTop: 22 }}>
              No engine knows what&rsquo;s on this exact shelf right now — or whether it just got
              recalled.
            </div>
          </Beat>
        </div>
      </AbsoluteFill>

      {/* App-home reveal (final movement) */}
      <AbsoluteFill style={{ flexDirection: "row", alignItems: "center", justifyContent: "flex-end", paddingRight: 150 }}>
        <div style={{ opacity: phoneIn, transform: `translateY(${interpolate(phoneIn, [0, 1], [40, 0])}px)` }}>
          <PhoneFrame width={330}>
            <MediaSlot slot="appHome" label="App Home" hint="Image 9" radius={0} />
          </PhoneFrame>
        </div>
        <div style={{ opacity: phoneIn, position: "absolute", left: 100, bottom: 150, maxWidth: 560 }}>
          <div style={{ fontFamily: SERIF, fontSize: 50, lineHeight: 1.14, color: COLORS.ink, letterSpacing: "-0.015em" }}>
            Something that <Italic>reads the actual cans</Italic> and builds a live list.
          </div>
          <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 26, color: COLORS.green, marginTop: 18 }}>
            That&rsquo;s the AI.
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const Headline: React.FC<{ children: React.ReactNode; size?: number }> = ({ children, size = 70 }) => (
  <div style={{ fontFamily: SERIF, fontWeight: 500, fontSize: size, lineHeight: 1.1, letterSpacing: "-0.02em", color: COLORS.ink }}>
    {children}
  </div>
);

const Italic: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ fontStyle: "italic", color: COLORS.green }}>{children}</span>
);

const Strike: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ position: "relative", color: COLORS.red }}>
    {children}
    <span style={{ position: "absolute", left: -4, right: -4, top: "55%", height: 4, background: COLORS.red, borderRadius: 2 }} />
  </span>
);
