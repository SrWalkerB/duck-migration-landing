import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Duck Migration — Migre dados MongoDB localmente",
  description:
    "Ferramenta desktop para migrar dados entre instâncias MongoDB com wizard step-by-step. 100% local, sem nuvem, multiplataforma.",
  keywords: ["MongoDB", "migração", "migration", "database", "Tauri", "desktop"],
  openGraph: {
    title: "Duck Migration",
    description:
      "Migre dados entre instâncias MongoDB com um wizard simples. 100% local, sem nuvem.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={inter.className}
        style={{ background: "#0f1117", color: "#e4e4e7", margin: 0, padding: 0 }}
      >
        {children}
      </body>
    </html>
  );
}
