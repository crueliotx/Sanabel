/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        warm: "#fff8e8",
        charcoal: "#161411",
        sage: "#6d8c62",
        honey: "#f1c45b",
        wheatLabel: "#CEBF9B",
      },
      boxShadow: {
        soft: "0 14px 36px rgba(42, 31, 12, 0.08)",
        float: "0 24px 70px rgba(42, 31, 12, 0.16)",
      },
      dropShadow: {
        wheat: "0 18px 18px rgba(50, 37, 14, 0.12)",
      },
      fontFamily: {
        huwiya: ["ITF Huwiya", "Arial", "sans-serif"],
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
