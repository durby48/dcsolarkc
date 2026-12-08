import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // DC Solar brand palette — "Evergreen & Dark Gold" truck wrap (Dec 2026).
        // Lead brand colour: headings, header/hero grounds, primary buttons.
        evergreen: "#1F4D36",
        // Skyline deep — darkest ground: footer, deep panels.
        deep: "#123324",
        // Sage stripe — decorative stripes/rules/icons, large text only (3.9:1 on cream).
        sage: "#6E8F58",
        // Antique gold — rules, icons, large accents on light grounds (3.9:1 on cream).
        gold: "#94702C",
        // Small gold text on light grounds (meets 4.5:1 on cream).
        "gold-dark": "#7A5C22",
        // Gold on dark — accents on evergreen/deep; CTA fill under DARK ink text only.
        "gold-light": "#C9A55C",
        // Grounds
        cream: "#F6F0E1",
        "cream-deep": "#EDE4CE",
        surface: "#FFFDF7",
        hairline: "#E3D9C3",
        // Text
        ink: "#1F2A24",
        "ink-soft": "#3E4A42",
        muted: "#5E6B62",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 40px -12px rgba(18, 51, 36, 0.18)",
        "card-hover": "0 20px 50px -12px rgba(18, 51, 36, 0.28)",
        glow: "0 16px 40px -14px rgba(31, 77, 54, 0.55)",
        "glow-gold": "0 16px 40px -14px rgba(201, 165, 92, 0.6)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "spin-slow": "spin-slow 40s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
