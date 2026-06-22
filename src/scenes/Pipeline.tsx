import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { Stage, Kicker } from "../components/Stage";
import { COLORS, sec } from "../theme/theme";
import { SERIF, SANS } from "../theme/fonts";
import { rise, fade, progress, EASE } from "../components/motion";

interface Step {
  n: string;
  title: string;
  line: string;
  start: number; // seconds
  color: string;
}

const STEPS: Step[] = [
  { n: "01", title: "Scan", line: "A volunteer holds a donation up to the phone.", start: 1, color: COLORS.ink },
  { n: "02", title: "Vision", line: "Gemini 2.5 Flash reads brand, product, ingredients, date — with a confidence score.", start: 8, color: COLORS.green },
  { n: "03", title: "Classify", line: "Tags allergens against the FDA Big 9 — and cites the exact words that triggered each.", start: 18, color: COLORS.amber },
  { n: "04", title: "Recall check", line: "Queries the live openFDA feed for active federal recalls.", start: 28, color: COLORS.red },
  { n: "05", title: "Verdict", line: "Recalled or expired → discard. Clean read, no recall → keep.", start: 38, color: COLORS.green },
  { n: "06", title: "Human clearance", line: "Unsure — blurry label, unreadable date → a human, not a guess.", start: 48, color: COLORS.amber },
];

export const Pipeline: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIndex = STEPS.reduce((acc, s, i) => (frame >= sec(s.start) ? i : acc), 0);

  return (
    <Stage>
      <AbsoluteFill style={{ padding: 90, flexDirection: "column" }}>
        <div style={rise(frame, sec(0.5))}>
          <Kicker color={COLORS.green}>How the AI works</Kicker>
        </div>
        <div
          style={{
            ...rise(frame, sec(1)),
            fontFamily: SERIF,
            fontSize: 46,
            lineHeight: 1.12,
            letterSpacing: "-0.02em",
            color: COLORS.ink,
            marginTop: 18,
            maxWidth: 1100,
          }}
        >
          Behind one photo is a <span style={{ fontStyle: "italic", color: COLORS.green }}>pipeline</span> — not a single prompt.
        </div>

        <div style={{ flex: 1, display: "flex", gap: 64, marginTop: 50 }}>
          {/* Left rail */}
          <div style={{ flex: "0 0 46%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
            {STEPS.map((s, i) => (
              <RailStep key={s.n} step={s} index={i} activeIndex={activeIndex} frame={frame} />
            ))}
          </div>

          {/* Right detail panel */}
          <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <DetailPanel activeIndex={activeIndex} frame={frame} />
          </div>
        </div>

        {/* Closing assertion */}
        <div
          style={{
            opacity: fade(frame, sec(53)),
            fontFamily: SANS,
            fontSize: 25,
            color: COLORS.inkSoft,
            letterSpacing: "0.01em",
          }}
        >
          It uses tools, routes every item itself, and knows when to stop and ask.{" "}
          <span style={{ color: COLORS.ink, fontWeight: 700 }}>That&rsquo;s an agent — not a chatbot.</span>
        </div>
      </AbsoluteFill>
    </Stage>
  );
};

const RailStep: React.FC<{ step: Step; index: number; activeIndex: number; frame: number }> = ({
  step,
  index,
  activeIndex,
  frame,
}) => {
  const reached = frame >= sec(step.start);
  const isActive = index === activeIndex;
  const isDone = index < activeIndex;
  const appear = interpolate(frame, [sec(step.start - 0.4), sec(step.start + 0.6)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

  const dim = !reached ? 0.32 : isActive ? 1 : 0.66;
  const accent = isActive || isDone ? step.color : COLORS.inkFaint;

  return (
    <div
      style={{
        display: "flex",
        gap: 22,
        alignItems: "flex-start",
        padding: "16px 20px",
        borderRadius: 14,
        background: isActive ? "rgba(255,255,255,0.55)" : "transparent",
        opacity: Math.max(dim, appear * dim),
        transition: "none",
      }}
    >
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 15,
          letterSpacing: "0.08em",
          color: accent,
          width: 30,
          paddingTop: 8,
        }}
      >
        {step.n}
      </div>
      {/* connector + dot */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 6 }}>
        <div
          style={{
            width: 14,
            height: 14,
            borderRadius: 999,
            background: reached ? accent : "transparent",
            border: `2px solid ${accent}`,
            transform: `scale(${isActive ? 1.25 : 1})`,
          }}
        />
        {index < STEPS.length - 1 && (
          <div style={{ width: 2, height: 34, marginTop: 6, background: isDone ? accent : COLORS.line }} />
        )}
      </div>
      <div>
        <div style={{ fontFamily: SERIF, fontSize: 30, color: COLORS.ink, lineHeight: 1.1 }}>
          {step.title}
        </div>
        <div
          style={{
            fontFamily: SANS,
            fontSize: 17.5,
            lineHeight: 1.4,
            color: COLORS.inkSoft,
            marginTop: 4,
            maxWidth: 420,
            opacity: isActive ? 1 : 0.0,
            height: isActive ? "auto" : 0,
            overflow: "hidden",
          }}
        >
          {step.line}
        </div>
      </div>
    </div>
  );
};

/** Right-side card whose contents are specific to the active stage. */
const DetailPanel: React.FC<{ activeIndex: number; frame: number }> = ({ activeIndex, frame }) => {
  const step = STEPS[activeIndex];
  const local = frame - sec(step.start);
  return (
    <div
      style={{
        width: "100%",
        minHeight: 430,
        background: COLORS.paperDeep,
        border: `1px solid ${COLORS.line}`,
        borderRadius: 22,
        padding: 40,
        boxShadow: "0 30px 60px -40px rgba(33,29,24,0.4)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 26 }}>
        <div style={{ width: 10, height: 10, borderRadius: 999, background: step.color }} />
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 15, letterSpacing: "0.2em", textTransform: "uppercase", color: step.color }}>
          {step.title}
        </div>
      </div>
      <PanelBody index={activeIndex} local={local} />
    </div>
  );
};

const PanelBody: React.FC<{ index: number; local: number }> = ({ index, local }) => {
  switch (index) {
    case 1:
      return <VisionPanel local={local} />;
    case 2:
      return <ClassifyPanel local={local} />;
    case 3:
      return <RecallPanel local={local} />;
    case 4:
      return <VerdictPanel local={local} />;
    case 5:
      return <HumanPanel local={local} />;
    default:
      return <ScanPanel local={local} />;
  }
};

// ---- Per-stage mini visuals ----

const Field: React.FC<{ label: string; value: string; show: number; color?: string }> = ({
  label,
  value,
  show,
  color = COLORS.ink,
}) => (
  <div style={{ opacity: show, transform: `translateY(${interpolate(show, [0, 1], [10, 0])}px)`, display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: `1px solid ${COLORS.line}` }}>
    <span style={{ fontFamily: SANS, fontSize: 17, color: COLORS.inkFaint, letterSpacing: "0.04em", textTransform: "uppercase" }}>{label}</span>
    <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 19, color }}>{value}</span>
  </div>
);

const ScanPanel: React.FC<{ local: number }> = ({ local }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 18, opacity: fade(local, 0) }}>
    <div style={{ width: 120, height: 150, borderRadius: 12, border: `2px solid ${COLORS.inkFaint}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 70, height: 90, borderRadius: 6, background: COLORS.line }} />
    </div>
    <div style={{ fontFamily: SANS, fontSize: 19, color: COLORS.inkSoft }}>One photo in.</div>
  </div>
);

const VisionPanel: React.FC<{ local: number }> = ({ local }) => {
  const conf = Math.round(interpolate(local, [sec(3), sec(5)], [0, 94], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <div style={{ flex: 1 }}>
      <Field label="Brand" value="Stop & Shop" show={fade(local, sec(0.4))} />
      <Field label="Product" value="Cut Green Beans" show={fade(local, sec(1.1))} />
      <Field label="Ingredients" value="green beans, water, salt" show={fade(local, sec(1.8))} />
      <Field label="Best-by" value="2024 · 11 · 03" show={fade(local, sec(2.5))} />
      <div style={{ marginTop: 26, opacity: fade(local, sec(3)) }}>
        <div style={{ fontFamily: SANS, fontSize: 15, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.inkFaint, marginBottom: 8 }}>
          Model confidence
        </div>
        <div style={{ height: 12, borderRadius: 999, background: COLORS.line, overflow: "hidden" }}>
          <div style={{ width: `${conf}%`, height: "100%", background: COLORS.green }} />
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 22, color: COLORS.green, marginTop: 8 }}>{conf}%</div>
      </div>
    </div>
  );
};

const Chip: React.FC<{ text: string; show: number; color: string }> = ({ text, show, color }) => (
  <span
    style={{
      opacity: show,
      transform: `scale(${interpolate(show, [0, 1], [0.9, 1])})`,
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: 18,
      padding: "8px 16px",
      borderRadius: 999,
      background: color === COLORS.amber ? COLORS.amberSoft : COLORS.redSoft,
      color: color === COLORS.amber ? COLORS.amber : COLORS.red,
      border: `1px solid ${color}`,
    }}
  >
    {text}
  </span>
);

const ClassifyPanel: React.FC<{ local: number }> = ({ local }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Chip text="Peanuts" show={fade(local, sec(0.4))} color={COLORS.amber} />
      <Chip text="Wheat" show={fade(local, sec(1.0))} color={COLORS.amber} />
      <Chip text="Soy" show={fade(local, sec(1.6))} color={COLORS.amber} />
    </div>
    <div style={{ opacity: fade(local, sec(2.4)), fontFamily: SANS, fontSize: 16, color: COLORS.inkFaint, letterSpacing: "0.08em", textTransform: "uppercase" }}>
      Cited from the label
    </div>
    <div style={{ opacity: fade(local, sec(2.4)), fontFamily: SERIF, fontSize: 22, lineHeight: 1.5, color: COLORS.inkSoft, background: COLORS.paper, borderRadius: 12, padding: "16px 20px", border: `1px solid ${COLORS.line}` }}>
      &ldquo;made with <Mark>peanut</Mark> butter &middot; contains <Mark>wheat</Mark> flour, <Mark>soy</Mark> lecithin&rdquo;
    </div>
  </div>
);

const Mark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ background: COLORS.amberSoft, color: COLORS.amber, padding: "1px 5px", borderRadius: 4, fontWeight: 600 }}>{children}</span>
);

const RecallPanel: React.FC<{ local: number }> = ({ local }) => {
  const matched = local >= sec(2.5);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ opacity: fade(local, sec(0.3)), display: "flex", alignItems: "center", gap: 12, fontFamily: SANS, fontSize: 18, color: COLORS.inkSoft }}>
        <Spinner local={local} done={matched} />
        <span>Querying <b style={{ color: COLORS.ink }}>openFDA</b> live recall feed…</span>
      </div>
      <div
        style={{
          opacity: fade(local, sec(2.6)),
          marginTop: 8,
          background: COLORS.redSoft,
          border: `1px solid ${COLORS.red}`,
          borderRadius: 14,
          padding: "20px 22px",
        }}
      >
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 15, letterSpacing: "0.16em", textTransform: "uppercase", color: COLORS.red }}>
          Active recall — match
        </div>
        <div style={{ fontFamily: SERIF, fontSize: 26, color: COLORS.ink, marginTop: 8 }}>Infant formula · Lot #FF-2231</div>
        <div style={{ fontFamily: SANS, fontSize: 16, color: COLORS.inkSoft, marginTop: 6 }}>Federal recall · Class I</div>
      </div>
    </div>
  );
};

const Spinner: React.FC<{ local: number; done: boolean }> = ({ local, done }) => {
  if (done) {
    return <span style={{ color: COLORS.red, fontWeight: 800, fontSize: 20 }}>●</span>;
  }
  const rot = (local * 12) % 360;
  return (
    <span style={{ display: "inline-block", width: 18, height: 18, borderRadius: 999, border: `2px solid ${COLORS.line}`, borderTopColor: COLORS.inkSoft, transform: `rotate(${rot}deg)` }} />
  );
};

const RouteChip: React.FC<{ label: string; sub: string; color: string; soft: string; show: number; active: boolean }> = ({
  label,
  sub,
  color,
  soft,
  show,
  active,
}) => (
  <div
    style={{
      opacity: show,
      transform: `translateY(${interpolate(show, [0, 1], [12, 0])}px)`,
      flex: 1,
      background: active ? soft : COLORS.paper,
      border: `1.5px solid ${active ? color : COLORS.line}`,
      borderRadius: 14,
      padding: "18px 16px",
      textAlign: "center",
    }}
  >
    <div style={{ fontFamily: SERIF, fontSize: 24, color: active ? color : COLORS.inkFaint }}>{label}</div>
    <div style={{ fontFamily: SANS, fontSize: 14, color: COLORS.inkSoft, marginTop: 4 }}>{sub}</div>
  </div>
);

const VerdictPanel: React.FC<{ local: number }> = ({ local }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 16 }}>
    <div style={{ display: "flex", gap: 14 }}>
      <RouteChip label="Keep" sub="clean read · no recall" color={COLORS.green} soft={COLORS.greenSoft} show={fade(local, sec(0.4))} active />
      <RouteChip label="Discard" sub="recalled · expired" color={COLORS.red} soft={COLORS.redSoft} show={fade(local, sec(1.1))} active />
      <RouteChip label="Check" sub="unsure" color={COLORS.amber} soft={COLORS.amberSoft} show={fade(local, sec(1.8))} active />
    </div>
    <div style={{ opacity: fade(local, sec(2.6)), fontFamily: SANS, fontSize: 18, color: COLORS.inkSoft, textAlign: "center", marginTop: 10 }}>
      Every item routed on its own.
    </div>
  </div>
);

const HumanPanel: React.FC<{ local: number }> = ({ local }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 20 }}>
    <div style={{ opacity: fade(local, sec(0.3)), display: "flex", alignItems: "center", gap: 18, fontFamily: SANS, fontSize: 20, color: COLORS.inkSoft }}>
      <Pill text="Blurry label" color={COLORS.amber} />
      <span style={{ fontSize: 26, color: COLORS.inkFaint }}>→</span>
      <Pill text="A human" color={COLORS.ink} solid />
    </div>
    <div style={{ opacity: fade(local, sec(1.6)), fontFamily: SERIF, fontStyle: "italic", fontSize: 26, color: COLORS.ink, textAlign: "center", maxWidth: 420, lineHeight: 1.3 }}>
      When it&rsquo;s unsure, it escalates — instead of guessing.
    </div>
  </div>
);

const Pill: React.FC<{ text: string; color: string; solid?: boolean }> = ({ text, color, solid }) => (
  <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 18, padding: "10px 18px", borderRadius: 999, color: solid ? COLORS.paper : color, background: solid ? color : "transparent", border: `1.5px solid ${color}` }}>
    {text}
  </span>
);
