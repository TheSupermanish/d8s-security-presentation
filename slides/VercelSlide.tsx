"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { StageBar } from "./components/StageBar";

// 5 actors in a horizontal chain so the audience can literally watch the
// attacker walk from one hop to the next.
const DEV = { x: 190, y: 620 };
const CONTEXT = { x: 520, y: 620 };
const VEMP = { x: 870, y: 620 };
const VERCEL = { x: 1220, y: 620 };
const ATTACKER = { x: 1640, y: 620 };

export const VercelSlide: React.FC<SlideProps> = ({ step }) => (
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
        <StageBar active={[1, 2, 3, 4]} />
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
        Vercel — one Roblox cheat, $2M dump
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 22, color: theme.muted }}
      >
        Feb → April 2026 · Context.ai → Vercel · Lumma Stealer chain
      </motion.div>
    </div>

    {/* Red flash from the data-exfil step onwards */}
    <AnimatePresence>
      {step >= 6 && (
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

    {/* The five actors in a row */}
    <Actor emoji="🧑‍💻" x={DEV.x} y={DEV.y} label="Context.ai dev" />
    <Actor emoji="💬" x={CONTEXT.x} y={CONTEXT.y} label="Context.ai" />
    <Actor emoji="🧑‍💼" x={VEMP.x} y={VEMP.y} label="Vercel employee" />
    <Actor emoji="▲" x={VERCEL.x} y={VERCEL.y} label="Vercel platform" labelColor={theme.user} />

    {/* STEP 1 — Roblox + Lumma Stealer */}
    <AnimatePresence>
      {step >= 1 && (
        <>
          <motion.div
            key="game"
            initial={{ opacity: 0, scale: 0, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={spring(180, 14)}
            style={{
              position: "absolute",
              left: DEV.x - 50,
              top: DEV.y - 190,
              transform: "translate(-50%, -50%)",
              fontSize: 64,
              lineHeight: 1,
              pointerEvents: "none",
            }}
          >
            🎮
          </motion.div>
          <motion.div
            key="malware"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ ...spring(180, 14), delay: 0.3 }}
            style={{
              position: "absolute",
              left: DEV.x + 50,
              top: DEV.y - 190,
              transform: "translate(-50%, -50%)",
              fontSize: 64,
              lineHeight: 1,
              filter: "drop-shadow(0 8px 16px rgba(220,38,38,0.45))",
              pointerEvents: "none",
            }}
          >
            💀
          </motion.div>
        </>
      )}
      {step === 1 && (
        <motion.div
          key="step1-label"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            position: "absolute",
            left: DEV.x - 200,
            top: DEV.y - 300,
            width: 400,
            textAlign: "center",
            fontSize: 17,
            color: theme.danger,
            fontWeight: 700,
            pointerEvents: "none",
          }}
        >
          Searching{" "}
          <span style={{ fontFamily: theme.mono, fontWeight: 800 }}>
            &quot;Roblox auto-farm script&quot;
          </span>
          .
          <br />
          Lumma Stealer was hidden inside the download.
        </motion.div>
      )}
    </AnimatePresence>

    {/* STEP 2 — credentials exfil to attacker */}
    <AnimatePresence>
      {step >= 2 && (
        <motion.div
          key="attacker"
          initial={{ x: 2100, y: ATTACKER.y, opacity: 0, scale: 0.6 }}
          animate={{ x: ATTACKER.x, y: ATTACKER.y, opacity: 1, scale: 1 }}
          transition={{ ...spring(140, 16), duration: 0.6 }}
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
          <span style={{ fontSize: 130, lineHeight: 1, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.25))" }}>
            🦹
          </span>
          <span style={{ fontSize: 16, color: theme.danger, fontWeight: 700, whiteSpace: "nowrap" }}>
            Attacker
          </span>
        </motion.div>
      )}
    </AnimatePresence>
    {step >= 2 && (
      <>
        <Particle keyId="loot-cookie" emoji="🍪" from={DEV} to={ATTACKER} size={48} arc={200} delaySec={0.3} />
        <Particle keyId="loot-gw" emoji="🔑" from={DEV} to={ATTACKER} size={48} arc={170} delaySec={0.6} />
        <Particle keyId="loot-oauth" emoji="📋" from={DEV} to={ATTACKER} size={48} arc={140} delaySec={0.9} />
      </>
    )}
    {step === 2 && (
      <motion.div
        key="step2-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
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
        Cookies, Google Workspace creds, OAuth tokens for{" "}
        <span style={{ fontFamily: theme.mono }}>Supabase</span>,{" "}
        <span style={{ fontFamily: theme.mono }}>Datadog</span>,{" "}
        <span style={{ fontFamily: theme.mono }}>Authkit</span> — all in seconds.
      </motion.div>
    )}

    {/* STEP 3 — OAuth abuse: the "Allow All" permission scope */}
    <AnimatePresence>
      {step >= 3 && (
        <motion.div
          key="oauth-badge"
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={spring(160, 14)}
          style={{
            position: "absolute",
            left: CONTEXT.x,
            top: CONTEXT.y - 200,
            transform: "translate(-50%, -50%)",
            padding: "8px 14px",
            background: "rgba(234,88,12,0.10)",
            border: "2px solid rgba(234,88,12,0.55)",
            borderRadius: 10,
            fontFamily: theme.mono,
            fontSize: 16,
            fontWeight: 800,
            color: theme.warning,
            letterSpacing: 1,
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          OAuth: Allow All · Google Drive
        </motion.div>
      )}
    </AnimatePresence>
    {step >= 3 && (
      <FlyingArrow
        keyId="atk-to-ctx"
        from={ATTACKER}
        to={CONTEXT}
        via={{ x: (ATTACKER.x + CONTEXT.x) / 2, y: ATTACKER.y - 90 }}
        color={theme.danger}
        delaySec={0.2}
      />
    )}
    {step === 3 && (
      <motion.div
        key="step3-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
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
        Context.ai had been granted{" "}
        <span style={{ color: theme.warning, fontWeight: 800 }}>&quot;Allow All&quot;</span>{" "}
        access to a Vercel employee&apos;s Google Drive.
      </motion.div>
    )}

    {/* STEP 4 — pivot to Vercel employee */}
    {step >= 4 && (
      <FlyingArrow
        keyId="ctx-to-vemp"
        from={CONTEXT}
        to={VEMP}
        via={{ x: (CONTEXT.x + VEMP.x) / 2, y: CONTEXT.y - 80 }}
        color={theme.danger}
        delaySec={0}
      />
    )}
    <AnimatePresence>
      {step >= 4 && (
        <motion.div
          key="vemp-pwned"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring(180, 14), delay: 0.6 }}
          style={{
            position: "absolute",
            left: VEMP.x,
            top: VEMP.y + 110,
            transform: "translate(-50%, 0)",
            fontSize: 12,
            color: theme.danger,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            padding: "3px 10px",
            background: "rgba(220,38,38,0.12)",
            border: "1px solid rgba(220,38,38,0.45)",
            borderRadius: 6,
            pointerEvents: "none",
          }}
        >
          Account taken over
        </motion.div>
      )}
    </AnimatePresence>
    {step === 4 && (
      <motion.div
        key="step4-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0 }}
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
        Attacker becomes the Vercel employee. Their Google Workspace → their Vercel account.
      </motion.div>
    )}

    {/* STEP 5 — into Vercel platform */}
    {step >= 5 && (
      <FlyingArrow
        keyId="vemp-to-vercel"
        from={VEMP}
        to={VERCEL}
        via={{ x: (VEMP.x + VERCEL.x) / 2, y: VEMP.y - 70 }}
        color={theme.danger}
        delaySec={0}
      />
    )}
    {step === 5 && (
      <motion.div
        key="step5-label"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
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
        Inside Vercel. Pivoting laterally through internal systems.
      </motion.div>
    )}

    {/* STEP 6 — env vars dumped to attacker */}
    {step >= 6 && (
      <>
        <Particle keyId="env-aws" emoji="🔑" from={VERCEL} to={ATTACKER} size={50} arc={120} delaySec={0} />
        <Particle keyId="env-db" emoji="🗝️" from={VERCEL} to={ATTACKER} size={50} arc={150} delaySec={0.3} />
        <Particle keyId="env-jwt" emoji="🔐" from={VERCEL} to={ATTACKER} size={50} arc={100} delaySec={0.6} />
      </>
    )}
    {step === 6 && (
      <motion.div
        key="step6-banner"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0 }}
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
        Plaintext env vars dumped —{" "}
        <span style={{ color: theme.danger, fontWeight: 800, fontFamily: theme.mono }}>
          AWS_KEY, DATABASE_URL, JWT_SECRET
        </span>
        , signing keys. Not marked &quot;sensitive&quot; → not encrypted at rest.
      </motion.div>
    )}

    {/* STEP 7 — escalation: source code + DB key + $2M on BreachForums + Drift callback */}
    {step >= 7 && (
      <>
        <Particle keyId="src" emoji="📜" from={VERCEL} to={ATTACKER} size={56} arc={150} delaySec={0} />
        <Particle keyId="db" emoji="💾" from={VERCEL} to={ATTACKER} size={56} arc={120} delaySec={0.4} />
      </>
    )}
    <AnimatePresence>
      {step >= 7 && (
        <motion.div
          key="impact"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...spring(120, 18), delay: 0.5 }}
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
              fontSize: 14,
              color: theme.muted,
              letterSpacing: 2,
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 4,
            }}
          >
            On sale
          </div>
          <div style={{ fontSize: 24, fontWeight: 900, color: theme.fg, letterSpacing: -0.5, lineHeight: 1.25 }}>
            Vercel database access key + portions of source code listed for{" "}
            <span style={{ color: theme.danger }}>$2M on BreachForums</span>.
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.0, duration: 0.5 }}
            style={{
              marginTop: 10,
              padding: "8px 12px",
              background: "rgba(234,88,12,0.08)",
              border: "1px solid rgba(234,88,12,0.35)",
              borderRadius: 10,
              fontSize: 15,
              color: theme.fg,
              lineHeight: 1.4,
            }}
          >
            <span
              style={{
                color: theme.warning,
                fontWeight: 800,
                letterSpacing: 1.5,
                textTransform: "uppercase",
                fontSize: 11,
                marginRight: 8,
              }}
            >
              5 months earlier · Aug 2025
            </span>
            <strong>Salesloft / Drift</strong> hit the same way — stolen OAuth tokens cascaded into{" "}
            <strong>700+ Salesforce instances</strong>: Cloudflare, Google, Palo Alto, Zscaler, Tenable, CyberArk.
          </motion.div>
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
    <span style={{ fontSize: 130, lineHeight: 1, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.15))" }}>
      {emoji}
    </span>
    {label && (
      <span
        style={{
          fontSize: 15,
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
  delaySec?: number;
}> = ({ keyId, from, to, via, color, delaySec = 0 }) => (
  <motion.svg
    key={keyId}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.4, delay: delaySec }}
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
      d={`M ${from.x} ${from.y} Q ${via.x} ${via.y} ${to.x} ${to.y}`}
      stroke={color}
      strokeWidth={4}
      strokeLinecap="round"
      strokeDasharray="14 10"
      fill="none"
      markerEnd={`url(#arrowhead-${keyId})`}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.7, ease: "easeInOut", delay: delaySec }}
    />
  </motion.svg>
);
