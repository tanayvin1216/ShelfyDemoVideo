import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { MediaSlot } from "../components/MediaSlot";
import { PhoneFrame } from "../components/PhoneFrame";
import { AssetSlot } from "../theme/assets";
import { COLORS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, fade, fadeInOut, EASE } from "../components/motion";

/**
 * 2:05–3:10 · Demo. Home → Scan → Sort (the three flags) → Find food.
 * The recalled infant formula is the strongest single visual — it gets room to breathe.
 */
export const Demo: React.FC = () => {
  const frame = useCurrentFrame();

  // Which app screen is in the phone, by time.
  const screens: { slot: AssetSlot; label: string; hint: string; in: number; out: number }[] = [
    { slot: "appHome", label: "App Home", hint: "Image 9", in: 0, out: 7 },
    { slot: "appScan", label: "Scan a label", hint: "Image 8", in: 7, out: 15 },
    { slot: "appSort", label: "Sorted donations", hint: "Image 7", in: 15, out: 43 },
    { slot: "appFind", label: "Find food", hint: "Image 6", in: 43, out: 65 },
  ];

  const familySide = frame >= sec(43);

  return (
    <Stage>
      <AbsoluteFill style={{ padding: 90, flexDirection: "row", gap: 80 }}>
        {/* Phone column */}
        <div style={{ flex: "0 0 36%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 26 }}>
          <div style={{ opacity: fade(frame, 0) }}>
            <Kicker color={familySide ? COLORS.green : COLORS.amber}>
              {familySide ? "The family side" : "The volunteer side"}
            </Kicker>
          </div>
          <div style={{ position: "relative" }}>
            <PhoneFrame width={372}>
              <AbsoluteFill>
                {screens.map((s) => (
                  <AbsoluteFill key={s.slot} style={{ opacity: fadeInOut(frame, sec(s.in), sec(s.out - 0.6), 14) }}>
                    <MediaSlot slot={s.slot} label={s.label} hint={s.hint} radius={0} />
                  </AbsoluteFill>
                ))}
              </AbsoluteFill>
            </PhoneFrame>
          </div>
        </div>

        {/* Annotation column */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          {/* Step caption */}
          <Caption frame={frame} inS={0.5} outS={6.5} text="A volunteer opens the app and picks Sort donations." />
          <Caption frame={frame} inS={7.5} outS={14.5} text="They photograph a label — and the donations come back sorted." />

          {/* Sort flags */}
          <div style={{ position: "relative" }}>
            <FlagCard
              frame={frame}
              inS={16}
              outS={43}
              verdict="Needs a check"
              color={COLORS.amber}
              soft={COLORS.amberSoft}
              item="Canned vegetable"
              reason="Torn label, no readable date — flagged for a human, not shelved on a guess."
              y={0}
            />
            <FlagCard
              frame={frame}
              inS={23}
              outS={43}
              verdict="Remove — do not shelve"
              color={COLORS.red}
              soft={COLORS.redSoft}
              item="Infant formula"
              reason="Matched an active federal recall."
              y={150}
              emphasize
            />
            <FlagCard
              frame={frame}
              inS={34}
              outS={43}
              verdict="Allergens: peanuts · wheat · soy"
              color={COLORS.amber}
              soft={COLORS.amberSoft}
              item="Peanut butter crackers"
              reason="Tagged from the ingredient list, words cited."
              y={300}
            />
            <div
              style={{
                position: "absolute",
                top: 420,
                opacity: fadeInOut(frame, sec(38), sec(42), 12),
                fontFamily: SANS,
                fontSize: 22,
                color: COLORS.inkSoft,
                maxWidth: 640,
                lineHeight: 1.45,
              }}
            >
              Every one waits for a volunteer to clear it.{" "}
              <span style={{ color: COLORS.ink, fontWeight: 700 }}>
                Nothing reaches a family on the AI&rsquo;s word alone.
              </span>
            </div>
          </div>

          {/* Family side */}
          <FamilySide frame={frame} />
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const Caption: React.FC<{ frame: number; inS: number; outS: number; text: string }> = ({ frame, inS, outS, text }) => (
  <div
    style={{
      position: "absolute",
      opacity: fadeInOut(frame, sec(inS), sec(outS), 12),
      fontFamily: SERIF,
      fontSize: 44,
      lineHeight: 1.18,
      letterSpacing: "-0.015em",
      color: COLORS.ink,
      maxWidth: 660,
    }}
  >
    {text}
  </div>
);

const FlagCard: React.FC<{
  frame: number;
  inS: number;
  outS: number;
  verdict: string;
  color: string;
  soft: string;
  item: string;
  reason: string;
  y: number;
  emphasize?: boolean;
}> = ({ frame, inS, outS, verdict, color, soft, item, reason, y, emphasize }) => {
  const op = fadeInOut(frame, sec(inS), sec(outS), 12);
  const enter = interpolate(frame, [sec(inS), sec(inS + 0.8)], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  // The recalled item gets a slow, deliberate emphasis pulse on its border.
  const pulse = emphasize ? 0.5 + 0.5 * Math.sin((frame - sec(inS)) / 18) : 0;
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        opacity: op,
        transform: `translateX(${enter}px)`,
        width: 640,
        background: soft,
        border: `${emphasize ? 2.5 : 1.5}px solid ${color}`,
        boxShadow: emphasize ? `0 0 0 ${2 + pulse * 6}px ${color}22` : "none",
        borderRadius: 16,
        padding: "20px 24px",
      }}
    >
      <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 14, letterSpacing: "0.16em", textTransform: "uppercase", color }}>
        {verdict}
      </div>
      <div style={{ fontFamily: SERIF, fontSize: 30, color: COLORS.ink, marginTop: 6 }}>{item}</div>
      <div style={{ fontFamily: SANS, fontSize: 18, color: COLORS.inkSoft, marginTop: 4, lineHeight: 1.4 }}>{reason}</div>
    </div>
  );
};

const FamilySide: React.FC<{ frame: number }> = ({ frame }) => {
  const op = fade(frame, sec(44));
  return (
    <div style={{ position: "absolute", opacity: op }}>
      {/* Spoken request bubble */}
      <div
        style={{
          ...rise(frame, sec(45)),
          display: "inline-block",
          background: COLORS.ink,
          color: COLORS.paper,
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 32,
          padding: "16px 26px",
          borderRadius: "22px 22px 22px 4px",
          maxWidth: 600,
        }}
      >
        &ldquo;Allergic to peanuts, and vegetarian.&rdquo;
      </div>
      <div style={{ ...rise(frame, sec(48)), fontFamily: SANS, fontSize: 22, color: COLORS.inkSoft, marginTop: 22, maxWidth: 620, lineHeight: 1.5 }}>
        The shelf filters down to what actually fits — ingredients spelled out, so the family
        decides for themselves.
      </div>
      {/* filtered result chips */}
      <div style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}>
        {["Black bean soup", "Brown rice", "Canned peaches", "Lentil pasta"].map((f, i) => (
          <div
            key={f}
            style={{
              opacity: fade(frame, sec(50 + i * 0.6)),
              transform: `translateY(${interpolate(fade(frame, sec(50 + i * 0.6)), [0, 1], [12, 0])}px)`,
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 19,
              padding: "12px 20px",
              borderRadius: 12,
              background: COLORS.greenSoft,
              color: COLORS.green,
              border: `1px solid ${COLORS.green}`,
            }}
          >
            {f}
          </div>
        ))}
      </div>
    </div>
  );
};
