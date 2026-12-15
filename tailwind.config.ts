import type { Config } from "tailwindcss";
import { colors, fonts, radius } from "./lib/tokens";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.ts"],
  theme: {
    extend: {
      colors,
      fontFamily: { sans: [fonts.sans], mono: [fonts.mono] },
      borderRadius: { card: radius.card, badge: radius.badge },
      boxShadow: { panel: "0 1px 2px rgb(21 23 28 / 0.06), 0 10px 28px -16px rgb(21 23 28 / 0.35)" },
    },
  },
  plugins: [],
};
export default config;
