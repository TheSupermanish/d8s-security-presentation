"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { GradientText } from "./components/GradientText";
import { CountUp } from "./components/CountUp";
import { ConfettiBurst } from "./components/ConfettiBurst";
import { StageBar } from "./components/StageBar";

const USER = { x: 380, y: 640 };
const EMAIL_REST = { x: 980, y: 420 };
const FAKE_SITE = { x: 980, y: 760 };
const ATTACKER = { x: 1540, y: 640 };

export const PhishingSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage>
    <AnimatePresence>
      {step >= 4 && (
        <motion.div
          key="redflash"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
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

    {step < 5 && (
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
        <div style={{ marginBottom: 14 }}>
          <StageBar active={[1, 2]} />
        </div>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(120, 18)}
          style={{
            fontSize: 68,
            fontWeight: 900,
            letterSpacing: -2,
            marginBottom: 10,
          }}
        >
          <GradientText >Phishing</GradientText>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ fontSize: 30, color: theme.muted }}
        >
          One click. One typed password. Game over.
        </motion.div>
      </div>
    )}

    {step < 5 && (
      <>
        <Actor name="user" emoji="🧑" size={200} x={USER.x} y={USER.y} label="You" labelColor={theme.user} />

        <AnimatePresence>
          {step >= 1 && step < 5 && (
            <motion.div
              key="email"
              initial={{ x: 1900, y: -120, scale: 0.4, rotate: -25, opacity: 0 }}
              animate={{ x: EMAIL_REST.x, y: EMAIL_REST.y, scale: 1, rotate: 0, opacity: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={spring(80, 14)}
              style={posStyle()}
            >
              <GlyphInner emoji="📧" size={150} label="🎁 You won! Click here" labelColor={theme.warning} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 2 && step < 5 && (
            <motion.div
              key="fakesite"
              initial={{ x: FAKE_SITE.x, y: FAKE_SITE.y, scale: 0, opacity: 0 }}
              animate={{ x: FAKE_SITE.x, y: FAKE_SITE.y, scale: 1, opacity: 1 }}
              transition={spring(120, 16)}
              style={posStyle()}
            >
              <GlyphInner emoji="🕸️" size={180} label="not-bank.com" labelColor={theme.danger} />
            </motion.div>
          )}
        </AnimatePresence>

        {step >= 1 && step < 5 && (
          <motion.div
            key="key"
            initial={{ x: USER.x, y: USER.y - 180, scale: 0 }}
            animate={
              step < 3
                ? { x: USER.x, y: USER.y - 180, scale: 1 }
                : step === 3
                ? { x: FAKE_SITE.x, y: FAKE_SITE.y - 100, scale: 0.9 }
                : { x: ATTACKER.x, y: ATTACKER.y - 200, scale: 1.1 }
            }
            transition={spring(60, 14)}
            style={posStyle()}
          >
            <span style={glyphStyle(90)}>🔑</span>
          </motion.div>
        )}

        <AnimatePresence>
          {step >= 4 && step < 5 && (
            <motion.div
              key="attacker"
              initial={{ x: ATTACKER.x, y: ATTACKER.y, scale: 0, opacity: 0 }}
              animate={{ x: ATTACKER.x, y: ATTACKER.y, scale: 1, opacity: 1 }}
              transition={spring(160, 12)}
              style={posStyle()}
            >
              <GlyphInner emoji="🦹" size={200} label="Attacker" labelColor={theme.danger} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 4 && step < 5 && (
            <motion.div
              key="stolen"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring(180, 12)}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 260,
                textAlign: "center",
                fontSize: 200,
                fontWeight: 900,
                color: theme.danger,
                letterSpacing: 10,
                textShadow: "0 8px 40px rgba(239,68,68,0.6)",
                pointerEvents: "none",
              }}
            >
              STOLEN
            </motion.div>
          )}
        </AnimatePresence>
      </>
    )}

    {/* Step 5: The headline — Microsoft's April 2026 AITM campaign */}
    <AnimatePresence>
      {step >= 5 && (
        <motion.div
          key="headline"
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
            gap: 24,
            padding: "0 120px",
          }}
        >
          <div
            style={{
              fontSize: 24,
              color: theme.muted,
              letterSpacing: 3,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            April 14–16, 2026 · Microsoft Defender telemetry
          </div>

          <motion.div
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={spring(140, 12)}
            style={{
              fontSize: 320,
              fontWeight: 900,
              letterSpacing: -10,
              lineHeight: 1,
            }}
          >
            <GradientText >
              <CountUp to={35000} />
            </GradientText>
          </motion.div>

          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: theme.fg,
              textAlign: "center",
              letterSpacing: -1,
              lineHeight: 1.3,
              maxWidth: 1400,
            }}
          >
            users hit by a single AITM phishing campaign
            <br />
            <span style={{ color: theme.muted, fontWeight: 500, fontSize: 32 }}>
              across 13,000 organizations · 26 countries · 3 days
            </span>
          </div>

          <ConfettiBurst
            x={960}
            y={540}
            emojis={["🚨", "💀", "💸", "📧", "🎣", "💥"]}
            count={22}
            radius={620}
            seed={7}
          />
        </motion.div>
      )}
    </AnimatePresence>
  </SlideStage>
);

// ---- helpers ----

function posStyle(): React.CSSProperties {
  return { position: "absolute", left: 0, top: 0 };
}

function glyphStyle(size: number): React.CSSProperties {
  return {
    fontSize: size,
    lineHeight: 1,
    filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.5))",
    display: "block",
  };
}

const Actor: React.FC<{
  name: string;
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
    <span style={glyphStyle(size)}>{emoji}</span>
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
