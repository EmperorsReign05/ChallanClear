import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#10233f",
        mist: "#eff4fb",
        surface: "#f7f9fc",
        success: "#1d6f42",
        alert: "#b66a08",
        danger: "#9f2f2f",
        line: "#d8e0ec"
      },
      boxShadow: {
        card: "0 14px 40px rgba(16, 35, 63, 0.08)"
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      fontFamily: {
        sans: ["Segoe UI", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
