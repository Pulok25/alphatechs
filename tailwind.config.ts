import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#080C14",
          alt: "#0B111D",
        },
        surface: {
          DEFAULT: "#0F172A",
          elevated: "#162035",
          hover: "#1E2942",
        },
        border: {
          subtle: "#1E293B",
          accent: "#334155",
          highlight: "rgba(255, 255, 255, 0.1)",
        },
        primary: {
          DEFAULT: "#3B82F6",
          hover: "#2563EB",
          light: "#60A5FA",
        },
        cyan: {
          glow: "#06B6D4",
        },
        cta: {
          DEFAULT: "#FF5722",
          hover: "#F4511E",
          active: "#E64A19",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          dark: "#128C7E",
          hover: "#20BA5A",
        },
        messenger: {
          DEFAULT: "#0084FF",
          hover: "#0073E6",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
        bengali: ["var(--font-bengali)", "Hind Siliguri", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 25px -5px rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(255, 255, 255, 0.05)",
        "glow-blue": "0 0 35px -5px rgba(59, 130, 246, 0.25)",
        "glow-coral": "0 0 30px -5px rgba(255, 87, 34, 0.35)",
        "glow-whatsapp": "0 4px 20px 0 rgba(37, 211, 102, 0.4)",
      },
      borderRadius: {
        "2xl": "16px",
      },
    },
  },
  plugins: [],
};

export default config;

