import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: { card: "0 10px 25px rgba(0,0,0,0.10)" },
      animation: { pulseSlow: "pulse 2s ease-in-out infinite" }
    }
  },
  plugins: []
} satisfies Config;