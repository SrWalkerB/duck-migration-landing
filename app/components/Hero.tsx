"use client";

import { Download, ChevronDown } from "lucide-react";

const C = {
  bg: "#0f1117",
  primary: "#10b981",
  primaryDim: "rgba(16,185,129,0.15)",
  primaryBorder: "rgba(16,185,129,0.25)",
  primaryGlow: "rgba(16,185,129,0.35)",
  accent: "#1e3a2f",
  foreground: "#e4e4e7",
  muted: "#a1a1aa",
  border: "#2e2e33",
};

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "0 24px",
        overflow: "hidden",
        background: C.bg,
      }}
    >
      {/* Green glow — mesma lógica do app */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 65% 50% at 50% 0%, rgba(16,185,129,0.13) 0%, transparent 70%)",
        }}
      />

      {/* App icon */}
      <div style={{ position: "relative", zIndex: 1, marginBottom: 24 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            background: C.primaryDim,
            border: `1px solid ${C.primaryBorder}`,
            borderRadius: 16,
          }}
        >
          {/* MongoDB-style leaf + seta de migração */}
          <svg
            width="38"
            height="38"
            viewBox="0 0 38 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-labelledby="hero-logo-title"
          >
            <title id="hero-logo-title">Duck Migration logo</title>
            {/* Leaf esquerda */}
            <path
              d="M12 5C12 5 8 10 8 19C8 25 10 29 12 32C14 29 16 25 16 19C16 10 12 5 12 5Z"
              fill={C.primary}
              opacity="0.85"
            />
            <circle cx="12" cy="31" r="2.5" fill={C.primary} />
            {/* Seta para direita */}
            <path
              d="M19 19H30M26 15L30 19L26 23"
              stroke={C.primary}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
            />
            {/* Leaf direita (destino) */}
            <path
              d="M34 5C34 5 30 10 30 19C30 25 32 29 34 32C36 29 38 25 38 19C38 10 34 5 34 5Z"
              fill={C.primary}
              opacity="0.45"
            />
            <circle cx="34" cy="31" r="2.5" fill={C.primary} opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Title */}
      <h1
        style={{
          position: "relative",
          zIndex: 1,
          fontWeight: 800,
          color: "#ffffff",
          fontSize: "clamp(2.8rem, 8vw, 5rem)",
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
        }}
      >
        Duck Migration
      </h1>

      {/* Tagline */}
      <p
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: 20,
          color: C.muted,
          maxWidth: 500,
          fontSize: "clamp(1rem, 2.5vw, 1.15rem)",
          lineHeight: 1.75,
        }}
      >
        Migre dados entre instâncias MongoDB com um wizard simples.{" "}
        <span style={{ color: C.foreground, fontWeight: 500 }}>
          Tudo roda localmente
        </span>
        , sem enviar nada para a nuvem.
      </p>

      {/* CTA */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          marginTop: 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        <a
          href="https://github.com/SrWalkerB/SrWalkerB-duck-migration-mongo-tools/releases"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "13px 28px",
            borderRadius: 8,
            fontWeight: 600,
            textDecoration: "none",
            background: C.primary,
            fontSize: "1rem",
            boxShadow: `0 0 24px ${C.primaryGlow}`,
            color: "#022c22",
          }}
        >
          <Download size={18} />
          Download grátis
        </a>

        <span style={{ color: "#52525b", fontSize: "0.85rem" }}>
          v0.1.0 &mdash; Windows, macOS e Linux
        </span>

        <a
          href="#downloads"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            color: C.muted,
            fontSize: "0.85rem",
            textDecoration: "none",
          }}
        >
          Outras plataformas <ChevronDown size={14} />
        </a>
      </div>

      {/* Scroll hint */}
      <div
        style={{
          position: "absolute",
          bottom: 32,
          left: "50%",
          zIndex: 1,
          color: "#3f3f46",
          animation: "bounce-arrow 2s ease-in-out infinite",
        }}
      >
        <ChevronDown size={22} />
      </div>
    </section>
  );
}
