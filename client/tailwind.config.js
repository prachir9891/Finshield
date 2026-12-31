/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      spacing: {
        13: "3.25rem"
      },
      colors: {
        navy: {
          DEFAULT: "#0f172a",
          2: "#1e293b",
          bar: "#ffffff"
        },
        royal: {
          DEFAULT: "#4f46e5",
          deep: "#312e81",
          bright: "#6366f1"
        },
        cyan: {
          DEFAULT: "#0ea5e9"
        },
        amber: {
          DEFAULT: "#f59e0b",
          warm: "#fbbf24",
          orange: "#ea580c",
          deep: "#c2410c"
        },
        ice: {
          DEFAULT: "#f8fafc",
          soft: "#f1f5f9",
          mid: "#eef2ff",
          mute: "#475569",
          line: "#cbd5e1"
        }
      },
      fontFamily: {
        sans: ['"Anek Latin"', "system-ui", "sans-serif"]
      },
      boxShadow: {
        device: "0 42px 68px -24px rgba(15, 23, 42, 0.35)",
        cta: "inset 0 1px rgba(255,255,255,0.16), 0 12px 26px -10px rgba(15, 23, 42, 0.55)"
      }
    }
  },
  plugins: []
};
