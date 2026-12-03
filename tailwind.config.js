/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111318",
        surface: "#191C22",
        ivory: "#F4F1E9",
        lime: "#A6F36B",
        cobalt: "#6575FF",
        muted: "#858994",
        graphite: "#17191E",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(4rem, 15vw, 14rem)", { lineHeight: "0.82", letterSpacing: "-0.055em" }],
        "display-lg": ["clamp(2.75rem, 7vw, 6.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-md": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1", letterSpacing: "-0.03em" }],
      },
      maxWidth: { shell: "88rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
