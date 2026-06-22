import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, staticFile } from "remotion";
import { ASSETS, AssetSlot, kindOf } from "../theme/assets";

/**
 * If the manifest has a real file for `slot`, render it. Otherwise render the
 * supplied animated illustration. This lets the film stand on its own with drawn
 * art, while still letting the team swap in real photos/clips by editing assets.ts.
 */
export const Figure: React.FC<{
  slot: AssetSlot;
  children: React.ReactNode; // the illustration fallback
  fit?: "cover" | "contain";
  radius?: number;
}> = ({ slot, children, fit = "cover", radius = 0 }) => {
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
  // Illustration branch: fill the (sized) parent and center the drawn art.
  // Use 100%×100% rather than AbsoluteFill so it works inside transformed
  // containers without collapsing to a zero-size box.
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {children}
    </div>
  );
};
