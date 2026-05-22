"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { StageBar } from "./components/StageBar";

const USER = { x: 360, y: 640 };
const AI = { x: 960, y: 640 };
const ATTACKER = { x: 1560, y: 640 };

export const AiRiskSlide: React.FC<SlideProps> = ({ step }) => (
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
          <StageBar active={[1, 3]} />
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
        The AI you trust is a place your secrets can leak
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 26, color: theme.muted }}
      >
        What happens when the chat you used last week sits on someone else&apos;s server.
      </motion.div>
    </div>

    {/* Red flash on compromise step */}
    <AnimatePresence>
      {step >= 3 && (
        <motion.div
          key="flash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(220,38,38,0.10)",
            mixBlendMode: "normal",
            pointerEvents: "none",
          }}
        />
      )}
    </AnimatePresence>

    {/* Actors */}
    <Actor emoji="🧑" size={180} x={USER.x} y={USER.y} label="You" labelColor={theme.user} />
    <Actor emoji="🤖" size={180} x={AI.x} y={AI.y} label="AI provider servers" />

    {/* User's chat box — shows what they typed */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={spring(120, 18)}
      style={{
        position: "absolute",
        left: USER.x,
        top: USER.y - 280,
        transform: "translate(-50%, 0)",
        background: theme.codeBg,
        border: "1px solid rgba(15,23,42,0.20)",
        borderRadius: 16,
        padding: "14px 20px",
        fontSize: 22,
        boxShadow: "0 12px 28px rgba(15,23,42,0.25)",
        minWidth: 380,
        color: theme.codeFg,
      }}
    >
      <div style={{ color: theme.codeMuted, fontSize: 16, marginBottom: 6 }}>You · in AI chat</div>
      <div style={{ fontFamily: theme.mono, lineHeight: 1.5 }}>
        &quot;fix this code:&quot;
        <br />
        <span style={{ color: theme.codeMuted }}>const stripe = </span>
        <motion.span
          initial={{ background: "rgba(245,158,11,0)" }}
          animate={
            step >= 1
              ? { background: "rgba(245,158,11,0.22)" }
              : { background: "rgba(245,158,11,0)" }
          }
          transition={{ duration: 0.4 }}
          style={{
            color: theme.warning,
            padding: "0 4px",
            borderRadius: 4,
          }}
        >
          &quot;sk_live_51ab...&quot;
        </motion.span>
      </div>
    </motion.div>

    {/* Step 1: secret flies from user → AI server (transient — settles into the persistent
        "key-at-ai" element below so we don't end up with a key floating off-centre forever) */}
    {step >= 1 && (
      <Particle
        keyId="key-to-ai"
        emoji="🔑"
        from={USER}
        to={AI}
        size={78}
        arc={130}
        delaySec={0.2}
      />
    )}
    <AnimatePresence>
      {step >= 1 && step < 4 && (
        <motion.div
          key="key-at-ai"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          transition={{ ...spring(160, 14), delay: 1.0 }}
          style={{
            position: "absolute",
            left: AI.x - 110,
            top: AI.y - 60,
            transform: "translate(-50%, -50%)",
            fontSize: 64,
            lineHeight: 1,
            pointerEvents: "none",
            filter: "drop-shadow(0 8px 14px rgba(245,158,11,0.5))",
          }}
        >
          🔑
        </motion.div>
      )}
    </AnimatePresence>

    {/* Step 2: stored in logs / training */}
    <AnimatePresence>
      {step >= 2 && (
        <motion.div
          key="logs"
          initial={{ opacity: 0, y: 20, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={spring(140, 16)}
          style={{
            position: "absolute",
            left: AI.x,
            top: AI.y + 180,
            transform: "translate(-50%, 0)",
            background: theme.codeBg,
            border: "1px solid rgba(15,23,42,0.20)",
            borderRadius: 14,
            padding: "12px 20px",
            fontFamily: theme.mono,
            fontSize: 20,
            color: theme.codeMuted,
            whiteSpace: "nowrap",
            boxShadow: "0 12px 28px rgba(15,23,42,0.25)",
          }}
        >
          conversations.log · model-training.bin · debug-traces/
          <div style={{ fontSize: 16, color: theme.codeYellow, marginTop: 4, fontWeight: 700 }}>
            your key now lives here
          </div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Step 3: attacker slides in from offscreen right */}
    <AnimatePresence>
      {step >= 3 && (
        <motion.div
          key="attacker-slide"
          initial={{ x: 2100, y: ATTACKER.y, opacity: 0, scale: 0.6 }}
          animate={{ x: ATTACKER.x, y: ATTACKER.y, opacity: 1, scale: 1 }}
          transition={{ ...spring(140, 16), duration: 0.7 }}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: 180, lineHeight: 1, filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5))" }}>
            🦹
          </span>
          <span
            style={{
              fontSize: 22,
              color: theme.danger,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            Provider breach · insider · log leak
          </span>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Step 4: key extracted from AI → attacker */}
    {step >= 4 && (
      <Particle
        keyId="key-exfil"
        emoji="🔑"
        from={AI}
        to={ATTACKER}
        size={78}
        arc={120}
        delaySec={0}
      />
    )}

    {/* Step 5: attacker now uses the key against the user's services — one icon at a time */}
    <AnimatePresence>
      {step >= 5 && (
        <>
          {["💳", "🗄️", "☁️"].map((svc, i) => (
            <motion.div
              key={`svc-${svc}`}
              initial={{ opacity: 0, scale: 0, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ ...spring(180, 14), delay: 0.3 + i * 0.35 }}
              style={{
                position: "absolute",
                left: ATTACKER.x - 100 + i * 100,
                top: ATTACKER.y - 240,
                transform: "translate(-50%, -50%)",
                fontSize: 80,
                lineHeight: 1,
                filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.4))",
                pointerEvents: "none",
              }}
            >
              {svc}
            </motion.div>
          ))}

          <motion.div
            key="services-label"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            style={{
              position: "absolute",
              left: ATTACKER.x,
              top: ATTACKER.y - 130,
              transform: "translate(-50%, 0)",
              fontSize: 22,
              color: theme.danger,
              fontWeight: 700,
              whiteSpace: "nowrap",
              pointerEvents: "none",
            }}
          >
            your Stripe · DB · cloud
          </motion.div>

          <motion.div
            key="impact"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring(120, 18), delay: 0.7 }}
            style={{
              position: "absolute",
              left: 80,
              right: 80,
              bottom: 50,
              textAlign: "center",
              padding: "22px 36px",
              borderRadius: 24,
              background: "rgba(239,68,68,0.10)",
              border: "1px solid rgba(239,68,68,0.4)",
              fontSize: 34,
              fontWeight: 700,
              color: theme.fg,
              letterSpacing: -0.5,
              lineHeight: 1.35,
            }}
          >
            Your secret is only as safe as the safest place you typed it.
            <div
              style={{
                fontSize: 22,
                color: theme.muted,
                fontWeight: 500,
                marginTop: 10,
                letterSpacing: 0,
              }}
            >
              Anything ever pasted into an AI chat must be rotated. Treat AI prompts like public posts.
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  </SlideStage>
);

// ---- helpers ----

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
  settle?: boolean;
}> = ({ keyId, emoji, from, to, arc = 120, size = 64, delaySec = 0, settle = false }) => {
  const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - arc };
  return (
    <motion.div
      key={keyId}
      initial={{ x: from.x, y: from.y, scale: 0, opacity: 0 }}
      animate={
        settle
          ? { x: to.x, y: to.y, scale: 1, opacity: 1 }
          : {
              x: [from.x, mid.x, to.x],
              y: [from.y, mid.y, to.y],
              scale: [0, 1.15, 0.7],
              opacity: [0, 1, 0],
            }
      }
      transition={{
        duration: settle ? 0.9 : 1.0,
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
