import React from "react";

/**
 * Brand-aware emphasis text. Defaults to solid D&S blue so the deck stops
 * looking AI-generated. Gradient is opt-in via props for ONE hero moment.
 */
export const GradientText: React.FC<{
  children: React.ReactNode;
  from?: string;
  to?: string;
  via?: string;
  solid?: string;
  style?: React.CSSProperties;
}> = ({ children, from, to, via, solid = "#2580c4", style }) => {
  if (!from && !to && !via) {
    return <span style={{ color: solid, ...style }}>{children}</span>;
  }
  return (
    <span
      style={{
        backgroundImage: `linear-gradient(120deg, ${from ?? solid}, ${via ?? from ?? solid}, ${to ?? solid})`,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        WebkitTextFillColor: "transparent",
        ...style,
      }}
    >
      {children}
    </span>
  );
};
