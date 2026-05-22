"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { GradientText } from "./components/GradientText";
import { CountUp } from "./components/CountUp";
import { StageBar } from "./components/StageBar";

const USER = { x: 280, y: 620 };
const PROXY = { x: 960, y: 620 };
const BANK = { x: 1640, y: 620 };

export const TwoFactorSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage>
    <div
      style={{
        position: "absolute",
        top: 80,
        left: 0,
        right: 0,
        textAlign: "center",
        padding: "0 80px",
        pointerEvents: "none",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring(120, 18)}
        style={{
          fontSize: 60,
          fontWeight: 800,
          color: theme.fg,
          letterSpacing: -1.5,
          marginBottom: 14,
        }}
      >
        2FA bypass — Adversary-in-the-Middle
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{ fontSize: 30, color: theme.muted }}
      >
        The proxy forwards everything. Then keeps the session.
      </motion.div>
    </div>

    <AnimatePresence>
      {step >= 1 && (
        <motion.svg
          key="lines"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.45 }}
          transition={{ duration: 0.5 }}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          width={1920}
          height={1080}
        >
          <line
            x1={USER.x}
            y1={USER.y}
            x2={PROXY.x}
            y2={PROXY.y}
            stroke={theme.danger}
            strokeWidth={3}
            strokeDasharray="14 10"
          />
          <line
            x1={PROXY.x}
            y1={PROXY.y}
            x2={BANK.x}
            y2={BANK.y}
            stroke={theme.danger}
            strokeWidth={3}
            strokeDasharray="14 10"
          />
        </motion.svg>
      )}
    </AnimatePresence>

    <Glyph emoji="🧑" size={180} x={USER.x} y={USER.y} label="You" labelColor={theme.user} />
    <Glyph emoji="🏦" size={180} x={BANK.x} y={BANK.y} label="Real bank" />

    <AnimatePresence>
      {step >= 1 && (
        <>
          <motion.div
            key="proxy-mirror"
            initial={{ opacity: 0, scale: 0, x: PROXY.x, y: PROXY.y + 220 }}
            animate={{ opacity: 1, scale: 1, x: PROXY.x, y: PROXY.y + 220 }}
            transition={spring(160, 14)}
            style={posStyle()}
          >
            <GlyphInner emoji="🪞" size={120} />
          </motion.div>
          <motion.div
            key="proxy"
            initial={{ opacity: 0, scale: 0, x: PROXY.x, y: PROXY.y }}
            animate={{
              opacity: 1,
              scale: step >= 5 ? 1.12 : 1,
              x: PROXY.x,
              y: step >= 5 ? PROXY.y - 30 : PROXY.y,
            }}
            transition={spring(160, 14)}
            style={posStyle()}
          >
            <GlyphInner
              emoji="🦹"
              size={180}
              label="AITM proxy"
              labelColor={theme.danger}
            />
          </motion.div>
        </>
      )}
    </AnimatePresence>

    {step >= 2 && (
      <FlyingPair
        keyBase="pw"
        emoji="🔑"
        a={USER}
        b={PROXY}
        c={BANK}
        size={64}
      />
    )}

    {step >= 3 && (
      <FlyingPair
        keyBase="otp-prompt"
        emoji="📱"
        a={BANK}
        b={PROXY}
        c={USER}
        size={68}
      />
    )}

    {step >= 4 && (
      <FlyingPair
        keyBase="otp"
        emoji="🔢"
        a={USER}
        b={PROXY}
        c={BANK}
        size={64}
      />
    )}

    {/* Step 5: token captured by attacker */}
    {step >= 5 && (
      <motion.div
        key="token"
        initial={{ x: BANK.x, y: BANK.y, scale: 0, opacity: 0 }}
        animate={{ x: PROXY.x, y: PROXY.y - 230, scale: 1.05, opacity: 1 }}
        transition={{ ...spring(60, 14), duration: 0.9 }}
        style={posStyle()}
      >
        <span
          style={{
            fontSize: 110,
            lineHeight: 1,
            filter: "drop-shadow(0 8px 18px rgba(245,158,11,0.5))",
          }}
        >
          🍪
        </span>
      </motion.div>
    )}

    <AnimatePresence>
      {step >= 5 && step < 6 && (
        <motion.div
          key="bottom"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring(120, 18), delay: 0.6 }}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 70,
            textAlign: "center",
            fontSize: 50,
            fontWeight: 700,
            color: theme.danger,
            padding: "0 80px",
          }}
        >
          Session token → attacker. 2FA passed, but it doesn&apos;t matter.
        </motion.div>
      )}
    </AnimatePresence>

    {/* Step 6: The industry stat — 80% of MFA bypass = AITM, and the kits are cheap */}
    <AnimatePresence>
      {step >= 6 && (
        <motion.div
          key="stat-page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 36,
            padding: "0 120px",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.85), rgba(248,250,252,0.92))",
          }}
        >
          <div
            style={{
              fontSize: 26,
              color: theme.muted,
              letterSpacing: 3,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            Microsoft 2025 Digital Defense Report
          </div>

          <motion.div
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={spring(140, 12)}
            style={{
              fontSize: 280,
              fontWeight: 900,
              letterSpacing: -8,
              lineHeight: 1,
            }}
          >
            <GradientText >
              <CountUp to={80} />%
            </GradientText>
          </motion.div>

          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: theme.fg,
              textAlign: "center",
              letterSpacing: -1,
              maxWidth: 1500,
              lineHeight: 1.25,
            }}
          >
            of MFA-bypass breaches steal the session token
            <br />
            <span style={{ color: theme.muted, fontSize: 30, fontWeight: 500 }}>
              exactly what you just watched
            </span>
          </div>

          <div
            style={{
              marginTop: 24,
              padding: "22px 36px",
              background: "rgba(245,158,11,0.10)",
              border: "1px solid rgba(245,158,11,0.35)",
              borderRadius: 24,
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 22, color: theme.muted, letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 700, marginBottom: 4 }}>
              And the bad news
            </div>
            <div style={{ fontSize: 34, fontWeight: 800, color: theme.warning, letterSpacing: -0.5 }}>
              Tycoon 2FA · Mamba 2FA · Evilginx — $120–350 / month
            </div>
            <div style={{ fontSize: 22, color: theme.muted }}>
              Industrialized. Anyone with a credit card can rent this.
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </SlideStage>
);

// ---- helpers ----

function posStyle(): React.CSSProperties {
  return {
    position: "absolute",
    left: 0,
    top: 0,
    transform: "translate(-50%, -50%)",
  };
}

const Glyph: React.FC<{
  emoji: string;
  size: number;
  x: number;
  y: number;
  label?: string;
  labelColor?: string;
}> = ({ emoji, size, x, y, label, labelColor }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, x, y }}
    animate={{ opacity: 1, scale: 1, x, y }}
    transition={spring(160, 14)}
    style={posStyle()}
  >
    <GlyphInner emoji={emoji} size={size} label={label} labelColor={labelColor} />
  </motion.div>
);

const GlyphInner: React.FC<{
  emoji: string;
  size: number;
  label?: string;
  labelColor?: string;
}> = ({ emoji, size, label, labelColor }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 14,
    }}
  >
    <span
      style={{
        fontSize: size,
        lineHeight: 1,
        filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5))",
      }}
    >
      {emoji}
    </span>
    {label && (
      <span
        style={{
          fontSize: 28,
          color: labelColor ?? theme.muted,
          fontWeight: 600,
          letterSpacing: 0.5,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    )}
  </div>
);

/**
 * Animates a transient packet a → b → c.
 * Fades in at source, arcs across, fades out at destination.
 * Two stages so the AITM proxy "catches" it visually mid-route.
 */
const FlyingPair: React.FC<{
  keyBase: string;
  emoji: string;
  a: { x: number; y: number };
  b: { x: number; y: number };
  c: { x: number; y: number };
  size: number;
}> = ({ keyBase, emoji, a, b, c, size }) => {
  const midAb = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 110 };
  const midBc = { x: (b.x + c.x) / 2, y: Math.min(b.y, c.y) - 110 };
  return (
    <>
      <motion.div
        key={`${keyBase}-1`}
        initial={{ x: a.x, y: a.y, scale: 0, opacity: 0 }}
        animate={{
          x: [a.x, midAb.x, b.x],
          y: [a.y, midAb.y, b.y],
          scale: [0, 1.15, 0.7],
          opacity: [0, 1, 0],
        }}
        transition={{ duration: 0.85, ease: "easeInOut" }}
        style={posStyle()}
      >
        <span style={{ fontSize: size, lineHeight: 1 }}>{emoji}</span>
      </motion.div>
      <motion.div
        key={`${keyBase}-2`}
        initial={{ x: b.x, y: b.y, scale: 0, opacity: 0 }}
        animate={{
          x: [b.x, b.x, midBc.x, c.x],
          y: [b.y, b.y, midBc.y, c.y],
          scale: [0, 0, 1.15, 0.7],
          opacity: [0, 0, 1, 0],
        }}
        transition={{
          duration: 1.7,
          ease: "easeInOut",
          times: [0, 0.5, 0.82, 1],
        }}
        style={posStyle()}
      >
        <span style={{ fontSize: size, lineHeight: 1 }}>{emoji}</span>
      </motion.div>
    </>
  );
};
