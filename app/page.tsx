"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SLIDES } from "@/slides/manifest";

export default function Page() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const tocRef = useRef<HTMLDivElement>(null);

  const current = SLIDES[slideIndex];
  const SlideComponent = current.component;

  const next = useCallback(() => {
    if (step < current.maxStep) {
      setStep(step + 1);
    } else if (slideIndex < SLIDES.length - 1) {
      setSlideIndex(slideIndex + 1);
      setStep(0);
    }
  }, [step, current.maxStep, slideIndex]);

  const prev = useCallback(() => {
    if (step > 0) {
      setStep(step - 1);
    } else if (slideIndex > 0) {
      const prevSlide = SLIDES[slideIndex - 1];
      setSlideIndex(slideIndex - 1);
      setStep(prevSlide.maxStep);
    }
  }, [step, slideIndex]);

  const gotoSlide = useCallback((i: number) => {
    if (i < 0 || i >= SLIDES.length) return;
    setSlideIndex(i);
    setStep(0);
    setTocOpen(false);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;

      if (e.key === "Escape") {
        if (tocOpen) {
          e.preventDefault();
          setTocOpen(false);
        }
        return;
      }

      if (
        e.key === "ArrowRight" ||
        e.key === " " ||
        e.key === "Enter" ||
        e.key === "PageDown" ||
        e.key === "n"
      ) {
        e.preventDefault();
        next();
      } else if (
        e.key === "ArrowLeft" ||
        e.key === "PageUp" ||
        e.key === "Backspace" ||
        e.key === "p"
      ) {
        e.preventDefault();
        prev();
      } else if (e.key === "f") {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === "Home") {
        e.preventDefault();
        gotoSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        gotoSlide(SLIDES.length - 1);
      } else if (e.key === "r") {
        e.preventDefault();
        setStep(0);
      } else if (e.key === "t") {
        e.preventDefault();
        setTocOpen((o) => !o);
      } else if (/^[1-9]$/.test(e.key)) {
        const i = parseInt(e.key) - 1;
        if (i < SLIDES.length) gotoSlide(i);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev, gotoSlide, toggleFullscreen, tocOpen]);

  // Click outside the TOC closes it.
  useEffect(() => {
    if (!tocOpen) return;
    const handler = (e: MouseEvent) => {
      if (tocRef.current && !tocRef.current.contains(e.target as Node)) {
        setTocOpen(false);
      }
    };
    // Defer one tick so the toggling click doesn't immediately close.
    const t = setTimeout(() => document.addEventListener("click", handler), 0);
    return () => {
      clearTimeout(t);
      document.removeEventListener("click", handler);
    };
  }, [tocOpen]);

  const onStageClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("[data-no-advance]")) return;
    // Left half of the viewport = go back, right half = go forward.
    const halfway = window.innerWidth / 2;
    if (e.clientX < halfway) {
      prev();
    } else {
      next();
    }
  };

  return (
    <main
      onClick={onStageClick}
      className="h-screen overflow-hidden bg-zinc-950 text-zinc-100 flex flex-col cursor-pointer select-none"
    >
      {/* TOC trigger + dropdown — fixed to the viewport's top-right, always visible */}
      <div
        ref={tocRef}
        data-no-advance
        className="fixed top-4 right-4 z-[60] cursor-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setTocOpen((o) => !o)}
          className="px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-colors"
          style={{
            background: tocOpen ? "#0a1828" : "rgba(255,255,255,0.96)",
            color: tocOpen ? "#ffffff" : "#0a1828",
            border: "1px solid rgba(15,23,42,0.10)",
            boxShadow: "0 6px 18px rgba(15,23,42,0.12)",
          }}
        >
          <span style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 13, opacity: 0.7 }}>
            {String(slideIndex + 1).padStart(2, "0")}/{String(SLIDES.length).padStart(2, "0")}
          </span>
          <span>{tocOpen ? "Close" : "Slides"}</span>
          <span style={{ fontSize: 16, lineHeight: 1 }}>{tocOpen ? "✕" : "≡"}</span>
        </button>

        {tocOpen && (
          <div
            className="mt-2 rounded-2xl overflow-hidden"
            style={{
              background: "#ffffff",
              border: "1px solid rgba(15,23,42,0.12)",
              boxShadow: "0 20px 50px rgba(15,23,42,0.30)",
              minWidth: 320,
              maxHeight: "calc(100vh - 100px)",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                padding: "12px 18px",
                fontSize: 11,
                letterSpacing: 2,
                textTransform: "uppercase",
                fontWeight: 800,
                color: "#64748b",
                borderBottom: "1px solid rgba(15,23,42,0.08)",
              }}
            >
              Jump to slide
            </div>
            <ul style={{ listStyle: "none", padding: 6, margin: 0 }}>
              {SLIDES.map((s, i) => {
                const isCurrent = i === slideIndex;
                return (
                  <li key={s.id}>
                    <button
                      onClick={() => gotoSlide(i)}
                      className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg transition-colors"
                      style={{
                        background: isCurrent ? "rgba(37,128,196,0.10)" : "transparent",
                        color: isCurrent ? "#1d6ba8" : "#0a1828",
                        fontWeight: isCurrent ? 700 : 500,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "ui-monospace, Menlo, monospace",
                          fontSize: 12,
                          color: isCurrent ? "#2580c4" : "#94a3b8",
                          fontWeight: 700,
                          minWidth: 22,
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span style={{ fontSize: 15 }}>{s.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div
              style={{
                padding: "10px 18px",
                fontSize: 11,
                color: "#94a3b8",
                borderTop: "1px solid rgba(15,23,42,0.08)",
                fontFamily: "ui-monospace, Menlo, monospace",
                letterSpacing: 0.3,
              }}
            >
              t = toggle · esc = close · 1-9 = quick jump
            </div>
          </div>
        )}
      </div>

      {/* Slide stage */}
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <SlideComponent step={step} />
      </div>

      {/* Slim bottom bar — step indicator + key hints only */}
      <nav
        data-no-advance
        onClick={(e) => e.stopPropagation()}
        className="flex-shrink-0 border-t border-zinc-800 bg-zinc-900/70 backdrop-blur px-4 py-2 cursor-auto"
      >
        <div className="max-w-[1700px] mx-auto flex items-center gap-4">
          <span className="text-zinc-400 text-xs font-medium uppercase tracking-wider">
            {current.label}
          </span>
          <span className="text-zinc-500 text-xs">
            step {step}/{current.maxStep}
          </span>
          <div className="flex gap-1">
            {Array.from({ length: current.maxStep + 1 }).map((_, i) => (
              <span
                key={i}
                className={`w-1.5 h-1.5 rounded-full ${
                  i <= step ? "bg-cyan-400" : "bg-zinc-700"
                }`}
              />
            ))}
          </div>
          <span className="text-zinc-500 text-xs ml-auto hidden md:inline">
            click right / → / space: next · click left / ←: back · r: restart · t: slides · f: fullscreen
          </span>
        </div>
      </nav>
    </main>
  );
}
