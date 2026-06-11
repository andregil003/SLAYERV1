import type { Config } from "tailwindcss";

const config: Config = {
  // AQUÍ ESTABA EL ERROR: Ahora buscará correctamente en la raíz "app" y en "src"
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#0a0a0a",
          secondary: "#111111",
        },
        accent: "#E8FF3F",
        text: {
          primary: "#f0f0f0",
          secondary: "#888888",
        },
        danger: "#FF3B30",
        border: "#2a2a2a",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;