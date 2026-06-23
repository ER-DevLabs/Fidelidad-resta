import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fidelidad Restaurantes",
  description: "Sistema de beneficios de alimentación empresarial",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
