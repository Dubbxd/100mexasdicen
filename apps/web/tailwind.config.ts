import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}", "./stores/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        stage: {
          // Paleta extraida del logo "100 Mexas Dicen":
          // azul real de fondo, dorado del marco, rojo del "100",
          // amarillo de "Mexas", plata de "Dicen", bombillas calidas.
          ink: "#04123A",
          panel: "#0A2870",
          line: "#F2A82B",
          white: "#F5F8FF",
          // "Curtain" reusado como fondo azul real (panel principal)
          curtain: "#1E5FD9",
          curtainDark: "#0A2870",
          curtainLight: "#3A82F0",
          // Dorados del marco con bombillas
          gold: "#F2A82B",
          goldDark: "#9A5D04",
          goldGlow: "#FFD86B",
          bulb: "#FFE8A8",
          bulbOff: "#3A2C0A",
          // Superficie central (azul profundo con halo)
          board: "#0A2870",
          boardDeep: "#04123A",
          // Acentos: azul claro y rojo del "100"
          blue: "#1E5FD9",
          cyan: "#3A82F0",
          cyanDark: "#0A2870",
          magenta: "#E63B1E",
          magentaDark: "#B8120D",
          // Estados y texto plata "Dicen"
          red: "#E63B1E",
          strike: "#E63B1E",
          green: "#1FBF6B",
          silver: "#D5D9DE",
          digit: "#FFD23B"
        }
      },
      fontFamily: {
        display: ["Bungee", "Anton", "Impact", "system-ui", "sans-serif"],
        marquee: ["'Bungee Inline'", "Bungee", "Impact", "system-ui", "sans-serif"],
        segment: ["'Share Tech Mono'", "'Courier New'", "monospace"],
        sans: ["Oswald", "Barlow Condensed", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        stage: "0 30px 80px rgba(0, 0, 0, 0.65)",
        glow: "0 0 0 2px #F2A82B, 0 0 24px rgba(242, 168, 43, 0.65)",
        bulb: "0 0 12px #FFE8A8, 0 0 24px rgba(255, 232, 168, 0.7)",
        frame: "inset 0 0 0 2px rgba(242, 168, 43, 0.6), 0 18px 40px rgba(0, 0, 0, 0.7)",
        digit: "inset 0 0 14px rgba(255, 210, 59, 0.4), 0 0 18px rgba(255, 210, 59, 0.3)",
        curtain: "inset 12px 0 32px rgba(0, 0, 0, 0.65), inset -12px 0 32px rgba(0, 0, 0, 0.65)",
        neon: "0 0 14px rgba(242, 168, 43, 0.7), 0 0 28px rgba(230, 59, 30, 0.55)"
      },
      keyframes: {
        "bulb-chase": {
          "0%, 100%": { opacity: "0.25", boxShadow: "0 0 4px rgba(255, 230, 128, 0.2)" },
          "50%": { opacity: "1", boxShadow: "0 0 14px #FFE680, 0 0 28px rgba(255, 230, 128, 0.7)" }
        },
        "bulb-flicker": {
          "0%, 100%": { opacity: "1" },
          "45%": { opacity: "0.6" },
          "55%": { opacity: "1" }
        },
        "stamp-in": {
          "0%": { transform: "scale(2.2) rotate(-12deg)", opacity: "0" },
          "60%": { transform: "scale(0.85) rotate(-12deg)", opacity: "1" },
          "100%": { transform: "scale(1) rotate(-12deg)", opacity: "1" }
        },
        "shake-x": {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-8px)" },
          "40%": { transform: "translateX(8px)" },
          "60%": { transform: "translateX(-6px)" },
          "80%": { transform: "translateX(6px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(242, 168, 43, 0.7)" },
          "50%": { boxShadow: "0 0 0 18px rgba(242, 168, 43, 0)" }
        },
        "rays-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        "neon-pulse": {
          "0%, 100%": { filter: "drop-shadow(0 0 6px #F2A82B) drop-shadow(0 0 12px #FFD23B)" },
          "50%": { filter: "drop-shadow(0 0 14px #F2A82B) drop-shadow(0 0 24px #FFD23B)" }
        }
      },
      animation: {
        "bulb-chase": "bulb-chase 1.4s ease-in-out infinite",
        "bulb-flicker": "bulb-flicker 3s ease-in-out infinite",
        "stamp-in": "stamp-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "shake-x": "shake-x 0.4s ease-in-out",
        shimmer: "shimmer 2.4s linear infinite",
        "pulse-gold": "pulse-gold 1.6s ease-out infinite",
        "rays-spin": "rays-spin 40s linear infinite",
        "neon-pulse": "neon-pulse 2.4s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
