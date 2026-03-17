import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#8B2252",
          dark: "#6B1A3E",
          light: "#A93868",
          bg: "#FDF8F3",
          soft: "#F9EEE8",
        },
        dark: "#1C1210",
        gold: {
          DEFAULT: "#D4A574",
          light: "#E8C9A8",
          dark: "#B8864E",
        },
        cream: {
          DEFAULT: "#FDF8F3",
          dark: "#F5EDE4",
        },
        "deck-gray": {
          700: "#5C4A42",
          500: "#8C7B73",
          300: "#DDD5CF",
          200: "rgba(221, 213, 207, 0.5)",
          100: "#F7F3F0",
          50: "#FAFAF8",
        },
        accent: {
          red: "#D94F4F",
          green: "#2D9F6F",
          yellow: "#D4A574",
          peach: "#F5E6DC",
          blue: "#E8DFD4",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Sora", "sans-serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
      borderRadius: {
        "4xl": "24px",
      },
      boxShadow: {
        deck: "0 1px 3px rgba(28,18,16,0.04), 0 6px 24px rgba(28,18,16,0.04)",
        "deck-lg":
          "0 4px 12px rgba(28,18,16,0.08), 0 12px 48px rgba(28,18,16,0.06)",
        "deck-glow": "0 8px 40px rgba(139,34,82,0.15)",
        "deck-gold": "0 8px 40px rgba(212,165,116,0.2)",
        "deck-3d":
          "0 20px 60px rgba(28,18,16,0.12), 0 8px 20px rgba(28,18,16,0.08)",
      },
      backgroundImage: {
        "deck-hero":
          "linear-gradient(180deg, #FDF8F3 0%, #F5E6DC 45%, #FFFFFF 100%)",
        "deck-accent":
          "linear-gradient(152deg, #1C1210 27%, #8B2252 76%, #D4A574 100%)",
        "deck-card":
          "linear-gradient(180deg, #FDF8F3 0%, #FFF9F5 50%, #FFFFFF 100%)",
        "deck-footer": "linear-gradient(180deg, #FFFFFF 0%, #F5EDE4 100%)",
        "deck-dark":
          "linear-gradient(180deg, #1C1210 0%, #2A1520 50%, #1C1210 100%)",
        "deck-subtle": "linear-gradient(180deg, #FAFAF8 0%, #FFFFFF 100%)",
        "deck-warm":
          "linear-gradient(135deg, #FDF8F3 0%, #F9EEE8 50%, #F5E6DC 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
