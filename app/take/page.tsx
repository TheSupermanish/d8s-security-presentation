"use client";

import { useEffect, useState } from "react";

interface CheckItem {
  id: string;
  label: string;
  hint?: string;
  href?: string;
}

const HIBP: CheckItem[] = [
  {
    id: "hibp-email",
    label: "Check your email on Have I Been Pwned",
    href: "https://haveibeenpwned.com/",
  },
  {
    id: "hibp-pw",
    label: "Check if your password has ever been leaked",
    href: "https://haveibeenpwned.com/Passwords",
  },
  {
    id: "google-pw",
    label: "Google Password Checkup — scans every saved Google password",
    href: "https://passwords.google.com/checkup",
  },
];

const ROTATE: CheckItem[] = [
  {
    id: "stripe",
    label: "Stripe — API keys",
    href: "https://dashboard.stripe.com/apikeys",
    hint: "Roll any sk_live_… you've ever pasted into an AI chat.",
  },
  {
    id: "openai",
    label: "OpenAI / Anthropic — API keys",
    href: "https://platform.openai.com/api-keys",
    hint: "Same logic. If it touched another chat, rotate it.",
  },
  {
    id: "aws",
    label: "AWS — IAM access keys",
    href: "https://console.aws.amazon.com/iam/home#/security_credentials",
    hint: "Create new, swap in app, delete old. Never edit the old in place.",
  },
  {
    id: "gh-pat",
    label: "GitHub — personal access tokens",
    href: "https://github.com/settings/tokens",
    hint: "Especially fine-grained PATs you generated for AI tooling.",
  },
  {
    id: "slack",
    label: "Slack — webhooks & bot tokens",
    href: "https://api.slack.com/apps",
    hint: "Bot tokens leak in scripts more often than people think.",
  },
  {
    id: "google-cloud",
    label: "Google Cloud — service account keys",
    href: "https://console.cloud.google.com/iam-admin/serviceaccounts",
    hint: "Delete old JSON keys you can't account for.",
  },
];

const PW_MANAGERS: CheckItem[] = [
  { id: "1p", label: "1Password — paid, polished, family plans", href: "https://1password.com/" },
  { id: "bw", label: "Bitwarden — free tier is enough for most people", href: "https://bitwarden.com/" },
  { id: "proton", label: "Proton Pass — strong privacy story", href: "https://proton.me/pass" },
  { id: "apple", label: "Apple Passwords — built-in if you live in Apple", href: "https://support.apple.com/en-us/HT211146" },
];

const PASSKEYS: CheckItem[] = [
  { id: "google", label: "Google — turn on passkeys", href: "https://myaccount.google.com/signinoptions/passkeys" },
  { id: "apple", label: "Apple ID — enable passkeys / security keys", href: "https://support.apple.com/en-us/HT213305" },
  { id: "github", label: "GitHub — add a passkey", href: "https://github.com/settings/security" },
  { id: "ms", label: "Microsoft — enable passkeys", href: "https://account.microsoft.com/security" },
];

const DEV_HOMEWORK: CheckItem[] = [
  {
    id: "npm-audit",
    label: "Run `npm audit` on every active client repo",
    hint: "Anything critical or high gets fixed this week.",
  },
  {
    id: "pin-versions",
    label: "Replace ^ with exact pins (or ~ at most) in package.json",
    hint: "The axios attack only reached projects using ^.",
  },
  {
    id: "dependabot",
    label: "Turn on Dependabot or Renovate on every repo",
    href: "https://docs.github.com/en/code-security/dependabot",
  },
  {
    id: "oauth-scopes",
    label: "Audit OAuth scopes on every third-party connected to your repos / SaaS",
    hint: "If a tool only needs read-issues, it shouldn't have admin.",
  },
  {
    id: "secrets-scan",
    label: "Scan repos for committed secrets",
    href: "https://github.com/gitleaks/gitleaks",
    hint: "gitleaks finds keys you forgot you committed.",
  },
  {
    id: "session-config",
    label: "Set session cookies to Secure + HttpOnly + SameSite=Strict, short Max-Age",
    hint: "15 min TTL on anything sensitive. Re-auth on role change.",
  },
];

const READING: CheckItem[] = [
  { id: "krebs", label: "Krebs on Security — breach reporting from the source", href: "https://krebsonsecurity.com/" },
  { id: "ms-defender", label: "Microsoft Security Blog — threat intelligence write-ups", href: "https://www.microsoft.com/en-us/security/blog/" },
  { id: "thn", label: "The Hacker News — daily security news", href: "https://thehackernews.com/" },
  { id: "snyk", label: "Snyk blog — supply chain attacks", href: "https://snyk.io/blog/" },
  { id: "huntress", label: "Huntress blog — incident analysis", href: "https://www.huntress.com/blog" },
];

type Sec = { title: string; tagline: string; eta: string; items: CheckItem[] };

const SECTIONS: Sec[] = [
  { title: "1 · Are you already pwned?", tagline: "Start here.", eta: "60 sec", items: HIBP },
  { title: "2 · Rotate anything you ever pasted into AI", tagline: "Open each link, tick when done.", eta: "10 min", items: ROTATE },
  { title: "3 · Install a password manager today", tagline: "Don't pick the perfect one — pick one.", eta: "5 min", items: PW_MANAGERS },
  { title: "4 · Turn on passkeys on important accounts", tagline: "Phishing-resistant by spec. Five minutes per account.", eta: "20 min", items: PASSKEYS },
  { title: "5 · For developers: this week", tagline: "If you ship code, these are yours.", eta: "this week", items: DEV_HOMEWORK },
  { title: "6 · Further reading", tagline: "Follow these so you're not the last to know.", eta: "ongoing", items: READING },
];

export default function TakePage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem("d8s-take-checks");
      if (stored) setChecked(JSON.parse(stored));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("d8s-take-checks", JSON.stringify(checked));
    } catch {}
  }, [checked]);

  const toggle = (id: string) =>
    setChecked((c) => ({ ...c, [id]: !c[id] }));

  const total = SECTIONS.reduce((n, s) => n + s.items.length, 0);
  const done = Object.values(checked).filter(Boolean).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  return (
    <main
      className="take-portal min-h-screen cursor-auto select-text relative"
      style={{ background: "#ffffff", color: "#0a1828" }}
    >
      {/* brand particle wash — fixed to the viewport so it stays put while the page scrolls */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 40% 30% at 0% 0%, rgba(249,115,22,0.28) 0%, rgba(249,115,22,0) 70%),
            radial-gradient(ellipse 35% 25% at 100% 10%, rgba(251,191,36,0.22) 0%, rgba(251,191,36,0) 70%),
            radial-gradient(ellipse 35% 30% at 100% 100%, rgba(167,139,250,0.22) 0%, rgba(167,139,250,0) 70%)
          `,
        }}
      />

      <div className="relative max-w-2xl mx-auto px-5 py-10">
        {/* header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <img src="/logo.png" alt="D&S" width={44} height={44} className="w-11 h-11 object-contain" />
            <div>
              <div className="text-[10px] uppercase tracking-[0.28em] font-bold text-slate-500">
                D&S Security Weekly
              </div>
              <div className="text-[15px] font-semibold text-slate-700">Takeaway</div>
            </div>
          </div>

          <h1 className="text-[2.4rem] sm:text-5xl font-black tracking-tight leading-[1.05] text-slate-900">
            Your week-of <span style={{ color: "#2580c4" }}>security checklist</span>.
          </h1>
          <p className="text-slate-600 mt-3 leading-relaxed text-base">
            Everything from the talk, in the order you should do it. Tick a box once it's done — your progress saves
            on this device. No account, no sign-in.
          </p>

          {/* progress card */}
          <div
            className="mt-6 p-4 rounded-2xl bg-white border"
            style={{ borderColor: "rgba(15,23,42,0.10)", boxShadow: "0 6px 18px rgba(15,23,42,0.06)" }}
          >
            <div className="flex justify-between items-baseline mb-2">
              <span className="text-sm font-semibold text-slate-700">Progress</span>
              <span className="text-sm font-mono text-slate-500">
                {done} / {total} · {pct}%
              </span>
            </div>
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ background: "rgba(15,23,42,0.06)" }}
            >
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${pct}%`,
                  background: "linear-gradient(90deg,#2580c4,#a78bfa)",
                }}
              />
            </div>
          </div>

          {/* hero CTA */}
          <a
            href="https://haveibeenpwned.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-2xl p-5 transition-transform active:scale-[0.99]"
            style={{
              background: "linear-gradient(135deg,#2580c4,#1d6ba8)",
              color: "#ffffff",
              boxShadow: "0 12px 28px rgba(37,128,196,0.30)",
            }}
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.25em] opacity-80 mb-1">
              Do this right now · 60 sec
            </div>
            <div className="text-lg font-bold leading-snug">
              Check if your email is already in a breach &nbsp;→
            </div>
            <div className="text-sm opacity-85 mt-1">
              Pulls up Have I Been Pwned. If you see results, change those passwords first.
            </div>
          </a>
        </header>

        {/* sections */}
        {SECTIONS.map((sec) => (
          <section key={sec.title} className="mb-10">
            <div className="flex items-baseline gap-3 mb-1 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">{sec.title}</h2>
              <span
                className="text-[10px] uppercase tracking-[0.18em] font-bold px-2 py-1 rounded"
                style={{ background: "rgba(37,128,196,0.10)", color: "#1d6ba8" }}
              >
                {sec.eta}
              </span>
            </div>
            <p className="text-sm text-slate-500 mb-4">{sec.tagline}</p>
            <ul className="space-y-2">
              {sec.items.map((item) => {
                const isOn = !!checked[item.id];
                return (
                  <li
                    key={item.id}
                    className="rounded-xl border transition-colors"
                    style={{
                      background: isOn ? "rgba(22,163,74,0.08)" : "#ffffff",
                      borderColor: isOn ? "rgba(22,163,74,0.40)" : "rgba(15,23,42,0.10)",
                      boxShadow: isOn ? "none" : "0 1px 0 rgba(15,23,42,0.03)",
                    }}
                  >
                    <label className="flex items-start gap-3 p-4 cursor-pointer">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          toggle(item.id);
                        }}
                        className="mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors"
                        style={{
                          background: isOn ? "#16a34a" : "transparent",
                          borderColor: isOn ? "#16a34a" : "#94a3b8",
                          color: "#ffffff",
                        }}
                        aria-label={isOn ? "Mark as not done" : "Mark as done"}
                      >
                        {isOn && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="w-3.5 h-3.5"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 011.42-1.42L8.5 12.08l6.79-6.79a1 1 0 011.42 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`block font-semibold text-base leading-snug ${
                              isOn ? "line-through text-slate-500" : "text-slate-900 hover:text-[#2580c4]"
                            }`}
                          >
                            {item.label} ↗
                          </a>
                        ) : (
                          <span
                            className={`block font-semibold text-base leading-snug ${
                              isOn ? "line-through text-slate-500" : "text-slate-900"
                            }`}
                          >
                            {item.label}
                          </span>
                        )}
                        {item.hint && (
                          <p className="text-sm text-slate-500 mt-1 leading-snug">{item.hint}</p>
                        )}
                      </div>
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        {/* share + footer */}
        <ShareBlock />

        <footer className="border-t pt-8 mt-12 text-sm text-slate-500 leading-relaxed" style={{ borderColor: "rgba(15,23,42,0.10)" }}>
          <p className="mb-3">
            Sources for the incidents in the talk: Microsoft Defender threat reports (April 2026 AITM campaign), Snyk
            / Mandiant / CISA on the axios npm compromise, HackTheBox and ManageEngine on the Qilin → Asahi attack,
            Microsoft 2025 Digital Defense Report on MFA-bypass session-token theft.
          </p>
          <p>
            Questions?{" "}
            <a
              href="mailto:manish.shivabhakti@d8s.co.jp"
              className="font-semibold"
              style={{ color: "#2580c4" }}
            >
              manish.shivabhakti@d8s.co.jp
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}

function ShareBlock() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      const url = typeof window !== "undefined" ? window.location.href : "";
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };
  return (
    <div
      className="rounded-2xl p-5 mt-2"
      style={{
        background: "rgba(37,128,196,0.06)",
        border: "1px solid rgba(37,128,196,0.30)",
      }}
    >
      <div className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#1d6ba8] mb-1">
        Pass it on
      </div>
      <div className="text-base font-semibold text-slate-800 mb-3">
        Send this to one person who'd benefit. Security gets better when more people do the basics.
      </div>
      <button
        type="button"
        onClick={copy}
        className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        style={{
          background: "#2580c4",
          color: "#ffffff",
          boxShadow: "0 6px 14px rgba(37,128,196,0.25)",
        }}
      >
        {copied ? "Link copied ✓" : "Copy share link"}
      </button>
    </div>
  );
}
