/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#090A0F",
        stage: "#12141D",
        crimson: "#E11D48",
        spotlight: "#F59E0B",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0px, 0) scale(1)" },
          "50%": { transform: "translate3d(18px, -22px, 0) scale(1.06)" },
        },
        floatDelayed: {
          "0%, 100%": { transform: "translate3d(0, 0px, 0) scale(1)" },
          "50%": { transform: "translate3d(-20px, 20px, 0) scale(1.08)" },
        },
        floatBadge: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-5px)" },
        },
        marqueeScroll: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 9s ease-in-out infinite",
        "float-delayed": "floatDelayed 11s ease-in-out infinite",
        "float-badge": "floatBadge 3.6s ease-in-out infinite",
        marquee: "marqueeScroll 28s linear infinite",
      },
    },
  },
  plugins: [],
};
