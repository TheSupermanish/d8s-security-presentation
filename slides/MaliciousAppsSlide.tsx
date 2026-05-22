"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { StageBar } from "./components/StageBar";

const USER = { x: 280, y: 620 };
const APP = { x: 800, y: 620 };
const ATTACKER = { x: 1620, y: 620 };

export const MaliciousAppsSlide: React.FC<SlideProps> = ({ step }) => (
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
          fontSize: 50,
          fontWeight: 800,
          letterSpacing: -1.5,
          color: theme.fg,
          marginBottom: 4,
        }}
      >
        Malicious apps — the Trojan you installed
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 22, color: theme.muted }}
      >
        Free PDF editor · &quot;AI Helper&quot; browser extension · Roblox cheat · fake banking app.
      </motion.div>
    </div>

    {/* Red flash on malware activation */}
    <AnimatePresence>
      {step >= 4 && (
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

    {/* User */}
    <Actor emoji="🧑" x={USER.x} y={USER.y} label="You" labelColor={theme.user} />

    {/* The app — appears at step 1 */}
    <AnimatePresence>
      {step >= 1 && (
        <motion.div
          key="app"
          initial={{ opacity: 0, scale: 0, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={spring(160, 14)}
          style={{
            position: "absolute",
            left: APP.x,
            top: APP.y,
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: 150, lineHeight: 1, filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.20))" }}>
            📱
          </span>
          <span
            style={{
              fontFamily: theme.mono,
              fontSize: 18,
              color: theme.fg,
              fontWeight: 700,
              background: "rgba(37,128,196,0.10)",
              border: "1px solid rgba(37,128,196,0.35)",
              padding: "5px 12px",
              borderRadius: 8,
              whiteSpace: "nowrap",
            }}
          >
            FreePDFEditor Pro
          </span>
          <span style={{ fontSize: 14, color: theme.success, fontWeight: 700 }}>
            ⭐ 4.8 · 100k+ installs · Free
          </span>
        </motion.div>
      )}
    </AnimatePresence>
    {step === 1 && (
      <motion.div
        key="step1-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 230,
          textAlign: "center",
          fontSize: 19,
          color: theme.fg,
          fontWeight: 600,
          padding: "0 80px",
          pointerEvents: "none",
        }}
      >
        Looks legit. Highly rated. Free. You tap install.
      </motion.div>
    )}

    {/* STEP 2 — permission dialog appears */}
    <AnimatePresence>
      {step >= 2 && (
        <motion.div
          key="permission-dialog"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={spring(160, 16)}
          style={{
            position: "absolute",
            left: APP.x,
            top: APP.y - 280,
            transform: "translate(-50%, -50%)",
            background: "#ffffff",
            border: "1px solid rgba(15,23,42,0.10)",
            borderRadius: 16,
            padding: "18px 22px",
            boxShadow: "0 16px 36px rgba(15,23,42,0.18)",
            minWidth: 420,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontSize: 12,
              color: theme.muted,
              letterSpacing: 2,
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 8,
            }}
          >
            FreePDFEditor would like to:
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 4 }}>
            {[
              "Read & modify all your files",
              "Access your contacts & SMS",
              "Read & change browser history",
              "Stay running in background",
            ].map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.12 }}
                style={{
                  fontSize: 16,
                  color: theme.fg,
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  fontFamily: theme.mono,
                }}
              >
                <span style={{ color: theme.warning, fontWeight: 800 }}>✓</span>
                {p}
              </motion.li>
            ))}
          </ul>
          <div style={{ display: "flex", gap: 8, marginTop: 14, justifyContent: "flex-end" }}>
            <span
              style={{
                fontSize: 14,
                color: theme.muted,
                padding: "6px 14px",
                border: "1px solid rgba(15,23,42,0.15)",
                borderRadius: 8,
              }}
            >
              Deny
            </span>
            <motion.span
              initial={{ background: "#2580c4" }}
              animate={
                step >= 3
                  ? { background: ["#2580c4", "#16a34a", "#16a34a"], scale: [1, 1.05, 1] }
                  : { background: "#2580c4" }
              }
              transition={{ delay: 0.3, duration: 0.6 }}
              style={{
                fontSize: 14,
                color: "#ffffff",
                padding: "6px 16px",
                borderRadius: 8,
                fontWeight: 700,
              }}
            >
              Allow All
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    {step === 2 && (
      <motion.div
        key="step2-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 230,
          textAlign: "center",
          fontSize: 19,
          color: theme.fg,
          fontWeight: 600,
          padding: "0 80px",
          pointerEvents: "none",
        }}
      >
        Permissions look obviously too much. But the app is free and the prompt is in the way.
      </motion.div>
    )}

    {/* STEP 3 — user taps Allow All */}
    {step === 3 && (
      <motion.div
        key="step3-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 230,
          textAlign: "center",
          fontSize: 19,
          color: theme.fg,
          fontWeight: 600,
          padding: "0 80px",
          pointerEvents: "none",
        }}
      >
        You tap{" "}
        <span style={{ color: theme.success, fontWeight: 800, fontFamily: theme.mono }}>
          Allow All
        </span>
        . The app starts working — and the malware quietly starts too.
      </motion.div>
    )}

    {/* STEP 4 — malware activates inside the app */}
    <AnimatePresence>
      {step >= 4 && (
        <motion.div
          key="malware"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={spring(180, 14)}
          style={{
            position: "absolute",
            left: APP.x + 85,
            top: APP.y - 80,
            transform: "translate(-50%, -50%)",
            fontSize: 70,
            lineHeight: 1,
            filter: "drop-shadow(0 8px 16px rgba(220,38,38,0.55))",
            pointerEvents: "none",
          }}
        >
          💀
        </motion.div>
      )}
    </AnimatePresence>

    {/* Attacker arrives at step 4 */}
    <AnimatePresence>
      {step >= 4 && (
        <motion.div
          key="attacker"
          initial={{ x: 2100, y: ATTACKER.y, opacity: 0, scale: 0.6 }}
          animate={{ x: ATTACKER.x, y: ATTACKER.y, opacity: 1, scale: 1 }}
          transition={{ ...spring(140, 16), duration: 0.6, delay: 0.2 }}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: "translate(-50%, -50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            pointerEvents: "none",
          }}
        >
          <span style={{ fontSize: 140, lineHeight: 1, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.25))" }}>
            🦹
          </span>
          <span style={{ fontSize: 16, color: theme.danger, fontWeight: 700 }}>Attacker</span>
        </motion.div>
      )}
    </AnimatePresence>

    {/* STEP 5 — data exfil to attacker */}
    {step >= 5 && (
      <>
        <Particle keyId="exfil-cookie" emoji="🍪" from={APP} to={ATTACKER} size={50} arc={160} delaySec={0} />
        <Particle keyId="exfil-sms" emoji="💬" from={APP} to={ATTACKER} size={50} arc={130} delaySec={0.35} />
        <Particle keyId="exfil-2fa" emoji="🔢" from={APP} to={ATTACKER} size={50} arc={100} delaySec={0.7} />
        <Particle keyId="exfil-pw" emoji="🔑" from={APP} to={ATTACKER} size={50} arc={180} delaySec={1.05} />
      </>
    )}
    {step === 5 && (
      <motion.div
        key="step5-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: 230,
          textAlign: "center",
          padding: "12px 22px",
          background: "rgba(220,38,38,0.10)",
          border: "1px solid rgba(220,38,38,0.40)",
          borderRadius: 12,
          fontSize: 19,
          color: theme.fg,
          fontWeight: 600,
          pointerEvents: "none",
        }}
      >
        Browser cookies. SMS messages (and your 2FA codes). Saved passwords. All sent home,{" "}
        <span style={{ color: theme.danger, fontWeight: 800 }}>silently</span>, while the app works fine.
      </motion.div>
    )}

    {/* STEP 6 — final impact card */}
    <AnimatePresence>
      {step >= 6 && (
        <motion.div
          key="impact"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(120, 18)}
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 50,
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
              fontSize: 12,
              color: theme.muted,
              letterSpacing: 2,
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            The rule
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: theme.fg, letterSpacing: -0.3, lineHeight: 1.3 }}>
            Free + 5-star + permissions you didn&apos;t expect ={" "}
            <span style={{ color: theme.danger }}>back away.</span>
          </div>
          <div style={{ fontSize: 16, color: theme.muted, marginTop: 6 }}>
            Browser extensions, mobile apps, desktop freebies — same playbook, three different stores.
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </SlideStage>
);

// ---- helpers ----

const Actor: React.FC<{
  emoji: string;
  x: number;
  y: number;
  label?: string;
  labelColor?: string;
}> = ({ emoji, x, y, label, labelColor }) => (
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
    <span style={{ fontSize: 150, lineHeight: 1, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.18))" }}>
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
