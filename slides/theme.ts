/**
 * D&S brand palette.
 * Light theme, navy text, brand blue accent. Orange/yellow/purple
 * particle dust pulled from d8s.co.jp's homepage as the only "decoration".
 */
export const theme = {
  bg: "#ffffff",
  bgSubtle: "#f8fafc",
  bgGrid: "rgba(15,23,42,0.05)",

  fg: "#0a1828",
  fgSubtle: "#1e293b",
  muted: "#64748b",
  mutedSoft: "#94a3b8",
  border: "rgba(15,23,42,0.10)",
  card: "rgba(15,23,42,0.03)",

  brand: "#2580c4",
  brandDark: "#1d6ba8",
  brandLight: "#5cabe5",

  accent: "#2580c4",
  danger: "#dc2626",
  dangerSoft: "rgba(220,38,38,0.10)",
  warning: "#ea580c",
  warningSoft: "rgba(234,88,12,0.10)",
  success: "#16a34a",
  successSoft: "rgba(22,163,74,0.10)",

  user: "#2580c4",
  attacker: "#dc2626",

  // For text/syntax inside dark code/chat blocks (which intentionally stay dark on a light deck).
  codeBg: "#0f172a",
  codeFg: "#f1f5f9",
  codeMuted: "#94a3b8",
  codeAccent: "#7dd3fc",
  codeGreen: "#86efac",
  codeRed: "#fca5a5",
  codeYellow: "#fcd34d",

  particleOrange: "#f97316",
  particleYellow: "#fbbf24",
  particlePurple: "#a78bfa",

  sans: '-apple-system, BlinkMacSystemFont, "Hiragino Kaku Gothic ProN", "Yu Gothic", "Helvetica Neue", system-ui, sans-serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
};

export const STAGE_W = 1920;
export const STAGE_H = 1080;

export const spring = (stiffness = 120, damping = 16) => ({
  type: "spring" as const,
  stiffness,
  damping,
  mass: 0.6,
});
