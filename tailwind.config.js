/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "#181818",
        gold: "#C89D3C",
        cream: "#F0E9D2"
      },
      boxShadow: {
        glass: "0 8px 30px rgba(0,0,0,0.2)"
      },
      backdropBlur: {
        xs: '2px'
      }
    },
    fontFamily: {
      display: ['var(--font-display)', 'system-ui', 'Inter', 'Poppins', 'sans-serif'],
      body: ['var(--font-body)', 'system-ui', 'Inter', 'Poppins', 'sans-serif']
    }
  },
  plugins: []
}
