/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pnp: {
          dark: '#2B1C33',
          medium: '#3A2745',
          light: '#4A3357',
          border: '#5A4168',
        },
        ink: '#D9D3CC',
        accent: '#FF8C12',
        pendiente: '#4C8DFF',
        'tuvo-caso': '#8C8580',
        ausente: '#D6409F',
        vacaciones: '#2FBF9F',
        turno: '#EF4444',
        person: {
          lozano: '#60a5fa',
          lopez: '#34d399',
          solsol: '#fbbf24',
          olivares: '#c084fc',
          cieza: '#f87171',
        },
      },
    },
  },
  plugins: [],
};