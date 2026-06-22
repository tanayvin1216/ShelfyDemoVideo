import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { ASSETS, AssetSlot, kindOf } from "../theme/assets";
import { COLORS } from "../theme/theme";
import { SANS } from "../theme/fonts";

interface Props {
  slot: AssetSlot;
  /** What the presenter should drop here — shown on the placeholder. */
  label: string;
  /** "Image 9", "03_roc_recall.png" etc. — the hint from the script. */
  hint?: string;
  radius?: number;
  /** object-fit for real media. Default cover. */
  fit?: "cover" | "contain";
  background?: string;
}

/**
 * Renders the real asset if present in the manifest, otherwise a clean,
 * intentional placeholder card naming exactly what goes here. Never glitchy:
 * the placeholder is part of the design language, not an error state.
 */
export const MediaSlot: React.FC<Props> = ({
  slot,
  label,
  hint,
  radius = 18,
  fit = "cover",
  background = COLORS.paperDeep,
}) => {
  const ref = ASSETS[slot];

  if (ref.file) {
    const src = staticFile(`${ref.dir}/${ref.file}`);
    return (
      <AbsoluteFill style={{ borderRadius: radius, overflow: "hidden" }}>
        {kindOf(ref.file) === "video" ? (
          <OffthreadVideo src={src} style={{ width: "100%", height: "100%", objectFit: fit }} />
        ) : (
          <Img src={src} style={{ width: "100%", height: "100%", objectFit: fit }} />
        )}
      </AbsoluteFill>
    );
  }

  return <Placeholder label={label} hint={hint} radius={radius} background={background} />;
};

const Placeholder: React.FC<{
  label: string;
  hint?: string;
  radius: number;
  background: string;
}> = ({ label, hint, radius, background }) => {
  const frame = useCurrentFrame();
  // Barely-there breathing so a static placeholder doesn't read as a frozen frame.
  const pulse = 0.5 + 0.5 * Math.sin(frame / 26);
  return (
    <AbsoluteFill
      style={{
        background,
        borderRadius: radius,
        border: `1px dashed ${COLORS.line}`,
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        padding: 40,
        textAlign: "center",
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 999,
          border: `1.5px solid ${COLORS.inkFaint}`,
          opacity: 0.4 + pulse * 0.4,
        }}
      />
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 26,
          letterSpacing: "0.01em",
          color: COLORS.inkSoft,
          maxWidth: 560,
          lineHeight: 1.25,
        }}
      >
        {label}
      </div>
      {hint && (
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 500,
            fontSize: 16,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: COLORS.inkFaint,
          }}
        >
          {hint}
        </div>
      )}
    </AbsoluteFill>
  );
};
