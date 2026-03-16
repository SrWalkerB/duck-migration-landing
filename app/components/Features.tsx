import { Lock, Database, Activity, ListChecks, History, Monitor } from "lucide-react";

const C = {
  bg: "#0f1117",
  card: "#18181b",
  border: "#2e2e33",
  primary: "#10b981",
  primaryDim: "rgba(16,185,129,0.12)",
  primaryBorder: "rgba(16,185,129,0.2)",
  foreground: "#e4e4e7",
  muted: "#a1a1aa",
};

const features = [
  {
    Icon: Lock,
    title: "100% local",
    description: "Seus dados nunca saem da sua máquina. Sem nuvem, sem cadastro, sem limites.",
  },
  {
    Icon: Database,
    title: "Qualquer MongoDB",
    description: "Conecta em qualquer instância: local, Atlas, replica sets ou clusters remotos.",
  },
  {
    Icon: Activity,
    title: "Progresso em tempo real",
    description: "Acompanhe a migração collection por collection com barra de progresso ao vivo via SSE.",
  },
  {
    Icon: ListChecks,
    title: "Wizard step-by-step",
    description: "Interface guiada em 6 etapas: escolha origem, destino, collections, configure e execute.",
  },
  {
    Icon: History,
    title: "Histórico de migrações",
    description: "Todas as migrações são salvas localmente em SQLite para consulta e auditoria.",
  },
  {
    Icon: Monitor,
    title: "Multiplataforma",
    description: "Disponível para Linux, Windows e macOS. Instaladores nativos para cada plataforma.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      style={{ background: C.bg, padding: "96px 24px" }}
    >
      <div style={{ maxWidth: 960, margin: "0 auto" }}>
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
            Tudo que você precisa
          </h2>
          <p style={{ marginTop: 12, color: C.muted, fontSize: "1.05rem" }}>
            Simples, privado e poderoso. Sem complicação.
          </p>
        </div>

        {/* Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {features.map(({ Icon, title, description }) => (
            <div
              key={title}
              style={{
                background: C.card,
                border: `1px solid ${C.border}`,
                borderRadius: 12,
                padding: "24px 24px 28px",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 44,
                  height: 44,
                  background: C.primaryDim,
                  border: `1px solid ${C.primaryBorder}`,
                  borderRadius: 10,
                  marginBottom: 16,
                }}
              >
                <Icon size={20} color={C.primary} />
              </div>
              <h3
                style={{
                  color: C.foreground,
                  fontWeight: 600,
                  fontSize: "1rem",
                  marginBottom: 8,
                }}
              >
                {title}
              </h3>
              <p style={{ color: C.muted, fontSize: "0.875rem", lineHeight: 1.65 }}>
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
