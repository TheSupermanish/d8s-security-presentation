"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { SlideStage } from "./SlideStage";
import { spring, theme } from "./theme";
import { SlideProps } from "./types";
import { GradientText } from "./components/GradientText";
import { AppRow } from "./components/SimpleIcon";
import { TakeawayBadge } from "./components/TakeawayQR";

interface Fix {
  title: string;
  body: string;
  tag?: string;
  apps: { slug: string; label?: string }[];
  demo: React.ReactNode;
}

const FIXES: Fix[] = [
  {
    title: "Use a password manager",
    body:
      "It refuses to autofill on the wrong domain — that’s your first phishing alarm.",
    tag: "blocks Evilginx domain spoofing",
    apps: [
      { slug: "1password", label: "1Password" },
      { slug: "bitwarden", label: "Bitwarden" },
      { slug: "dashlane", label: "Dashlane" },
      { slug: "proton", label: "Proton Pass" },
    ],
    demo: <PasswordManagerDemo />,
  },
  {
    title: "Passkeys or hardware key",
    body:
      "Domain-bound by spec. The AITM proxy gets nothing useful. WebAuthn is unphishable.",
    tag: "kills 100% of session-token theft",
    apps: [
      { slug: "yubico", label: "YubiKey" },
      { slug: "apple", label: "Apple Passkeys" },
      { slug: "googlechrome", label: "Google Passkeys" },
      { slug: "1password", label: "1Password" },
    ],
    demo: <PasskeyDemo />,
  },
  {
    title: "Slow down on urgency",
    body:
      '"Act now or lose access" is the attacker’s favorite line. Pause 30 seconds and verify out-of-band.',
    tag: "Microsoft April 2026 “Code of Conduct” lure",
    apps: [
      { slug: "googlechrome", label: "Gmail Report" },
      { slug: "apple", label: "iOS Report Junk" },
      { slug: "phishorg", label: "phishing.org" },
    ],
    demo: <UrgencyDemo />,
  },
  {
    title: "Never paste secrets into AI chats",
    body:
      "API keys, passwords, tokens, internal code. If the AI provider gets breached, they go with it. Rotate anything you ever pasted.",
    tag: "stops the AI-chat leak we just saw",
    apps: [
      { slug: "dotenv", label: ".env" },
      { slug: "1password", label: "1Password CLI" },
      { slug: "github", label: "GH Secrets" },
      { slug: "doppler", label: "Doppler" },
    ],
    demo: <AiSecretDemo />,
  },
  {
    title: "Don't hand your accounts to AI",
    body:
      "Giving an AI your login — or your browser session — means it can do anything you can. Even if it's safe today, the next prompt injection turns it dangerous tomorrow.",
    apps: [
      { slug: "1password", label: "Scoped vaults" },
      { slug: "github", label: "Fine-grained PAT" },
      { slug: "google", label: "App passwords" },
      { slug: "apple", label: "Limited access" },
    ],
    demo: <AiDelegationDemo />,
  },
  {
    title: "Your email is the master key",
    body:
      "Whoever owns your email resets every other account. Protect it harder than anything else — passkey it, alert on every login.",
    tag: "the foundation of every other account",
    apps: [
      { slug: "gmail", label: "Gmail" },
      { slug: "proton", label: "Proton Mail" },
      { slug: "apple", label: "iCloud Mail" },
      { slug: "1password", label: "Recovery codes" },
    ],
    demo: <EmailMasterDemo />,
  },
  {
    title: "Back up like ransomware is coming",
    body:
      "3 copies of important data. 2 different media. 1 offsite or offline. Asahi's production stayed down because the encrypted copies were the only copies.",
    tag: "the Asahi lesson",
    apps: [
      { slug: "apple", label: "Time Machine" },
      { slug: "backblaze", label: "Backblaze" },
      { slug: "googledrive", label: "Google Drive" },
      { slug: "synology", label: "Synology NAS" },
    ],
    demo: <BackupDemo />,
  },
];

export const PersonalFixesSlide: React.FC<SlideProps> = ({ step }) => {
  const idx = Math.max(0, Math.min(FIXES.length - 1, step));
  const fix = FIXES[idx];

  return (
    <SlideStage>
      <TakeawayBadge />
      <div style={{ padding: "60px 100px" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={spring(120, 18)}
          style={{
            fontSize: 56,
            fontWeight: 900,
            letterSpacing: -1.5,
            marginBottom: 8,
          }}
        >
          <GradientText >
            What you can do
          </GradientText>
        </motion.div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 28,
          }}
        >
          {FIXES.map((_, i) => (
            <span
              key={i}
              style={{
                width: i === idx ? 36 : 10,
                height: 6,
                borderRadius: 3,
                background:
                  i === idx
                    ? theme.accent
                    : i < idx
                    ? "rgba(37,128,196,0.45)"
                    : "rgba(15,23,42,0.15)",
                transition: "all 0.25s ease",
              }}
            />
          ))}
          <span
            style={{
              marginLeft: 12,
              fontSize: 20,
              color: theme.muted,
              fontFamily: theme.mono,
              fontWeight: 600,
            }}
          >
            {idx + 1} / {FIXES.length}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={fix.title}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={spring(140, 18)}
            style={{
              display: "grid",
              gridTemplateColumns: "1.05fr 1fr",
              gap: 60,
              alignItems: "center",
              minHeight: 560,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 60,
                  fontWeight: 800,
                  color: theme.fg,
                  letterSpacing: -1.5,
                  lineHeight: 1.05,
                  marginBottom: 18,
                }}
              >
                {fix.title}
              </div>
              <div
                style={{
                  fontSize: 26,
                  color: theme.muted,
                  lineHeight: 1.4,
                  marginBottom: 24,
                }}
              >
                {fix.body}
              </div>
              {fix.tag && (
                <div
                  style={{
                    display: "inline-block",
                    fontSize: 16,
                    color: theme.accent,
                    fontWeight: 700,
                    letterSpacing: 1.2,
                    textTransform: "uppercase",
                    background: "rgba(37,128,196,0.10)",
                    border: "1px solid rgba(37,128,196,0.35)",
                    borderRadius: 10,
                    padding: "6px 12px",
                    marginBottom: 32,
                  }}
                >
                  → {fix.tag}
                </div>
              )}
              <div
                style={{
                  fontSize: 14,
                  color: theme.muted,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                Apps that do this
              </div>
              <AppRow apps={fix.apps} size={32} />
            </div>

            <div
              style={{
                background: "rgba(15,23,42,0.03)",
                border: "1px solid rgba(15,23,42,0.10)",
                borderRadius: 24,
                padding: 32,
                minHeight: 460,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {fix.demo}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </SlideStage>
  );
};

// ---- per-fix mini demos ----

function PasswordManagerDemo() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        style={{
          background: "#0f172a",
          border: "1px solid rgba(15,23,42,0.10)",
          borderRadius: 12,
          padding: "14px 18px",
          fontFamily: theme.mono,
          fontSize: 22,
          color: theme.danger,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ color: theme.codeMuted }}>🔒</span>
        <span style={{ color: theme.codeRed }}>not-bank.com</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ ...spring(160, 16), delay: 0.5 }}
        style={{
          background: "linear-gradient(135deg, #1f2937, #111827)",
          border: "1px solid rgba(239,68,68,0.4)",
          borderRadius: 14,
          padding: "22px 24px",
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <span style={{ fontSize: 44 }}>🛡️</span>
        <div>
          <div style={{ fontSize: 20, color: theme.codeFg, fontWeight: 700, marginBottom: 4 }}>
            Password manager
          </div>
          <div style={{ fontSize: 18, color: theme.codeRed, fontWeight: 600 }}>
            ✗ No saved login for this domain
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.5 }}
        style={{
          fontSize: 18,
          color: theme.muted,
          fontStyle: "italic",
          textAlign: "center",
          marginTop: 8,
        }}
      >
        That refusal IS the alarm.
      </motion.div>
    </div>
  );
}

function PasskeyDemo() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20 }}>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          background: "rgba(16,185,129,0.10)",
          border: "1px solid rgba(16,185,129,0.4)",
          borderRadius: 12,
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: theme.mono,
          fontSize: 22,
        }}
      >
        <span style={{ color: theme.fg }}>bank.com</span>
        <span style={{ color: theme.success, fontWeight: 700 }}>✓ passkey fires</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        style={{
          background: "rgba(239,68,68,0.10)",
          border: "1px solid rgba(239,68,68,0.4)",
          borderRadius: 12,
          padding: "16px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: theme.mono,
          fontSize: 22,
        }}
      >
        <span style={{ color: theme.fg }}>not-bank.com</span>
        <span style={{ color: theme.danger, fontWeight: 700 }}>✗ no key for this</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.5 }}
        style={{
          fontSize: 18,
          color: theme.muted,
          textAlign: "center",
          marginTop: 8,
        }}
      >
        The browser binds the key to the real domain.
        <br />
        The AITM proxy is on a different domain.
      </motion.div>
    </div>
  );
}

function UrgencyDemo() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15 }}
        style={{
          background: "linear-gradient(135deg, rgba(239,68,68,0.08), rgba(245,158,11,0.06))",
          border: "1px solid rgba(239,68,68,0.4)",
          borderRadius: 14,
          padding: 22,
          fontFamily: theme.sans,
        }}
      >
        <div style={{ fontSize: 16, color: theme.muted, marginBottom: 6 }}>
          From: security-team@d8s-corp.help
        </div>
        <div style={{ fontSize: 26, color: theme.danger, fontWeight: 800, marginBottom: 8 }}>
          URGENT: Your account will be suspended in 15 minutes
        </div>
        <div style={{ fontSize: 18, color: theme.muted, lineHeight: 1.4 }}>
          Click here immediately to verify your identity, or your access will be revoked.
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring(160, 16), delay: 0.7 }}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: 18,
          background: "rgba(37,128,196,0.06)",
          border: "1px solid rgba(37,128,196,0.35)",
          borderRadius: 14,
        }}
      >
        <motion.span
          animate={{ rotate: [0, 0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ fontSize: 36, display: "inline-block" }}
        >
          ⏱
        </motion.span>
        <div style={{ fontSize: 22, color: theme.fg, fontWeight: 600 }}>
          Pause 30 seconds.
          <span style={{ color: theme.muted, fontWeight: 400, display: "block", fontSize: 18 }}>
            Then phone IT directly using a number from your contacts — not the email.
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function AiDelegationDemo() {
  // A relatable everyday chat: someone hands their email password to an AI
  // to handle an HR ping. Three concrete things go wrong with that one ask.
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 14, color: theme.muted, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700 }}>
        A small ask, a big door
      </div>

      {/* User chat bubble (right) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.3 }}
        style={{
          alignSelf: "flex-end",
          maxWidth: "92%",
          padding: "14px 18px",
          background: "#2580c4",
          color: "#ffffff",
          borderRadius: 18,
          borderBottomRightRadius: 4,
          fontSize: 16,
          lineHeight: 1.45,
          fontWeight: 500,
          boxShadow: "0 4px 12px rgba(37,128,196,0.20)",
        }}
      >
        &ldquo;Log into my Gmail with{" "}
        <span style={{ fontFamily: theme.mono, background: "rgba(255,255,255,0.18)", padding: "0 6px", borderRadius: 4 }}>
          jane@d8s.co.jp&nbsp;/&nbsp;Spring2026!
        </span>{" "}
        and email HR that I&apos;m out sick today.&rdquo;
      </motion.div>

      {/* AI response bubble (left) */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.3 }}
        style={{
          alignSelf: "flex-start",
          padding: "10px 16px",
          background: "rgba(15,23,42,0.06)",
          color: theme.fg,
          borderRadius: 18,
          borderBottomLeftRadius: 4,
          fontSize: 16,
          fontWeight: 600,
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 20 }}>🤖</span>
        <span>Done ✓</span>
      </motion.div>

      {/* The 3 things that just happened */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        style={{
          marginTop: 6,
          padding: "14px 18px",
          background: "rgba(220,38,38,0.07)",
          border: "1px solid rgba(220,38,38,0.40)",
          borderRadius: 12,
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: theme.danger,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Three things you just did
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }}>
          {[
            "Your password now sits in the AI provider's logs — forever.",
            "The AI is logged in as you — for every email, not just HR.",
            "Any incoming email can prompt-inject this agent to do worse.",
          ].map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.35 + i * 0.18, duration: 0.3 }}
              style={{ fontSize: 14.5, color: theme.fg, lineHeight: 1.4, display: "flex", gap: 8 }}
            >
              <span style={{ color: theme.danger, fontWeight: 800, flexShrink: 0 }}>·</span>
              {t}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

function EmailMasterDemo() {
  // Percentages + translate(-50%,-50%) means (left, top) == visual centre,
  // so the SVG lines (which also use percentages) hit the card centres dead on.
  const services = [
    { label: "Bank", emoji: "🏦", left: "16%", top: "18%" },
    { label: "AWS", emoji: "☁️", left: "84%", top: "18%" },
    { label: "Stripe", emoji: "💳", left: "16%", top: "82%" },
    { label: "GitHub", emoji: "🐙", left: "84%", top: "82%" },
  ];
  return (
    <div style={{ width: "100%", height: 420, position: "relative" }}>
      {/* connecting lines — same % coords as the service cards so they always align */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
        aria-hidden
      >
        {services.map((s, i) => (
          <motion.line
            key={`line-${i}`}
            x1="50%"
            y1="50%"
            x2={s.left}
            y2={s.top}
            stroke={theme.danger}
            strokeWidth={2}
            strokeDasharray="6 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ delay: 0.4 + i * 0.18, duration: 0.5 }}
          />
        ))}
      </svg>

      {/* service nodes — translate(-50%) so left/top = visual centre */}
      {services.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ ...spring(180, 14), delay: 0.3 + i * 0.18 }}
          style={{
            position: "absolute",
            left: s.left,
            top: s.top,
            transform: "translate(-50%, -50%)",
            width: 110,
            height: 90,
            borderRadius: 16,
            background: "rgba(15,23,42,0.04)",
            border: "1px solid rgba(15,23,42,0.12)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <span style={{ fontSize: 36, lineHeight: 1 }}>{s.emoji}</span>
          <span style={{ fontSize: 13, color: theme.muted, fontWeight: 600 }}>{s.label}</span>
        </motion.div>
      ))}

      {/* central email — rendered LAST, opaque, so lines hide behind it */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={spring(180, 14)}
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 160,
          height: 140,
          borderRadius: 20,
          background: "#ffffff",
          border: "3px solid rgba(239,68,68,0.65)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          boxShadow:
            "0 0 0 6px rgba(239,68,68,0.10), 0 16px 32px rgba(239,68,68,0.20)",
          zIndex: 5,
        }}
      >
        <span style={{ fontSize: 56, lineHeight: 1 }}>📧</span>
        <span
          style={{
            fontSize: 13,
            color: theme.danger,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: "uppercase",
          }}
        >
          Your email
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: -28,
          textAlign: "center",
          fontSize: 16,
          color: theme.muted,
          fontStyle: "italic",
        }}
      >
        Compromise the email, reset the rest.
      </motion.div>
    </div>
  );
}

function BackupDemo() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontSize: 14, color: theme.muted, letterSpacing: 2, textTransform: "uppercase", fontWeight: 700, marginBottom: 4 }}>
        Same file. Three copies.
      </div>

      {[
        { emoji: "💻", label: "Laptop (working copy)", fate: "encrypted", delay: 0.15 },
        { emoji: "💾", label: "External drive (offline)", fate: "safe", delay: 0.5 },
        { emoji: "☁️", label: "Cloud backup (offsite)", fate: "safe", delay: 0.85 },
      ].map((c) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ ...spring(140, 16), delay: c.delay }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "16px 20px",
            background:
              c.fate === "encrypted"
                ? "rgba(239,68,68,0.10)"
                : "rgba(16,185,129,0.08)",
            border: `1px solid ${c.fate === "encrypted" ? "rgba(239,68,68,0.4)" : "rgba(16,185,129,0.4)"}`,
            borderRadius: 12,
          }}
        >
          <span style={{ fontSize: 40, lineHeight: 1 }}>{c.emoji}</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, color: theme.fg, fontWeight: 700 }}>{c.label}</div>
          </div>
          {c.fate === "encrypted" ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...spring(180, 14), delay: c.delay + 0.4 }}
              style={{ fontSize: 32, lineHeight: 1, filter: "drop-shadow(0 4px 8px rgba(239,68,68,0.4))" }}
            >
              🔒
            </motion.div>
          ) : (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...spring(180, 14), delay: c.delay + 0.4 }}
              style={{
                fontSize: 18,
                color: theme.success,
                fontWeight: 700,
              }}
            >
              ✓ safe
            </motion.span>
          )}
        </motion.div>
      ))}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.5 }}
        style={{ fontSize: 16, color: theme.codeMuted, textAlign: "center", marginTop: 6, fontStyle: "italic" }}
      >
        3 copies · 2 media · 1 offsite. That's the rule.
      </motion.div>
    </div>
  );
}

function AiSecretDemo() {
  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 20, position: "relative" }}>
      {/* Chat box — key starts here */}
      <div
        style={{
          background: "#0f172a",
          border: "1px solid rgba(15,23,42,0.10)",
          borderRadius: 14,
          padding: 22,
          fontFamily: theme.mono,
          fontSize: 20,
        }}
      >
        <div style={{ color: theme.codeMuted, fontSize: 14, marginBottom: 8 }}>You · in AI chat</div>
        <div style={{ color: theme.codeFg, lineHeight: 1.5 }}>
          fix this:
          <br />
          const key ={" "}
          <motion.span
            initial={{ background: "rgba(239,68,68,0)", textDecoration: "none" }}
            animate={{
              background: ["rgba(239,68,68,0)", "rgba(239,68,68,0.25)", "rgba(239,68,68,0.05)"],
              opacity: [1, 1, 0.3],
            }}
            transition={{ delay: 0.3, duration: 1.5, times: [0, 0.3, 1] }}
            style={{
              color: theme.danger,
              padding: "2px 6px",
              borderRadius: 4,
              textDecoration: "line-through",
            }}
          >
            "sk_live_51abXY..."
          </motion.span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        style={{
          textAlign: "center",
          fontSize: 30,
          color: theme.accent,
        }}
      >
        ↓
      </motion.div>

      {/* Flying key — moves from chat to .env */}
      <motion.div
        initial={{ x: 220, y: -180, opacity: 0, scale: 0, rotate: 0 }}
        animate={{
          x: [220, 200, 180],
          y: [-180, -40, 80],
          opacity: [0, 1, 1, 0],
          scale: [0, 1.2, 1.0],
          rotate: [0, 360, 540],
        }}
        transition={{
          duration: 1.2,
          delay: 1.0,
          ease: "easeInOut",
          opacity: { times: [0, 0.15, 0.85, 1], duration: 1.2, delay: 1.0 },
        }}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          fontSize: 56,
          lineHeight: 1,
          filter: "drop-shadow(0 8px 16px rgba(245,158,11,0.5))",
          pointerEvents: "none",
          zIndex: 5,
        }}
      >
        🔑
      </motion.div>

      {/* .env file — populated by the key landing */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring(160, 16), delay: 1.3 }}
        style={{
          background: "rgba(16,185,129,0.08)",
          border: "1px solid rgba(16,185,129,0.4)",
          borderRadius: 14,
          padding: 22,
          fontFamily: theme.mono,
          fontSize: 18,
          position: "relative",
        }}
      >
        <div style={{ color: theme.muted, fontSize: 14, marginBottom: 8 }}># .env</div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.0, duration: 0.4 }}
          style={{ color: theme.success }}
        >
          STRIPE_KEY=sk_live_51abXY...
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.4 }}
          style={{ fontSize: 14, color: theme.muted, marginTop: 8 }}
        >
          Reference it as <code>process.env.STRIPE_KEY</code>. AI sees a name, not a value.
        </motion.div>
      </motion.div>
    </div>
  );
}
