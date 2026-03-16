import { ExternalLink } from "lucide-react";

const C = {
  bg: "#0f1117",
  card: "#18181b",
  secondary: "#27272a",
  border: "#2e2e33",
  primary: "#10b981",
  primaryDim: "rgba(16,185,129,0.12)",
  primaryBorder: "rgba(16,185,129,0.2)",
  foreground: "#e4e4e7",
  muted: "#a1a1aa",
  mutedDim: "#3f3f46",
};

const GITHUB_RELEASES =
  "https://github.com/SrWalkerB/SrWalkerB-duck-migration-mongo-tools/releases";

const platforms = [
  {
    name: "Linux",
    files: [
      { ext: ".AppImage", size: "~80 MB" },
      { ext: ".rpm",      size: "~4 MB"  },
      { ext: ".deb",      size: "~4 MB"  },
    ],
  },
  {
    name: "Windows",
    files: [
      { ext: ".exe", size: "~2 MB" },
      { ext: ".msi", size: "~3 MB" },
    ],
  },
  {
    name: "macOS",
    files: [
      { ext: ".dmg",        size: "~3 MB" },
      { ext: ".app.tar.gz", size: "~3 MB" },
    ],
  },
];

export default function Downloads() {
  return (
    <section
      id="downloads"
      style={{ background: C.bg, padding: "0 24px 96px" }}
    >
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        {/* Divider */}
        <div style={{ borderTop: `1px solid ${C.border}`, marginBottom: 80 }} />

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2
            style={{
              fontWeight: 700,
              color: "#ffffff",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Downloads
          </h2>
          <p style={{ marginTop: 12, color: C.muted, fontSize: "1.05rem" }}>
            Escolha o instalador para a sua plataforma.
          </p>
        </div>

        {/* Release card */}
        <div
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            borderRadius: 16,
            overflow: "hidden",
          }}
        >
          {/* Release header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              borderBottom: `1px solid ${C.border}`,
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ color: "#ffffff", fontWeight: 600, fontSize: "0.95rem" }}>
                Duck Migration v0.1.0
              </span>
              <span
                style={{
                  background: "rgba(16,185,129,0.12)",
                  color: C.primary,
                  border: `1px solid rgba(16,185,129,0.25)`,
                  borderRadius: 999,
                  padding: "2px 10px",
                  fontSize: "0.75rem",
                  fontWeight: 500,
                }}
              >
                Em breve
              </span>
            </div>
            <a
              href={GITHUB_RELEASES}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: C.muted,
                fontSize: "0.85rem",
                textDecoration: "none",
              }}
            >
              <ExternalLink size={14} />
              GitHub Releases
            </a>
          </div>

          {/* Platforms */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            }}
          >
            {platforms.map((platform, i) => (
              <div
                key={platform.name}
                style={{
                  padding: "20px 20px 24px",
                  borderRight:
                    i < platforms.length - 1 ? `1px solid ${C.border}` : "none",
                }}
              >
                {/* Platform name */}
                <p
                  style={{
                    color: C.foreground,
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    marginBottom: 14,
                  }}
                >
                  {platform.name}
                </p>

                {/* Files */}
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {platform.files.map((file) => (
                    <a
                      key={file.ext}
                      href={GITHUB_RELEASES}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "8px 12px",
                        borderRadius: 8,
                        background: "rgba(255,255,255,0.03)",
                        border: `1px solid ${C.secondary}`,
                        textDecoration: "none",
                      }}
                    >
                      <span
                        style={{
                          color: C.primary,
                          fontSize: "0.85rem",
                          fontFamily: "monospace",
                        }}
                      >
                        {file.ext}
                      </span>
                      <span style={{ color: C.mutedDim, fontSize: "0.75rem" }}>
                        {file.size}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p
          style={{
            textAlign: "center",
            color: C.mutedDim,
            fontSize: "0.8rem",
            marginTop: 16,
          }}
        >
          Os links estarão disponíveis após a primeira release no GitHub.
        </p>
      </div>
    </section>
  );
}
