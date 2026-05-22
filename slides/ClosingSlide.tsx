"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { GradientText } from "./components/GradientText";
import { TakeawayQR } from "./components/TakeawayQR";

export const ClosingSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage>
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "grid",
        gridTemplateColumns: "1.2fr 1fr",
        alignItems: "center",
        padding: "0 110px",
        gap: 80,
      }}
    >
      <div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(120, 18)}
          style={{
            fontSize: 76,
            fontWeight: 900,
            letterSpacing: -3,
            lineHeight: 1.1,
            marginBottom: 32,
          }}
        >
          Security isn&apos;t a project.
          <br />
          It&apos;s the{" "}
          <GradientText >
            cost of doing business right.
          </GradientText>
        </motion.div>

        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              key="qs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring(140, 16)}
              style={{
                fontSize: 32,
                color: theme.muted,
                fontWeight: 500,
              }}
            >
              Questions?
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring(140, 16)}
              style={{
                position: "absolute",
                left: 110,
                bottom: 60,
                fontSize: 22,
                color: theme.muted,
                letterSpacing: 3,
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              D&S Weekly · thanks for listening
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ ...spring(140, 16), delay: 0.3 }}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: theme.muted,
            letterSpacing: 3,
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          Scan for your takeaway
        </div>
        <TakeawayQR size={300} showUrl />
        <div
          style={{
            fontSize: 18,
            color: theme.muted,
            textAlign: "center",
            maxWidth: 360,
            lineHeight: 1.4,
            marginTop: 4,
          }}
        >
          One scrollable checklist. Every link from the talk.
          <br />
          Tick boxes as you do them — saves to your phone.
        </div>
      </motion.div>
    </div>
  </SlideStage>
);
