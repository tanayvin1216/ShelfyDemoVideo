import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { MediaSlot } from "../components/MediaSlot";
import { AssetSlot } from "../theme/assets";
import { COLORS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, fade, fadeInOut, countTo, EASE } from "../components/motion";

/**
 * 3:10–4:02 · Accuracy + the responsible-AI choice. We measured it.
 * The 72% line is the hero — said with confidence, because the safety layer absorbs it.
 */
export const Accuracy: React.FC = () => {
  const frame = useCurrentFrame();

  const charts: { slot: AssetSlot; label: string; hint: string; in: number; out: number }[] = [
    { slot: "rocChart", label: "ROC — recall detection", hint: "03_roc_recall.png · AUC 0.99", in: 0, out: 14 },
    { slot: "routingMatrix", label: "Routing confusion matrix", hint: "04_routing_confusion.png", in: 14, out: 22 },
    { slot: "extractionBars", label: "Extraction accuracy", hint: "01_extraction_accuracy.png", in: 22, out: 52 },
  ];

  return (
    <Stage>
      <AbsoluteFill style={{ padding: 90, flexDirection: "row", gap: 70 }}>
        {/* Chart column */}
        <div style={{ flex: "0 0 46%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={rise(frame, sec(0.4))}>
            <Kicker color={COLORS.green}>We measured it</Kicker>
          </div>
          <div style={{ position: "relative", height: 560, marginTop: 22 }}>
            {charts.map((c) => (
              <AbsoluteFill key={c.slot} style={{ opacity: fadeInOut(frame, sec(c.in), sec(c.out - 0.6), 14) }}>
                <div style={{ background: COLORS.paperDeep, border: `1px solid ${COLORS.line}`, borderRadius: 20, padding: 22, height: "100%" }}>
                  <MediaSlot slot={c.slot} label={c.label} hint={c.hint} fit="contain" radius={10} background={COLORS.paper} />
                </div>
              </AbsoluteFill>
            ))}
          </div>
        </div>

        {/* Right column — stats then the 72% hero then responsible AI */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", position: "relative" }}>
          {/* Stats cluster (0–21s) */}
          <div style={{ position: "absolute", width: "100%", opacity: fadeInOut(frame, sec(1), sec(21), 16) }}>
            <div style={{ fontFamily: SANS, fontSize: 21, color: COLORS.inkSoft, marginBottom: 28 }}>
              On a benchmark of <b style={{ color: COLORS.ink }}>120 labeled cases</b>:
            </div>
            <Stat frame={frame} start={2.5} value={96} suffix="%" label="of recalled items kept off the shelf" color={COLORS.green} />
            <Stat frame={frame} start={5.5} value={0.99} decimals={2} label="recall-detection AUC" color={COLORS.green} />
            <Stat frame={frame} start={8.5} value={2} suffix="%" label="of unsafe items ever wrongly cleared" color={COLORS.red} />
          </div>

          {/* 72% hero (21–52s) */}
          <div style={{ position: "absolute", width: "100%", opacity: fade(frame, sec(22)) }}>
            <div style={{ ...rise(frame, sec(22)), fontFamily: SANS, fontSize: 20, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.amber, fontWeight: 700 }}>
              The most important number
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginTop: 6 }}>
              <Hero72 frame={frame} />
              <div style={{ fontFamily: SANS, fontSize: 22, color: COLORS.inkSoft, maxWidth: 340, lineHeight: 1.35 }}>
                raw label reading. Good, not perfect — and that&rsquo;s not a typo.
              </div>
            </div>

            <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 16 }}>
              <Claim frame={frame} start={30} text={<>When it&rsquo;s unsure, <b>it escalates.</b> A person clears every item.</>} />
              <Claim frame={frame} start={36} text={<>The database <b>physically blocks</b> a recalled item from being shelved — no matter what calls it.</>} />
              <Claim
                frame={frame}
                start={43}
                accent
                text={<>A wrong tag is more dangerous than no tag. So ShelfSight <b>never tells anyone a food is safe</b> — it shows what the label says, cites its source, and leaves the call to a human.</>}
              />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const Stat: React.FC<{
  frame: number;
  start: number;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
  color: string;
}> = ({ frame, start, value, suffix = "", decimals = 0, label, color }) => {
  const v = countTo(frame, sec(start), sec(1.6), 0, value);
  const op = fade(frame, sec(start));
  return (
    <div style={{ opacity: op, display: "flex", alignItems: "baseline", gap: 20, padding: "14px 0", borderBottom: `1px solid ${COLORS.line}` }}>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 64, color, minWidth: 170, letterSpacing: "-0.02em" }}>
        {v.toFixed(decimals)}
        {suffix}
      </div>
      <div style={{ fontFamily: SANS, fontSize: 21, color: COLORS.inkSoft, lineHeight: 1.3, maxWidth: 360 }}>{label}</div>
    </div>
  );
};

const Hero72: React.FC<{ frame: number }> = ({ frame }) => {
  const v = Math.round(countTo(frame, sec(23), sec(2), 0, 72));
  const scale = interpolate(frame, [sec(22), sec(24)], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
  return (
    <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 150, lineHeight: 0.95, color: COLORS.amber, transform: `scale(${scale})`, transformOrigin: "left bottom", letterSpacing: "-0.03em" }}>
      {v}%
    </div>
  );
};

const Claim: React.FC<{ frame: number; start: number; text: React.ReactNode; accent?: boolean }> = ({ frame, start, text, accent }) => (
  <div
    style={{
      ...rise(frame, sec(start)),
      opacity: fade(frame, sec(start)),
      fontFamily: SANS,
      fontSize: 21,
      lineHeight: 1.45,
      color: accent ? COLORS.ink : COLORS.inkSoft,
      paddingLeft: 18,
      borderLeft: `3px solid ${accent ? COLORS.green : COLORS.line}`,
      maxWidth: 640,
    }}
  >
    {text}
  </div>
);
