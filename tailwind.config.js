/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.25)",
      },
      backgroundImage: {
        "mesh": "radial-gradient(1200px 600px at 20% 10%, rgba(99,102,241,0.35), transparent 55%), radial-gradient(1000px 600px at 80% 20%, rgba(236,72,153,0.30), transparent 55%), radial-gradient(900px 500px at 60% 90%, rgba(34,197,94,0.20), transparent 60%)",
      },
      colors: {
        ink: {
          950: "#05060a",
          900: "#0b1020",
          800: "#0f1730",
          700: "#16204a",
        }
      }
    },
  },
  plugins: [],
};
