/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'prive-dark': '#18181a',
        'prive-card': '#23232b',
        'prive-gold': '#e0b973',
        'prive-text': '#f5f5f7',
        'prive-subtitle': '#b0b0b0',
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'prive-gold': '0 8px 32px 0 #e0b97355, 0 2px 12px rgba(0,0,0,0.25)',
        'prive-gold-hover': '0 12px 40px 0 #e0b97366, 0 4px 16px rgba(0,0,0,0.3)',
      }
    },
  },
  plugins: [],
}
