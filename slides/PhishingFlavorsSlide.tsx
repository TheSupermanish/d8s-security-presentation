"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { StageBar } from "./components/StageBar";

const USER = { x: 960, y: 560 };

interface Lure {
  icon: string;
  name: string;
  pos: { x: number; y: number };
  badge: string;
  example: string;
}

const LURES: Lure[] = [
  {
    icon: "📧",
    name: "Phishing",
    pos: { x: 960, y: 280 },
    badge: "Email",
    example: '"Your Microsoft 365 password expires today — click here."',
  },
  {
    icon: "📞",
    name: "Vishing",
    pos: { x: 1500, y: 560 },
    badge: "Voice call",
    example: '"This is IT support. Your account is locked — read me your MFA code."',
  },
  {
    icon: "💬",
    name: "Smishing",
    pos: { x: 960, y: 770 },
    badge: "SMS",
    example: '"USPS: package undeliverable. Confirm address: bit.ly/usps-…"',
  },
  {
    icon: "🔲",
    name: "Quishing",
    pos: { x: 420, y: 560 },
    badge: "QR code",
    example: '"Scan to claim your free coffee" — sticker over the real parking-meter QR.',
  },
];

export const PhishingFlavorsSlide: React.FC<SlideProps> = ({ step }) => (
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
        <StageBar active={[1]} />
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
        Four ways they reach you
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 22, color: theme.muted }}
      >
        Same trick, four front doors.
      </motion.div>
    </div>

    {/* User in the centre */}
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={spring(160, 14)}
      style={{
        position: "absolute",
        left: USER.x,
        top: USER.y,
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 8,
        pointerEvents: "none",
        zIndex: 3,
      }}
    >
      <span style={{ fontSize: 140, lineHeight: 1, filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.18))" }}>
        🧑
      </span>
      <span style={{ fontSize: 16, color: theme.user, fontWeight: 700 }}>You</span>
    </motion.div>

    {/* Connecting lines + each lure */}
    <AnimatePresence>
      {LURES.map((l, i) =>
        step >= i + 1 ? (
          <React.Fragment key={l.name}>
            {/* Arrow line from lure pointing at user */}
            <motion.svg
              key={`line-${l.name}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
              }}
              width={1920}
              height={1080}
            >
              <motion.line
                x1={l.pos.x}
                y1={l.pos.y}
                x2={USER.x}
                y2={USER.y}
                stroke={theme.danger}
                strokeWidth={2.5}
                strokeDasharray="10 8"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 0.6 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
            </motion.svg>

            {/* Lure card */}
            <motion.div
              key={`lure-${l.name}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring(160, 14)}
              style={{
                position: "absolute",
                left: l.pos.x,
                top: l.pos.y,
                transform: "translate(-50%, -50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 6,
                pointerEvents: "none",
                zIndex: 2,
              }}
            >
              <span
                style={{
                  fontSize: 92,
                  lineHeight: 1,
                  filter: "drop-shadow(0 10px 18px rgba(220,38,38,0.30))",
                }}
              >
                {l.icon}
              </span>
              <span
                style={{
                  fontSize: 13,
                  letterSpacing: 1.8,
                  textTransform: "uppercase",
                  color: theme.muted,
                  fontWeight: 700,
                  fontFamily: theme.mono,
                }}
              >
                {l.badge}
              </span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: theme.fg,
                  letterSpacing: -0.5,
                }}
              >
                {l.name}
              </span>
              <span
                style={{
                  fontSize: 14,
                  color: theme.fgSubtle,
                  fontStyle: "italic",
                  maxWidth: 320,
                  textAlign: "center",
                  lineHeight: 1.3,
                  marginTop: 2,
                }}
              >
                {l.example}
              </span>
            </motion.div>
          </React.Fragment>
        ) : null
      )}
    </AnimatePresence>

    {/* Closing punchline after all four flavours */}
    <AnimatePresence>
      {step >= 5 && (
        <motion.div
          key="punchline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(120, 18)}
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 30,
            textAlign: "center",
            padding: "14px 28px",
            background:
              "linear-gradient(135deg, rgba(37,128,196,0.12), rgba(167,139,250,0.12))",
            border: "1px solid rgba(37,128,196,0.40)",
            borderRadius: 16,
            fontSize: 20,
            fontWeight: 700,
            color: theme.fg,
            letterSpacing: -0.3,
            lineHeight: 1.35,
          }}
        >
          All four are phishing —{" "}
          <span style={{ color: theme.accent, fontWeight: 800 }}>
            different medium, same goal:
          </span>{" "}
          your click, your number, your codes.
        </motion.div>
      )}
    </AnimatePresence>
  </SlideStage>
);
