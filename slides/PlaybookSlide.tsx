"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";

import { PLAYBOOK_STAGES } from "./components/StageBar";

interface Stage {
  num: string;
  title: string;
  explain: string;
  example: string;
  emoji: string;
  color: string;
}

// Stage names come from the shared catalogue so the Playbook slide and the
// StageBar pills on every incident slide stay in sync.
const STAGE_DETAIL: Pick<Stage, "explain" | "example" | "emoji">[] = [
  {
    explain: "How they get in the first time.",
    example: "A developer downloads random software — malware copies their browser cookies.",
    emoji: "🎯",
  },
  {
    explain: "How they go from a little access to a lot.",
    example: "Those stolen cookies mean no password, no MFA prompt. They're now logged in as that developer.",
    emoji: "↪️",
  },
  {
    explain: "Where they find the real valuables — usually sitting in plain text.",
    example: "API keys typed into support tickets. Passwords in env-var fields.",
    emoji: "🔑",
  },
  {
    explain: "How one breach turns into hundreds.",
    example: "One vendor held the keys to every customer. One dump exposed them all.",
    emoji: "💥",
  },
];

const STAGES: Stage[] = PLAYBOOK_STAGES.map((s, i) => ({
  num: s.num,
  title: `The ${s.title}`,
  color: s.color,
  ...STAGE_DETAIL[i],
}));

export const PlaybookSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage>
    {/* Header */}
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 0,
        right: 0,
        textAlign: "center",
        padding: "0 80px",
        pointerEvents: "none",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring(120, 18)}
        style={{
          fontSize: 60,
          fontWeight: 900,
          letterSpacing: -2,
          color: theme.fg,
          marginBottom: 6,
        }}
      >
        Why this keeps happening — the playbook
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 26, color: theme.muted, maxWidth: 1400, margin: "0 auto" }}
      >
        Every story you&apos;ll see today is a variant of the same four moves.
      </motion.div>
    </div>

    {/* Four stage cards in a row */}
    <div
      style={{
        position: "absolute",
        left: 80,
        right: 80,
        top: 280,
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr auto 1fr auto 1fr",
        alignItems: "stretch",
        gap: 0,
      }}
    >
      {STAGES.map((s, i) => (
        <React.Fragment key={s.num}>
          <AnimatePresence>
            {step >= i + 1 ? (
              <motion.div
                key={`card-${s.num}`}
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={spring(140, 16)}
                style={{
                  padding: 28,
                  background: "#ffffff",
                  border: `1px solid ${s.color}40`,
                  borderTop: `4px solid ${s.color}`,
                  borderRadius: 16,
                  boxShadow: "0 10px 24px rgba(15,23,42,0.08)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: theme.mono,
                      fontSize: 14,
                      color: s.color,
                      fontWeight: 800,
                      letterSpacing: 2,
                    }}
                  >
                    {s.num}
                  </span>
                  <span style={{ fontSize: 40, lineHeight: 1 }}>{s.emoji}</span>
                </div>
                <div
                  style={{
                    fontSize: 38,
                    fontWeight: 900,
                    color: theme.fg,
                    letterSpacing: -1,
                    lineHeight: 1,
                  }}
                >
                  {s.title}
                </div>
                <div
                  style={{
                    fontSize: 19,
                    color: theme.fgSubtle,
                    lineHeight: 1.4,
                    fontWeight: 600,
                  }}
                >
                  {s.explain}
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.3 }}
                  style={{
                    fontSize: 15,
                    color: theme.muted,
                    fontStyle: "italic",
                    lineHeight: 1.45,
                    paddingTop: 6,
                    borderTop: "1px dashed rgba(15,23,42,0.10)",
                  }}
                >
                  e.g. {s.example}
                </motion.div>
              </motion.div>
            ) : (
              <div key={`placeholder-${s.num}`} />
            )}
          </AnimatePresence>

          {/* Arrow between cards (except after the last one) */}
          {i < STAGES.length - 1 && (
            <AnimatePresence>
              {step >= i + 2 ? (
                <motion.div
                  key={`arrow-${i}`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...spring(180, 14), delay: 0.1 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 36,
                    fontSize: 28,
                    color: theme.accent,
                    fontWeight: 800,
                  }}
                >
                  →
                </motion.div>
              ) : (
                <div key={`arrow-placeholder-${i}`} style={{ width: 36 }} />
              )}
            </AnimatePresence>
          )}
        </React.Fragment>
      ))}
    </div>

    {/* Closing punchline after all 4 stages */}
    <AnimatePresence>
      {step >= 5 && (
        <motion.div
          key="punchline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(120, 18)}
          style={{
            position: "absolute",
            left: 80,
            right: 80,
            bottom: 70,
            textAlign: "center",
            padding: "24px 36px",
            background:
              "linear-gradient(135deg, rgba(37,128,196,0.10), rgba(167,139,250,0.10))",
            border: "1px solid rgba(37,128,196,0.35)",
            borderRadius: 18,
            fontSize: 32,
            fontWeight: 700,
            color: theme.fg,
            letterSpacing: -0.5,
            lineHeight: 1.3,
          }}
        >
          Every story you&apos;ll see today fits{" "}
          <span style={{ color: theme.accent, fontWeight: 800 }}>this same shape.</span>
        </motion.div>
      )}
    </AnimatePresence>
  </SlideStage>
);
