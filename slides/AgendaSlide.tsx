"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { GradientText } from "./components/GradientText";

const ITEMS = [
  { title: "Phishing", sub: "the 2026 headline number" },
  { title: "2FA bypass", sub: "the kit you can rent for $120/mo" },
  { title: "Closer to home: Japan", sub: "Asahi · Askul · Nagoya Port" },
  { title: "Supply chain era", sub: "axios · node-ipc · Adobe · Vercel" },
  { title: "AI as a leak surface", sub: "the secret you typed last week" },
  { title: "Fixes", sub: "personal + agency · what we ship Monday" },
];

export const AgendaSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage>
    <div style={{ padding: "90px 130px" }}>
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={spring(120, 18)}
        style={{
          fontSize: 84,
          fontWeight: 900,
          letterSpacing: -2.5,
          marginBottom: 50,
        }}
      >
        <GradientText >
          Today
        </GradientText>
      </motion.div>
      <AnimatePresence>
        {ITEMS.map((item, i) =>
          step >= i + 1 ? (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={spring(140, 16)}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 28,
                marginBottom: 22,
                color: theme.fg,
              }}
            >
              <span
                style={{
                  fontFamily: theme.mono,
                  fontSize: 28,
                  color: theme.muted,
                  fontWeight: 600,
                  minWidth: 48,
                }}
              >
                0{i + 1}
              </span>
              <div>
                <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: -1 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 24, color: theme.muted, fontWeight: 400 }}>
                  {item.sub}
                </div>
              </div>
            </motion.div>
          ) : null
        )}
      </AnimatePresence>
    </div>
  </SlideStage>
);
