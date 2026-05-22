"use client";

import React, { useMemo } from "react";
import { motion } from "motion/react";

/**
 * Emoji particles bursting outward from a point. Used to punctuate
 * shocking stat reveals — Gen-Z slide cinematography.
 */
export const ConfettiBurst: React.FC<{
  x: number;
  y: number;
  emojis?: string[];
  count?: number;
  radius?: number;
  size?: number;
  seed?: number;
}> = ({
  x,
  y,
  emojis = ["💥", "🚨", "💸", "⚡", "🔥", "💀"],
  count = 18,
  radius = 460,
  size = 64,
  seed = 1,
}) => {
  const particles = useMemo(() => {
    const rng = mulberry32(seed * 9301 + 49297);
    return Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * Math.PI * 2 + rng() * 0.4;
      const dist = radius * (0.55 + rng() * 0.55);
      return {
        emoji: emojis[Math.floor(rng() * emojis.length)],
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 60,
        rot: (rng() - 0.5) * 600,
        delay: rng() * 0.15,
        scale: 0.7 + rng() * 0.7,
      };
    });
  }, [count, emojis, radius, seed]);

  return (
    <>
      {particles.map((p, i) => (
        <motion.div
          key={i}
          initial={{ x, y, scale: 0, rotate: 0, opacity: 0 }}
          animate={{
            x: x + p.dx,
            y: y + p.dy,
            scale: p.scale,
            rotate: p.rot,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 1.6,
            delay: p.delay,
            ease: "easeOut",
            opacity: { times: [0, 0.1, 0.7, 1], duration: 1.6 },
          }}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            fontSize: size,
            lineHeight: 1,
            pointerEvents: "none",
            zIndex: 6,
          }}
        >
          {p.emoji}
        </motion.div>
      ))}
    </>
  );
};

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
