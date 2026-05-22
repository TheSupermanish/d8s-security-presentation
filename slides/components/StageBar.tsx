import React from "react";

/**
 * The four playbook stages — shared between the Playbook slide and the
 * StageBar that appears on every incident slide. Renamed from the original
 * jargon (Foothold/Pivot/Harvest/Cascade) to a plain heist-narrative.
 */
export const PLAYBOOK_STAGES = [
  { num: "01", title: "Way In", color: "#ea580c" },
  { num: "02", title: "Climb", color: "#f59e0b" },
  { num: "03", title: "Loot", color: "#dc2626" },
  { num: "04", title: "Spread", color: "#7f1d1d" },
];

/**
 * A small pill row that shows all four stages at the top of an incident slide,
 * with the stages this story demonstrates highlighted. Audience sees the
 * playbook on every slide; the framework stays present.
 */
export const StageBar: React.FC<{
  active: number[];
  align?: "center" | "left";
}> = ({ active, align = "center" }) => {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        justifyContent: align === "center" ? "center" : "flex-start",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      {PLAYBOOK_STAGES.map((s, i) => {
        const stageNum = i + 1;
        const isActive = active.includes(stageNum);
        return (
          <React.Fragment key={s.num}>
            <span
              style={{
                fontSize: 13,
                letterSpacing: 1.6,
                textTransform: "uppercase",
                fontWeight: 800,
                padding: "5px 12px",
                borderRadius: 999,
                background: isActive ? `${s.color}1c` : "transparent",
                color: isActive ? s.color : "#94a3b8",
                border: `1px solid ${isActive ? `${s.color}55` : "rgba(15,23,42,0.10)"}`,
                whiteSpace: "nowrap",
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              }}
            >
              <span style={{ opacity: isActive ? 1 : 0.6 }}>{s.num}</span>{" "}
              {s.title}
            </span>
            {i < PLAYBOOK_STAGES.length - 1 && (
              <span style={{ color: "#cbd5e1", fontSize: 12, fontWeight: 700 }}>·</span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
