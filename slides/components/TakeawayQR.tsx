"use client";

import React, { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export function useTakeawayUrl(): string {
  const [url, setUrl] = useState<string>(
    process.env.NEXT_PUBLIC_TAKEAWAY_URL ?? ""
  );

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_TAKEAWAY_URL) return;
    setUrl(`${window.location.origin}/take`);
  }, []);

  return url;
}

export const TakeawayBadge: React.FC = () => {
  const url = useTakeawayUrl();
  const short = url.replace(/^https?:\/\//, "");
  return (
    <div
      style={{
        position: "absolute",
        right: 24,
        top: 24,
        display: "flex",
        alignItems: "center",
        gap: 10,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(15,23,42,0.10)",
        borderRadius: 12,
        padding: "8px 12px",
        pointerEvents: "none",
        zIndex: 4,
        boxShadow: "0 6px 16px rgba(15,23,42,0.08)",
      }}
    >
      <div style={{ background: "#ffffff", padding: 3, borderRadius: 6, lineHeight: 0 }}>
        {url ? (
          <QRCodeSVG value={url} size={48} bgColor="#ffffff" fgColor="#0a1828" level="M" marginSize={0} />
        ) : (
          <div style={{ width: 48, height: 48, background: "#ffffff" }} />
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <div
          style={{
            fontSize: 10,
            color: "#64748b",
            letterSpacing: 1.5,
            textTransform: "uppercase",
            fontWeight: 700,
          }}
        >
          Takeaway
        </div>
        <div
          style={{
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
            fontSize: 12,
            color: "#1e293b",
            fontWeight: 600,
          }}
        >
          {short || "—"}
        </div>
      </div>
    </div>
  );
};

export const TakeawayQR: React.FC<{
  size?: number;
  showUrl?: boolean;
  fgColor?: string;
}> = ({ size = 200, showUrl = true, fgColor = "#1e293b" }) => {
  const url = useTakeawayUrl();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: 14,
          borderRadius: 16,
          lineHeight: 0,
          boxShadow: "0 12px 28px rgba(15,23,42,0.15)",
          border: "1px solid rgba(15,23,42,0.08)",
        }}
      >
        {url ? (
          <QRCodeSVG
            value={url}
            size={size}
            bgColor="#ffffff"
            fgColor="#0a1828"
            level="M"
            marginSize={0}
          />
        ) : (
          <div style={{ width: size, height: size, background: "#ffffff" }} />
        )}
      </div>
      {showUrl && (
        url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            data-no-advance
            onClick={(e) => e.stopPropagation()}
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 18,
              color: fgColor,
              wordBreak: "break-all",
              textAlign: "center",
              maxWidth: size + 80,
              textDecoration: "underline",
              textDecorationColor: "rgba(15,23,42,0.20)",
              textUnderlineOffset: 3,
              cursor: "pointer",
            }}
          >
            {url}
          </a>
        ) : (
          <div
            style={{
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 18,
              color: fgColor,
              textAlign: "center",
              maxWidth: size + 80,
            }}
          >
            loading…
          </div>
        )
      )}
    </div>
  );
};
