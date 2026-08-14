import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "var(--color-navy)",
        midnight: "var(--color-midnight)",
        indigo: {
          DEFAULT: "var(--color-indigo)",
          hover: "var(--color-indigo-hover)",
        },
        royal: "var(--color-royal)",
        soft: "var(--color-soft)",
        ice: "var(--color-ice)",
        charcoal: "var(--color-charcoal)",
        slate: "var(--color-slate)",
        silver: "var(--color-silver)",
        mist: "var(--color-mist)",
        success: "var(--color-success)",
        danger: "var(--color-danger)",
        warning: "var(--color-warning)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "1280px",
      },
      borderRadius: {
        control: "4px",
        card: "6px",
      },
      boxShadow: {
        hairline: "0 1px 0 rgba(11, 31, 58, 0.06)",
      },
      minHeight: {
        touch: "44px",
      },
    },
  },
  plugins: [],
};

export default config;
