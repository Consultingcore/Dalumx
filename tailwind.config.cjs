/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef4fb',
          100: '#d9e6f5',
          200: '#b3cdeb',
          300: '#86aedf',
          400: '#4f86c9',
          500: '#2b64ad',
          600: '#1c4d8f',
          700: '#163d74',
          800: '#0f2e57',
          900: '#0a2140',
          950: '#061427',
        },
        accent: {
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      maxWidth: {
        container: '80rem',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(6 20 39 / 0.08), 0 1px 2px -1px rgb(6 20 39 / 0.08)',
        'card-hover': '0 20px 35px -12px rgb(6 20 39 / 0.18)',
      },
    },
  },
  plugins: [],
}
