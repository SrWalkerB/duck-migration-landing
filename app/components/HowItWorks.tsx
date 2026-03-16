const C = {
  bg: "#0f1117",
  card: "#18181b",
  border: "#2e2e33",
  primary: "#10b981",
  primaryDim: "rgba(16,185,129,0.15)",
  primaryGlow: "rgba(16,185,129,0.3)",
  foreground: "#e4e4e7",
  muted: "#a1a1aa",
};

const steps = [
  {
    n: 1,
    title: "Conecte as instâncias",
    description:
      "Adicione as strings de conexão da origem e do destino. As credenciais ficam criptografadas localmente.",
  },
  {
    n: 2,
    title: "Configure a migração",
    description:
      "Escolha as collections, defina batch size, paralelismo e estratégia de conflito: skip, overwrite ou merge.",
  },
  {
    n: 3,
    title: "Execute e acompanhe",
    description:
      "Inicie a migração e veja o progresso em tempo real. Ao final, valide os dados automaticamente.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{ background: C.bg, padding: "0 24px 96px" }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
        {/* Divider */}
        <div style={{ borderTop: `1px solid ${C.border}`, marginBottom: 80 }} />

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <h2
            style={{
              fontWeight: 700,
              color: "#ffffff",
              fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
              letterSpacing: "-0.01em",
            }}
          >
            Como funciona
          </h2>
        </div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 40,
            position: "relative",
          }}
        >
          {steps.map(({ n, title, description }) => (
            <div
              key={n}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              {/* Number bubble */}
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: C.primaryDim,
                  border: `1px solid ${C.primary}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "1.2rem",
                  color: C.primary,
                  marginBottom: 20,
                  boxShadow: `0 0 16px ${C.primaryGlow}`,
                }}
              >
                {n}
              </div>

              <h3
                style={{
                  color: C.foreground,
                  fontWeight: 600,
                  fontSize: "1rem",
                  marginBottom: 10,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  color: C.muted,
                  fontSize: "0.875rem",
                  lineHeight: 1.65,
                  maxWidth: 280,
                }}
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
