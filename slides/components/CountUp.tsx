"use client";

import React, { useEffect, useState } from "react";

/**
 * Counts up from 0 to target. Used to dramatize shock stats.
 */
export const CountUp: React.FC<{
  to: number;
  durationMs?: number;
  format?: (n: number) => string;
}> = ({ to, durationMs = 1100, format = (n) => Math.round(n).toLocaleString() }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(eased * to);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, durationMs]);

  return <>{format(value)}</>;
};
