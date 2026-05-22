"use client";

import React from "react";
import { motion } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { PLAYBOOK_STAGES } from "./components/StageBar";

interface Incident {
  date: string;
  name: string;
  oneliner: string;
  stages: number[]; // which playbook stages this hit (1-4)
}

const INCIDENTS: Incident[] = [
  {
    date: "Feb 2025",
    name: "Bybit",
    oneliner:
      "Largest crypto heist in history — $1.5B in ETH drained after Lazarus tampered with the Safe{Wallet} UI on a dev's machine.",
    stages: [1, 4],
  },
  {
    date: "April 2025",
    name: "Marks & Spencer",
    oneliner:
      "Scattered Spider vished a TCS contractor → DragonForce ransomware → online sales offline for weeks. ~£300M loss.",
    stages: [1, 2, 3],
  },
  {
    date: "May 2025",
    name: "Coinbase",
    oneliner:
      "Insider job — overseas support agents bribed to leak ~70k customer records. Attacker demanded $20M; Coinbase put up a $20M bounty for them instead.",
    stages: [1, 3],
  },
  {
    date: "July 2025",
    name: "SharePoint ToolShell",
    oneliner:
      "Microsoft SharePoint on-prem RCE (CVE-2025-53770) actively exploited — government agencies and financial institutions confirmed hit.",
    stages: [1, 3],
  },
  {
    date: "Aug 2025",
    name: "Salesloft / Drift",
    oneliner:
      "OAuth tokens stolen from Drift's AWS → cascaded into 700+ Salesforce tenants: Cloudflare, Google, Palo Alto, Zscaler, Tenable, CyberArk.",
    stages: [1, 4],
  },
  {
    date: "Sept–Oct 2025",
    name: "Oracle EBS / Clop",
    oneliner:
      "Clop chained an Oracle E-Business Suite zero-day → GlobalLogic + others breached → extortion demands up to $50M.",
    stages: [1, 3],
  },
  {
    date: "2025–ongoing",
    name: "Slopsquatting",
    oneliner:
      "AI coding assistants hallucinate non-existent package names 5–30% of the time. Attackers register those names and publish malware. Devs run npm install on what the AI suggested.",
    stages: [1, 4],
  },
  {
    date: "2026",
    name: "Linux 9-year sleeper bug",
    oneliner:
      "CVE-2026-46333 — privilege escalation hiding undetected in the Linux kernel since 2017. Default Debian, Fedora, Ubuntu all affected.",
    stages: [1],
  },
];

const stageColor = (n: number) => PLAYBOOK_STAGES[n - 1]?.color ?? theme.muted;
const stageTitle = (n: number) => PLAYBOOK_STAGES[n - 1]?.title ?? "";

export const RollCallSlide: React.FC<SlideProps> = ({ step }) => (
  <SlideStage>
    {/* Header */}
    <div
      style={{
        position: "absolute",
        top: 60,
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
          fontSize: 56,
          fontWeight: 900,
          letterSpacing: -2,
          color: theme.fg,
          marginBottom: 6,
        }}
      >
        And those were just the headliners.
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        style={{ fontSize: 24, color: theme.muted }}
      >
        Same playbook. Different week.
      </motion.div>
    </div>

    {/* Incident grid — 4 across × 2 rows, 8 cards total */}
    <div
      style={{
        position: "absolute",
        top: 200,
        left: 60,
        right: 60,
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr 1fr",
        gap: 14,
      }}
    >
      {INCIDENTS.map((inc, i) => {
        const visible = step >= Math.min(i + 1, INCIDENTS.length);
        return (
          <motion.div
            key={inc.name}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={
              visible
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 20, scale: 0.96 }
            }
            transition={{ ...spring(160, 16), delay: i * 0.04 }}
            style={{
              background: "#ffffff",
              border: "1px solid rgba(15,23,42,0.10)",
              borderRadius: 12,
              padding: "14px 16px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
              boxShadow: "0 6px 18px rgba(15,23,42,0.06)",
              minHeight: 235,
            }}
          >
            <div
              style={{
                fontSize: 10,
                color: theme.muted,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: "uppercase",
              }}
            >
              {inc.date}
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: theme.fg,
                letterSpacing: -0.5,
                lineHeight: 1.15,
              }}
            >
              {inc.name}
            </div>
            <div
              style={{
                fontSize: 13,
                color: theme.fgSubtle,
                lineHeight: 1.4,
                flex: 1,
              }}
            >
              {inc.oneliner}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 2 }}>
              {inc.stages.length === 0 ? (
                <span
                  style={{
                    fontSize: 9,
                    fontWeight: 800,
                    letterSpacing: 1.5,
                    textTransform: "uppercase",
                    padding: "2px 6px",
                    borderRadius: 5,
                    background: "rgba(15,23,42,0.06)",
                    color: theme.muted,
                    fontFamily: theme.mono,
                  }}
                >
                  defender-side
                </span>
              ) : (
                inc.stages.map((s) => (
                  <span
                    key={s}
                    style={{
                      fontSize: 9,
                      fontWeight: 800,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      padding: "2px 6px",
                      borderRadius: 5,
                      background: `${stageColor(s)}18`,
                      color: stageColor(s),
                      border: `1px solid ${stageColor(s)}40`,
                      fontFamily: theme.mono,
                    }}
                  >
                    0{s} {stageTitle(s)}
                  </span>
                ))
              )}
            </div>
          </motion.div>
        );
      })}
    </div>

    {/* Bottom punchline appears after all cards */}
    {step >= INCIDENTS.length + 1 && (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring(120, 18)}
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 50,
          textAlign: "center",
          padding: "20px 32px",
          background:
            "linear-gradient(135deg, rgba(37,128,196,0.10), rgba(167,139,250,0.10))",
          border: "1px solid rgba(37,128,196,0.35)",
          borderRadius: 16,
          fontSize: 26,
          fontWeight: 700,
          color: theme.fg,
          letterSpacing: -0.3,
          lineHeight: 1.35,
        }}
      >
        Pick a week in 2026 — you&apos;ll find another one.
      </motion.div>
    )}
  </SlideStage>
);
