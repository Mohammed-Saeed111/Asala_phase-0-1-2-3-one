/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        terracotta: { DEFAULT: "#c0573e", light: "#D98366", dark: "#9A4A2E", 50: "#FBF1EC", 100: "#F3D9CD" },
        sand: { DEFAULT: "#E7D6BE", light: "#fbf9f8", dark: "#D4BE9C" },
        charcoal: { DEFAULT: "#454746", light: "#6b6d6c" },
        trustblue: { DEFAULT: "#1B6CA8", light: "#3E8DC7", dark: "#124E7A", 50: "#EAF3FA" },
        deepgreen: { DEFAULT: "#2F6E4F", light: "#468C6A", dark: "#215239" },
        success: "#2E9E5B", danger: "#D14343", pending: "#E08A2B",
      },
      fontFamily: { sans: ["Be Vietnam Pro", "Cairo", "Tajawal", "system-ui", "sans-serif"], display: ["Be Vietnam Pro", "Tajawal", "sans-serif"] },
      boxShadow: { soft: "0 4px 20px rgba(69,71,70,0.08)", card: "0 2px 12px rgba(69,71,70,0.10)" },
      borderRadius: { xl2: "1.25rem" },
    },
  },
  plugins: [],
};
