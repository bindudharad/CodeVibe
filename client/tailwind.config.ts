import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#070912",
        ink: "#dce7ff",
        cyanPulse: "#20f7ff",
        pinkPulse: "#ff3df2",
        solar: "#ffd166",
        mint: "#58f5b4"
      },
      boxShadow: {
        glow: "0 0 32px rgba(32, 247, 255, 0.28)",
        pink: "0 0 36px rgba(255, 61, 242, 0.24)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
