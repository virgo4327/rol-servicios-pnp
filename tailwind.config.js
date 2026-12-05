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
          dark: '#E4E3DE',
          medium: '#DAD8D2',
          light: '#F2F1EE',
          border: '#8B7E71',
        },
        ink: '#2E2A26',
        accent: '#6B2BFF',
        pendiente: '#2563EB',
        'tuvo-caso': '#6B6560',
        ausente: '#C026D3',
        vacaciones: '#0F766E',
        turno: '#DC2626',
        calendario: '#E5484D',
        noche: '#1E2A3A',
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