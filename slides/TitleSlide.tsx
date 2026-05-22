"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";

export const TitleSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage showLogo={false}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 36,
        padding: "0 120px",
      }}
    >
      <motion.img
        src="/logo.png"
        alt="D&S"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={spring(140, 14)}
        style={{
          width: 200,
          height: 200,
          objectFit: "contain",
          filter: "drop-shadow(0 18px 36px rgba(15,23,42,0.15))",
        }}
      />

      <AnimatePresence>
        {step >= 1 && (
          <motion.div
            key="title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(120, 18)}
            style={{
              fontSize: 124,
              fontWeight: 900,
              letterSpacing: -4,
              textAlign: "center",
              lineHeight: 1,
              color: theme.fg,
            }}
          >
            Security Right Now
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            key="sub"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={spring(120, 18)}
            style={{
              fontSize: 38,
              color: theme.muted,
              textAlign: "center",
              fontWeight: 500,
              maxWidth: 1300,
            }}
          >
            What broke in 2026 · personal + agency fixes
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {step >= 3 && (
          <motion.div
            key="footer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "absolute",
              bottom: 80,
              fontSize: 22,
              color: theme.muted,
              letterSpacing: 4,
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            D&S Weekly · 2026
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  </SlideStage>
);
