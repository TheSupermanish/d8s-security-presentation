"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { StageBar } from "./components/StageBar";

const DEV = { x: 360, y: 640 };
const PKG = { x: 960, y: 380 };
const C2 = { x: 1560, y: 640 };

export const SupplyChainSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage>
    {/* Header */}
    <div
      style={{
        position: "absolute",
        top: 50,
        left: 0,
        right: 0,
        textAlign: "center",
        padding: "0 80px",
        pointerEvents: "none",
      }}
    >
        <div style={{ marginBottom: 12 }}>
          <StageBar active={[1, 2, 4]} />
        </div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring(120, 18)}
        style={{
          fontSize: 56,
          fontWeight: 800,
          letterSpacing: -1.5,
          color: theme.fg,
          marginBottom: 8,
        }}
      >
        axios <span style={{ color: theme.muted, fontWeight: 500 }}>·</span> npm supply chain compromise
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 26, color: theme.muted, letterSpacing: 0.5 }}
      >
        March 31, 2026 · 00:21–03:29 UTC · 70M weekly downloads at risk
      </motion.div>
    </div>

    {/* Actors */}
    <Actor emoji="🧑‍💻" size={180} x={DEV.x} y={DEV.y} label="Your build pipeline" />
    <Actor
      emoji="🦹"
      size={180}
      x={C2.x}
      y={C2.y}
      label="Sapphire Sleet · DPRK"
      labelColor={theme.danger}
    />

    {/* Terminal at developer's location showing the install command */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring(120, 18)}
      style={{
        position: "absolute",
        left: DEV.x,
        top: DEV.y - 250,
        transform: "translate(-50%, -50%)",
        fontFamily: theme.mono,
        fontSize: 24,
        background: theme.codeBg,
        border: "1px solid rgba(15,23,42,0.20)",
        borderRadius: 14,
        padding: "16px 22px",
        color: theme.codeGreen,
        boxShadow: "0 12px 28px rgba(15,23,42,0.25)",
        minWidth: 320,
      }}
    >
      <span style={{ color: theme.codeMuted }}>$</span> npm install axios
    </motion.div>

    {/* Step 1: axios package arrives, looks normal */}
    <AnimatePresence>
      {step >= 1 && (
        <motion.div
          key="pkg"
          initial={{ opacity: 0, scale: 0, y: -100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={spring(160, 14)}
          style={{
            position: "absolute",
            left: PKG.x,
            top: PKG.y,
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: 180, lineHeight: 1, filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5))" }}>
            📦
          </span>
          <span
            style={{
              fontFamily: theme.mono,
              fontSize: 28,
              color: theme.fg,
              fontWeight: 700,
              background: "rgba(37,128,196,0.10)",
              border: "1px solid rgba(37,128,196,0.35)",
              padding: "6px 14px",
              borderRadius: 10,
            }}
          >
            axios@1.14.1
          </span>
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            style={{
              fontSize: 16,
              color: theme.muted,
              fontFamily: theme.mono,
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginTop: 2,
            }}
          >
            by <span style={{ color: theme.fg, fontWeight: 700 }}>@jasonsaayman</span>
            <span style={{ color: theme.danger, fontWeight: 700 }}>
              · account taken over
            </span>
          </motion.div>
          <AnimatePresence>
            {step >= 1 && step < 2 && (
              <motion.div
                key="ok"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{ fontSize: 22, color: theme.success, fontWeight: 600 }}
              >
                ✓ installed — looks fine
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Step 2: hidden malicious dep revealed in package.json view (hidden once impact reveals) */}
    <AnimatePresence>
      {step >= 2 && step < 5 && (
        <motion.div
          key="manifest"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={spring(140, 16)}
          style={{
            position: "absolute",
            left: PKG.x,
            top: PKG.y + 280,
            transform: "translate(-50%, 0)",
            fontFamily: theme.mono,
            fontSize: 20,
            background: theme.codeBg,
            border: "1px solid rgba(15,23,42,0.20)",
            borderRadius: 14,
            padding: "18px 26px",
            boxShadow: "0 12px 28px rgba(15,23,42,0.25)",
            minWidth: 620,
            color: theme.codeFg,
            lineHeight: 1.6,
          }}
        >
          <div style={{ color: theme.codeMuted, marginBottom: 4 }}>// package.json</div>
          <div>
            <span style={{ color: theme.codeAccent }}>&quot;dependencies&quot;</span>: &#123;
          </div>
          <div style={{ paddingLeft: 22 }}>
            <span style={{ color: theme.codeAccent }}>&quot;follow-redirects&quot;</span>
            <span style={{ color: theme.codeFg }}>: </span>
            <span style={{ color: theme.codeGreen }}>&quot;^1.15.6&quot;</span>,
          </div>
          <motion.div
            initial={{ background: "rgba(252,165,165,0)" }}
            animate={{ background: "rgba(252,165,165,0.18)" }}
            transition={{ duration: 0.4, delay: 0.3 }}
            style={{
              paddingLeft: 22,
              color: theme.codeRed,
              fontWeight: 700,
              borderLeft: `3px solid ${theme.codeRed}`,
              margin: "2px 0",
            }}
          >
            &quot;plain-crypto-js&quot;: &quot;4.2.1&quot;{" "}
            <span style={{ color: theme.codeYellow, fontWeight: 600 }}>← not yours</span>
          </motion.div>
          <div>&#125;</div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Step 3: postinstall script fires */}
    <AnimatePresence>
      {step >= 3 && (
        <motion.div
          key="postinstall"
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: 1,
            scale: 1,
            rotate: [0, 360, 360],
          }}
          transition={{
            opacity: { duration: 0.3 },
            scale: spring(180, 14),
            rotate: { duration: 2.5, ease: "linear", repeat: Infinity },
          }}
          style={{
            position: "absolute",
            left: PKG.x + 220,
            top: PKG.y - 60,
            transform: "translate(-50%, -50%)",
            fontSize: 110,
            lineHeight: 1,
            filter: "drop-shadow(0 8px 18px rgba(245,158,11,0.6))",
            pointerEvents: "none",
          }}
        >
          ⚙️
        </motion.div>
      )}
      {step >= 3 && (
        <motion.div
          key="postinstall-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          style={{
            position: "absolute",
            left: PKG.x + 220,
            top: PKG.y + 30,
            transform: "translate(-50%, 0)",
            fontSize: 22,
            color: theme.warning,
            fontWeight: 700,
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          postinstall runs
        </motion.div>
      )}
    </AnimatePresence>

    {/* Step 4: connection from package → C2 server */}
    {step >= 4 && (
      <Particle
        keyId="phone-home"
        emoji="📡"
        from={PKG}
        to={C2}
        size={70}
        arc={120}
        delaySec={0}
      />
    )}

    {/* Step 5: RAT drops back onto developer machine */}
    {step >= 5 && (
      <>
        <Particle
          keyId="rat-out"
          emoji="💀"
          from={C2}
          to={PKG}
          size={70}
          arc={120}
          delaySec={0}
        />
        <Particle
          keyId="rat-to-dev"
          emoji="💀"
          from={PKG}
          to={DEV}
          size={80}
          arc={140}
          delaySec={1.0}
        />
      </>
    )}

    {/* Step 6: impact stat */}
    <AnimatePresence>
      {step >= 5 && (
        <motion.div
          key="impact"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring(120, 18), delay: 1.6 }}
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 50,
            textAlign: "center",
            padding: "22px 36px",
            borderRadius: 24,
            background:
              "linear-gradient(90deg, rgba(245,158,11,0.10), rgba(239,68,68,0.10))",
            border: "1px solid rgba(245,158,11,0.4)",
            fontSize: 32,
            fontWeight: 700,
            color: theme.fg,
            letterSpacing: -0.5,
            lineHeight: 1.35,
          }}
        >
          One compromised maintainer account = a cross-platform RAT in every build that ran{" "}
          <span style={{ fontFamily: theme.mono, color: theme.warning }}>npm install</span>{" "}
          during a 3-hour window.
          <div style={{ fontSize: 22, color: theme.muted, fontWeight: 500, marginTop: 10 }}>
            We&apos;re a delivery vehicle — a compromised dependency in our build ships to every client.
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </SlideStage>
);

// ---- helpers (kept local to avoid prop-drilling churn) ----

const Actor: React.FC<{
  emoji: string;
  size: number;
  x: number;
  y: number;
  label?: string;
  labelColor?: string;
}> = ({ emoji, size, x, y, label, labelColor }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={spring(160, 14)}
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translate(-50%, -50%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      pointerEvents: "none",
    }}
  >
    <span style={{ fontSize: size, lineHeight: 1, filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5))" }}>
      {emoji}
    </span>
    {label && (
      <span
        style={{
          fontSize: 22,
          color: labelColor ?? theme.muted,
          fontWeight: 600,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    )}
  </motion.div>
);

interface Pt {
  x: number;
  y: number;
}

const Particle: React.FC<{
  keyId: string;
  emoji: string;
  from: Pt;
  to: Pt;
  arc?: number;
  size?: number;
  delaySec?: number;
}> = ({ keyId, emoji, from, to, arc = 120, size = 64, delaySec = 0 }) => {
  const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - arc };
  return (
    <motion.div
      key={keyId}
      initial={{ x: from.x, y: from.y, scale: 0, opacity: 0 }}
      animate={{
        x: [from.x, mid.x, to.x],
        y: [from.y, mid.y, to.y],
        scale: [0, 1.15, 0.7],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 1.1,
        delay: delaySec,
        ease: "easeInOut",
      }}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        fontSize: size,
        lineHeight: 1,
        pointerEvents: "none",
      }}
    >
      {emoji}
    </motion.div>
  );
};
