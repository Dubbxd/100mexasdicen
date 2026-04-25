import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "100 mexas dicen",
  description: "Juego de encuestas en vivo para host, equipos y pantalla publica.",
  applicationName: "100 mexas dicen"
};

export const viewport: Viewport = {
  themeColor: "#04123A",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
