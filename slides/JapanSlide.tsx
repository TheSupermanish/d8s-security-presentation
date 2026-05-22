"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { StageBar } from "./components/StageBar";

const ASAHI = { x: 480, y: 600 };
const VPN = { x: 940, y: 600 };
const ATTACKER = { x: 1500, y: 600 };

export const JapanSlide: React.FC<SlideProps> = ({ step }) => (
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
        <StageBar active={[1, 2, 3]} />
      </div>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring(120, 18)}
        style={{
          fontSize: 50,
          fontWeight: 800,
          letterSpacing: -1.5,
          color: theme.fg,
          marginBottom: 4,
        }}
      >
        Asahi · Qilin ransomware
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 22, color: theme.muted }}
      >
        Detected Sept 29, 2025 · disclosed Feb 2026 · Japan
      </motion.div>
    </div>

    {/* Red flash during ransomware deployment + after */}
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
            pointerEvents: "none",
          }}
        />
      )}
    </AnimatePresence>

    {/* Three actors */}
    <Actor emoji="🏭" size={170} x={ASAHI.x} y={ASAHI.y} label="Asahi · data + order systems" />
    <Actor emoji="🌐" size={120} x={VPN.x} y={VPN.y - 20} label="Remote access / VPN" />
    <Actor
      emoji="🦹"
      size={170}
      x={ATTACKER.x}
      y={ATTACKER.y}
      label="Qilin (RaaS · Russia-linked)"
      labelColor={theme.danger}
    />

    {/* STEP 1 — phishing / vishing with MFA interception */}
    <AnimatePresence>
      {step >= 1 && (
        <>
          <motion.div
            key="phish"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={spring(160, 14)}
            style={{
              position: "absolute",
              left: ATTACKER.x - 110,
              top: ATTACKER.y - 200,
              transform: "translate(-50%, -50%)",
              fontSize: 60,
              lineHeight: 1,
              pointerEvents: "none",
            }}
          >
            📞
          </motion.div>
          <motion.div
            key="phish2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring(160, 14), delay: 0.2 }}
            style={{
              position: "absolute",
              left: ATTACKER.x - 20,
              top: ATTACKER.y - 240,
              transform: "translate(-50%, -50%)",
              fontSize: 60,
              lineHeight: 1,
              pointerEvents: "none",
            }}
          >
            🎣
          </motion.div>
          <motion.div
            key="cred"
            initial={{ opacity: 0, scale: 0, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ ...spring(160, 14), delay: 0.5 }}
            style={{
              position: "absolute",
              left: ATTACKER.x + 100,
              top: ATTACKER.y - 200,
              transform: "translate(-50%, -50%)",
              fontSize: 60,
              lineHeight: 1,
              filter: "drop-shadow(0 6px 12px rgba(245,158,11,0.45))",
              pointerEvents: "none",
            }}
          >
            🪪
          </motion.div>
        </>
      )}
      {step === 1 && (
        <motion.div
          key="step1-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 230,
            textAlign: "center",
            fontSize: 18,
            color: theme.fg,
            fontWeight: 600,
            padding: "0 80px",
            pointerEvents: "none",
          }}
        >
          Credential-based attack — phishing email + voice phishing call,{" "}
          <span style={{ color: theme.warning, fontWeight: 800 }}>MFA intercepted</span>.
        </motion.div>
      )}
    </AnimatePresence>

    {/* STEP 2 — attacker uses stolen creds → VPN → Asahi systems */}
    <AnimatePresence>
      {step >= 2 && (
        <FlyingArrow
          keyId="entry"
          from={ATTACKER}
          to={ASAHI}
          via={VPN}
          color={theme.danger}
          width={6}
        />
      )}
    </AnimatePresence>
    {step === 2 && (
      <motion.div
        key="step2-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 230,
          textAlign: "center",
          fontSize: 18,
          color: theme.fg,
          fontWeight: 600,
          padding: "0 80px",
          pointerEvents: "none",
        }}
      >
        Logged in via remote access. To the system, it looks like a real employee.
      </motion.div>
    )}

    {/* STEP 3 — ransomware deployed in order/shipping systems */}
    <AnimatePresence>
      {step >= 3 && (
        <>
          {[
            { tx: ASAHI.x - 80, ty: ASAHI.y - 60, delay: 0 },
            { tx: ASAHI.x + 90, ty: ASAHI.y - 100, delay: 0.3 },
            { tx: ASAHI.x - 40, ty: ASAHI.y + 110, delay: 0.6 },
            { tx: ASAHI.x + 70, ty: ASAHI.y + 130, delay: 0.9 },
            { tx: ASAHI.x + 140, ty: ASAHI.y + 30, delay: 1.2 },
          ].map((p, i) => (
            <motion.div
              key={`skull-${i}`}
              initial={{ x: ATTACKER.x, y: ATTACKER.y - 40, scale: 0, opacity: 0 }}
              animate={{
                x: [ATTACKER.x, (ATTACKER.x + p.tx) / 2, p.tx],
                y: [ATTACKER.y - 40, Math.min(ATTACKER.y, p.ty) - 120, p.ty],
                scale: [0, 1.1, 1],
                opacity: [0, 1, 1],
              }}
              transition={{ duration: 0.5, delay: p.delay, ease: "easeOut" }}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                fontSize: 52,
                lineHeight: 1,
                filter: "drop-shadow(0 8px 14px rgba(220,38,38,0.5))",
                pointerEvents: "none",
              }}
            >
              💀
            </motion.div>
          ))}
        </>
      )}
    </AnimatePresence>
    {step === 3 && (
      <motion.div
        key="step3-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 230,
          textAlign: "center",
          fontSize: 18,
          color: theme.fg,
          fontWeight: 600,
          padding: "0 80px",
          pointerEvents: "none",
        }}
      >
        Qilin ransomware deployed — targeting{" "}
        <span style={{ color: theme.danger, fontWeight: 800 }}>order &amp; shipping systems</span> directly.
      </motion.div>
    )}

    {/* STEP 4 — 30 facilities offline (visible only during step 4) */}
    <AnimatePresence>
      {step === 4 && (
        <motion.div
          key="facilities"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={spring(140, 16)}
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 230,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
            pointerEvents: "none",
          }}
        >
          <div style={{ display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap", maxWidth: 1400 }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 + i * 0.025, duration: 0.2 }}
                style={{
                  fontSize: 28,
                  lineHeight: 1,
                  filter: "grayscale(1) brightness(0.7)",
                }}
              >
                🏭
              </motion.span>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0 }}
            style={{
              textAlign: "center",
              fontSize: 20,
              color: theme.fg,
              fontWeight: 700,
              padding: "0 80px",
            }}
          >
            <span style={{ color: theme.danger, fontWeight: 900 }}>30 production facilities</span>{" "}
            across Japan offline. Ordering and shipping frozen.
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* STEP 5 — 27GB exfil with specific data types */}
    {step >= 5 && (
      <>
        <Particle keyId="file-fin" emoji="📊" from={ASAHI} to={ATTACKER} size={48} arc={140} delaySec={0} />
        <Particle keyId="file-contract" emoji="📑" from={ASAHI} to={ATTACKER} size={48} arc={180} delaySec={0.35} />
        <Particle keyId="file-id" emoji="🪪" from={ASAHI} to={ATTACKER} size={48} arc={110} delaySec={0.7} />
      </>
    )}
    {step === 5 && (
      <motion.div
        key="step5-label"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 230,
          textAlign: "center",
          padding: "12px 20px",
          background: "rgba(220,38,38,0.10)",
          border: "1px solid rgba(220,38,38,0.40)",
          borderRadius: 12,
          fontSize: 19,
          color: theme.fg,
          fontWeight: 600,
          pointerEvents: "none",
        }}
      >
        <span style={{ color: theme.danger, fontWeight: 900 }}>27GB exfiltrated</span> — financial
        documents, budgets, contracts, employee records including{" "}
        <span style={{ fontStyle: "italic" }}>driver&apos;s licence images</span>.
      </motion.div>
    )}

    {/* STEP 6 — Asahi reverts to manual workarounds + final impact */}
    <AnimatePresence>
      {step >= 6 && (
        <>
          <motion.div
            key="manual"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring(160, 14), delay: 0.3 }}
            style={{
              position: "absolute",
              left: ASAHI.x,
              top: ASAHI.y + 200,
              transform: "translate(-50%, -50%)",
              display: "flex",
              gap: 14,
              fontSize: 50,
              lineHeight: 1,
              filter: "drop-shadow(0 6px 12px rgba(15,23,42,0.20))",
              pointerEvents: "none",
            }}
          >
            <span>📋</span>
            <span>📞</span>
            <span>📠</span>
          </motion.div>
          <motion.div
            key="impact"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring(120, 18), delay: 0.6 }}
            style={{
              position: "absolute",
              left: 80,
              right: 80,
              bottom: 40,
              padding: "16px 28px",
              background: "#ffffff",
              border: "1px solid rgba(15,23,42,0.10)",
              borderRadius: 16,
              boxShadow: "0 12px 28px rgba(15,23,42,0.10)",
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 13,
                color: theme.muted,
                letterSpacing: 2,
                textTransform: "uppercase",
                fontWeight: 700,
                marginBottom: 4,
              }}
            >
              The aftermath
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: theme.fg,
                letterSpacing: -0.3,
                lineHeight: 1.3,
              }}
            >
              Orders taken by{" "}
              <span style={{ color: theme.danger }}>phone, fax and clipboards</span> for weeks.{" "}
              <span style={{ color: theme.danger }}>1.5M+ people</span>&apos; personal data leaked.
              Full recovery target: Feb 2026.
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
  size?: number;
  x: number;
  y: number;
  label?: string;
  labelColor?: string;
}> = ({ emoji, size = 130, x, y, label, labelColor }) => (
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
      gap: 8,
      pointerEvents: "none",
    }}
  >
    <span style={{ fontSize: size, lineHeight: 1, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.15))" }}>
      {emoji}
    </span>
    {label && (
      <span
        style={{
          fontSize: 16,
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
        scale: [0, 1.1, 0.7],
        opacity: [0, 1, 0],
      }}
      transition={{ duration: 1.0, delay: delaySec, ease: "easeInOut" }}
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

const FlyingArrow: React.FC<{
  keyId: string;
  from: Pt;
  to: Pt;
  via: Pt;
  color: string;
  width?: number;
}> = ({ keyId, from, to, via, color, width = 4 }) => (
  <motion.svg
    key={keyId}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.5 }}
    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    width={1920}
    height={1080}
  >
    <defs>
      <marker
        id={`arrowhead-${keyId}`}
        markerWidth="10"
        markerHeight="10"
        refX="8"
        refY="5"
        orient="auto"
      >
        <polygon points="0 0, 10 5, 0 10" fill={color} />
      </marker>
    </defs>
    <motion.path
      d={`M ${from.x} ${from.y} Q ${via.x} ${via.y - 80} ${to.x} ${to.y}`}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeDasharray="14 10"
      fill="none"
      markerEnd={`url(#arrowhead-${keyId})`}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    />
  </motion.svg>
);
