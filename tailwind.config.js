/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sushi-orange': '#FF7E67', // Salmon-like
        'sushi-dark': '#1A1A1A',   // Nori-like
        'sushi-green': '#A8D8B9',  // Wasabi-like
        'sushi-rice': '#F9F9F9',   // Rice-like
      },
      fontFamily: {
        'display': ['Outfit', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
