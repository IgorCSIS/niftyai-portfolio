/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  darkMode: "class",

  theme: {
    extend: {
      colors: {
        ink: {
          950: "#090807",
          900: "#0F0E0C",
          800: "#171512",
          700: "#24211C",
          600: "#35312A",
          500: "#4A453C",
        },
        bone: {
          50: "#F7F3EB",
          100: "#EFE8DA",
          200: "#DDD3C2",
          300: "#C4B8A4",
        },
        signal: {
          300: "#FFB199",
          400: "#FF6A3D",
          500: "#FF4D1A",
          600: "#E03A0C",
        },
        mist: {
          50: "#F7F3EB",
          200: "#D9D0C2",
          300: "#A89F90",
          400: "#7A7368",
        },
      },

      fontFamily: {
        sans: ["Satoshi"],
        display: ["Clash Display"],
        mono: ["Geist Mono"],
      },

      textColor: {
        bone: { 200: "var(--ink-2)" },
        mist: { 200: "var(--ink-2)", 300: "var(--ink-3)" },
        signal: { 300: "var(--vermilion)", 400: "var(--vermilion)" },
        red: { 300: "var(--vermilion)", 400: "var(--vermilion)" },
      },
      borderRadius: {
        card: "1.15rem",
        panel: "1.6rem",
      },

      spacing: {
        section: "5.25rem",
        "section-lg": "7.25rem",
      },

      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "mark-draw": {
          "0%": { strokeDashoffset: "240" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.85s cubic-bezier(0.22, 1, 0.36, 1) both",
        "mark-draw": "mark-draw 1.4s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [({ addBase }) => {
    addBase({
      "input::-moz-placeholder, textarea::-moz-placeholder": { color: "var(--ink-4)" },
      "input::placeholder, textarea::placeholder": { color: "var(--ink-4)" },
    });
  }],
};
