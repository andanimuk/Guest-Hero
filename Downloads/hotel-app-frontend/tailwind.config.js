/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcd9ff",
          300: "#90c0ff",
          400: "#64a6ff",
          500: "#3b8cff",
          600: "#1f6ef1",
          700: "#1a57c7",
          800: "#1a489e",
          900: "#193f80"
        }
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.5rem'
      },
      boxShadow: {
        'soft': '0 10px 30px rgba(0,0,0,0.06)'
      }
    },
  },
  plugins: [],
}