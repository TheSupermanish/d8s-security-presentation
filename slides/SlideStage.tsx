"use client";

import React, { useEffect, useState } from "react";
import { STAGE_H, STAGE_W, theme } from "./theme";

function useSlideScale() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const compute = () => {
      const sw = window.innerWidth / STAGE_W;
      const sh = (window.innerHeight - 64) / STAGE_H;
      setScale(Math.min(sw, sh));
    };
    compute();
    window.addEventListener("resize", compute);
    return () => window.removeEventListener("resize", compute);
  }, []);
  return scale;
}

/**
 * D&S brand particle dust — a single SVG that lays down the orange / yellow /
 * purple sweep we see on d8s.co.jp. Static, lightweight, signature feel.
 */
/**
 * Subtle brand wash. Three small radial highlights tucked into the corners
 * so the centre of the stage stays clean white — text always sits on white.
 */
const BrandParticles: React.FC = () => (
  <svg
    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    viewBox="0 0 1920 1080"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden
  >
    <defs>
      <radialGradient id="ds-orange" cx="0.08" cy="0.10" r="0.28">
        <stop offset="0%" stopColor={theme.particleOrange} stopOpacity="0.28" />
        <stop offset="100%" stopColor={theme.particleOrange} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ds-yellow" cx="0.92" cy="0.18" r="0.22">
        <stop offset="0%" stopColor={theme.particleYellow} stopOpacity="0.22" />
        <stop offset="100%" stopColor={theme.particleYellow} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ds-purple" cx="0.96" cy="0.95" r="0.28">
        <stop offset="0%" stopColor={theme.particlePurple} stopOpacity="0.22" />
        <stop offset="100%" stopColor={theme.particlePurple} stopOpacity="0" />
      </radialGradient>
      <radialGradient id="ds-orange2" cx="0.05" cy="0.95" r="0.22">
        <stop offset="0%" stopColor={theme.particleOrange} stopOpacity="0.16" />
        <stop offset="100%" stopColor={theme.particleOrange} stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="1920" height="1080" fill="url(#ds-orange)" />
    <rect x="0" y="0" width="1920" height="1080" fill="url(#ds-yellow)" />
    <rect x="0" y="0" width="1920" height="1080" fill="url(#ds-purple)" />
    <rect x="0" y="0" width="1920" height="1080" fill="url(#ds-orange2)" />
  </svg>
);

const LogoWatermark: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 32,
      left: 32,
      display: "flex",
      alignItems: "center",
      gap: 10,
      pointerEvents: "none",
      zIndex: 3,
    }}
  >
    <img
      src="/logo.png"
      alt="D&S"
      width={44}
      height={44}
      style={{ width: 44, height: 44, objectFit: "contain" }}
    />
  </div>
);

export const SlideStage: React.FC<{
  children: React.ReactNode;
  showLogo?: boolean;
  showParticles?: boolean;
}> = ({ children, showLogo = true, showParticles = true }) => {
  const scale = useSlideScale();

  return (
    <div
      style={{
        width: STAGE_W,
        height: STAGE_H,
        transform: `scale(${scale})`,
        transformOrigin: "center center",
        position: "relative",
        background: theme.bg,
        fontFamily: theme.sans,
        color: theme.fg,
        overflow: "hidden",
        borderRadius: 16,
        boxShadow: "0 30px 80px rgba(15,23,42,0.18)",
      }}
    >
      {showParticles && <BrandParticles />}
      {showLogo && <LogoWatermark />}
      {children}
    </div>
  );
};
