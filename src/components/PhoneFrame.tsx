import React from "react";
import { COLORS } from "../theme/theme";

/**
 * Minimal phone shell to seat app screen-recordings in. Restrained — a thin
 * ink bezel, real corner radius, soft single-direction shadow. No glossy UI-kit look.
 */
export const PhoneFrame: React.FC<{
  width?: number;
  children: React.ReactNode;
}> = ({ width = 360, children }) => {
  const height = width * (19.5 / 9); // modern phone aspect
  const radius = width * 0.13;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        padding: width * 0.022,
        background: COLORS.ink,
        boxShadow: "0 40px 80px -30px rgba(33,29,24,0.45)",
        position: "relative",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: radius * 0.86,
          overflow: "hidden",
          background: COLORS.paperDeep,
          position: "relative",
        }}
      >
        {children}
      </div>
      <div
        style={{
          position: "absolute",
          top: width * 0.05,
          left: "50%",
          transform: "translateX(-50%)",
          width: width * 0.3,
          height: width * 0.03,
          borderRadius: 999,
          background: "rgba(0,0,0,0.55)",
        }}
      />
    </div>
  );
};
