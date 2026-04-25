import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "100 mexas dicen",
    short_name: "100 mexas",
    description: "Juego de encuestas en vivo para host, equipos y pantalla publica.",
    start_url: "/",
    display: "standalone",
    background_color: "#04123A",
    theme_color: "#04123A",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any"
      }
    ]
  };
}
