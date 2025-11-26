 /** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // ← مهم عشان نتحكم بالكلاس
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkTheme: "#11001F",
        darkHover: "#2a004a",
        lightHover: "#fcf4ff",
      },
    },
  },
  plugins: [],
};
