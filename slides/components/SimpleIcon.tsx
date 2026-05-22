import React from "react";

/**
 * SimpleIcons CDN-hosted brand SVG (https://cdn.simpleicons.org).
 * Curated catalog — only slugs verified to return 200.
 */
const VERIFIED = new Set<string>([
  "1password",
  "bitwarden",
  "dashlane",
  "proton",
  "protonmail",
  "yubico",
  "apple",
  "googlechrome",
  "gmail",
  "googledrive",
  "icloud",
  "dropbox",
  "backblaze",
  "synology",
  "npm",
  "snyk",
  "socket",
  "github",
  "dependabot",
  "renovate",
  "clerk",
  "auth0",
  "pagerduty",
  "statuspage",
  "webauthn",
  "dotenv",
  "anthropic",
  "langchain",
]);

export const SimpleIcon: React.FC<{
  slug: string;
  size?: number;
  color?: string;
  label?: string;
  style?: React.CSSProperties;
}> = ({ slug, size = 36, color, label, style }) => {
  if (!VERIFIED.has(slug)) {
    return <TextBadge label={label ?? slug} size={size} style={style} />;
  }
  const url = color
    ? `https://cdn.simpleicons.org/${slug}/${color.replace("#", "")}`
    : `https://cdn.simpleicons.org/${slug}`;
  return (
    <img
      src={url}
      alt={label ?? slug}
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        userSelect: "none",
        pointerEvents: "none",
        ...style,
      }}
    />
  );
};

export const TextBadge: React.FC<{
  label: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({ label, size = 36, style }) => (
  <span
    style={{
      width: size,
      height: size,
      borderRadius: 8,
      background: "rgba(37,128,196,0.10)",
      border: "1px solid rgba(37,128,196,0.35)",
      color: "#2580c4",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
      fontSize: size * 0.42,
      fontWeight: 700,
      letterSpacing: -0.5,
      userSelect: "none",
      ...style,
    }}
  >
    {label.slice(0, 2).toUpperCase()}
  </span>
);

export const AppRow: React.FC<{
  apps: { slug: string; label?: string; color?: string }[];
  size?: number;
  gap?: number;
}> = ({ apps, size = 38, gap = 14 }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap,
      flexWrap: "wrap",
    }}
  >
    {apps.map((a) => (
      <div
        key={a.slug + (a.label ?? "")}
        title={a.label ?? a.slug}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 12px",
          background: "rgba(15,23,42,0.04)",
          border: "1px solid rgba(15,23,42,0.10)",
          borderRadius: 10,
        }}
      >
        <SimpleIcon
          slug={a.slug}
          size={size}
          color={a.color}
          label={a.label}
        />
        <span style={{ fontSize: 18, color: "#1e293b", fontWeight: 600 }}>
          {a.label ?? a.slug}
        </span>
      </div>
    ))}
  </div>
);
