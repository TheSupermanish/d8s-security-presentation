"use client";

import React from "react";
import { motion } from "motion/react";

export const ChatBubble: React.FC<{
  side: "left" | "right";
  text: string;
  emoji?: string;
  who?: string;
  tone?: "user" | "attacker" | "system";
  visible: boolean;
}> = ({ side, text, emoji, who, tone = "user", visible }) => {
  const bg =
    tone === "attacker"
      ? "linear-gradient(135deg, #ef4444, #b91c1c)"
      : tone === "system"
      ? "linear-gradient(135deg, #3f3f46, #27272a)"
      : "linear-gradient(135deg, #22d3ee, #0891b2)";
  const fg = tone === "system" ? "#f4f4f5" : "#0b0d12";

  return (
    <motion.div
      initial={{ opacity: 0, x: side === "right" ? 80 : -80, scale: 0.85 }}
      animate={visible ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0 }}
      transition={{ type: "spring", stiffness: 180, damping: 16 }}
      style={{
        alignSelf: side === "right" ? "flex-end" : "flex-start",
        display: "flex",
        flexDirection: "column",
        gap: 8,
        maxWidth: 700,
      }}
    >
      {who && (
        <div
          style={{
            fontSize: 22,
            color: "#9ca3af",
            fontWeight: 600,
            padding: side === "right" ? "0 12px 0 0" : "0 0 0 12px",
            textAlign: side === "right" ? "right" : "left",
          }}
        >
          {who}
        </div>
      )}
      <div
        style={{
          background: bg,
          color: fg,
          padding: "20px 28px",
          borderRadius: 32,
          borderBottomRightRadius: side === "right" ? 6 : 32,
          borderBottomLeftRadius: side === "left" ? 6 : 32,
          fontSize: 32,
          fontWeight: 600,
          lineHeight: 1.3,
          boxShadow: "0 16px 32px rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        {emoji && side === "left" && <span style={{ fontSize: 44 }}>{emoji}</span>}
        <span>{text}</span>
        {emoji && side === "right" && <span style={{ fontSize: 44 }}>{emoji}</span>}
      </div>
    </motion.div>
  );
};
