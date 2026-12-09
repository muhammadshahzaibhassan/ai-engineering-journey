/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: '#f6f7fb',
        card: '#ffffff',
        accent: '#6366f1',
        accentSoft: '#eef0ff'
      }
    }
  },
  plugins: []
};
