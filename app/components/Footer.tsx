import { Github } from "lucide-react";

const C = {
  bg: "#0f1117",
  border: "#2e2e33",
  primary: "#10b981",
  primaryDim: "rgba(16,185,129,0.12)",
  primaryBorder: "rgba(16,185,129,0.2)",
  foreground: "#e4e4e7",
  muted: "#a1a1aa",
  mutedDim: "#52525b",
};

export default function Footer() {
  return (
    <footer
      style={{
        background: C.bg,
        borderTop: `1px solid ${C.border}`,
        padding: "32px 24px",
      }}
    >
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 28,
              height: 28,
              background: C.primaryDim,
              border: `1px solid ${C.primaryBorder}`,
              borderRadius: 7,
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 38 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M12 5C12 5 8 10 8 19C8 25 10 29 12 32C14 29 16 25 16 19C16 10 12 5 12 5Z"
                fill={C.primary}
              />
              <circle cx="12" cy="31" r="2.5" fill={C.primary} />
              <path
                d="M19 19H30M26 15L30 19L26 23"
                stroke={C.primary}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.6"
              />
              <path
                d="M34 5C34 5 30 10 30 19C30 25 32 29 34 32C36 29 38 25 38 19C38 10 34 5 34 5Z"
                fill={C.primary}
                opacity="0.4"
              />
              <circle cx="34" cy="31" r="2.5" fill={C.primary} opacity="0.4" />
            </svg>
          </div>
          <span style={{ color: C.foreground, fontWeight: 600, fontSize: "0.9rem" }}>
            Duck Migration
          </span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <a
            href="https://github.com/SrWalkerB/SrWalkerB-duck-migration-mongo-tools"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              color: C.muted,
              textDecoration: "none",
              fontSize: "0.875rem",
            }}
          >
            <Github size={15} />
            GitHub
          </a>
          <a
            href="https://github.com/SrWalkerB/SrWalkerB-duck-migration-mongo-tools/releases"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: C.muted,
              textDecoration: "none",
              fontSize: "0.875rem",
            }}
          >
            Releases
          </a>
        </div>

        {/* Copyright */}
        <p style={{ color: C.mutedDim, fontSize: "0.8rem" }}>
          &copy; {new Date().getFullYear()} Duck Migration
        </p>
      </div>
    </footer>
  );
}
