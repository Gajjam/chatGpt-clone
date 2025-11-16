/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        dark: {
          bg: '#1a1a1a',
          secondary: '#2a2a2a',
          border: '#3a3a3a',
          text: '#e0e0e0',
          hover: '#333333'
        },
        light: {
          bg: '#ffffff',
          secondary: '#f7f7f8',
          border: '#e5e5e5',
          text: '#1a1a1a',
          hover: '#ececf1'
        }
      }
    },
  },
  plugins: [],
}
