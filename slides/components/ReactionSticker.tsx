"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

/**
 * Cycles through a sequence of emoji to feel like an animated reaction sticker.
 * Floats with a gentle wobble.
 */
export const ReactionSticker: React.FC<{
  emojis: string[];
  size?: number;
  x: number;
  y: number;
  cycleMs?: number;
  rotate?: number;
}> = ({ emojis, size = 110, x, y, cycleMs = 380, rotate = -8 }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % emojis.length), cycleMs);
    return () => clearInterval(id);
  }, [emojis.length, cycleMs]);

  return (
    <motion.div
      initial={{ scale: 0, rotate: rotate - 20, opacity: 0 }}
      animate={{
        scale: [1, 1.05, 1],
        rotate: [rotate - 2, rotate + 2, rotate - 2],
        opacity: 1,
      }}
      transition={{
        scale: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
        rotate: { repeat: Infinity, duration: 1.4, ease: "easeInOut" },
        opacity: { duration: 0.4 },
      }}
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
        fontSize: size,
        lineHeight: 1,
        filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.45))",
        pointerEvents: "none",
        zIndex: 5,
      }}
    >
      {emojis[i]}
    </motion.div>
  );
};
