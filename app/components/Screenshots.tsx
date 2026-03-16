import { ImageIcon } from "lucide-react";

const C = {
  bg: "#0f1117",
  card: "#18181b",
  border: "#2e2e33",
  muted: "#a1a1aa",
  mutedDim: "#3f3f46",
};

const placeholders = [
  "Wizard — Seleção de collections",
  "Progresso em tempo real",
  "Histórico de migrações",
];

export default function Screenshots() {
  return (
    <section
      id="screenshots"
      style={{ background: C.bg, padding: "0 24px 96px" }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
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
            Veja em ação
          </h2>
          <p style={{ marginTop: 12, color: C.muted, fontSize: "1.05rem" }}>
            Interface limpa e guiada do início ao fim.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          {placeholders.map((label) => (
            <div
              key={label}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                height: 200,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
              }}
            >
              <ImageIcon size={28} color={C.mutedDim} />
              <span style={{ color: C.mutedDim, fontSize: "0.8rem" }}>{label}</span>
            </div>
          ))}
        </div>

        <p
          style={{
            textAlign: "center",
            color: C.mutedDim,
            fontSize: "0.8rem",
            marginTop: 20,
          }}
        >
          Screenshots serão adicionados em breve.
        </p>
      </div>
    </section>
  );
}
