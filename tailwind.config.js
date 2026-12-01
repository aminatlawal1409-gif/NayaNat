/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: '#0F2A1C',
        natural: '#3E5E3A',
        sage: '#8EA77B',
        beige: '#EADCC8',
        cream: '#F8F5F0',
        gold: '#C9A646',
        'gold-light': '#E8C96A',
        'forest-light': '#1a3d2a',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'Lato', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C9A646 0%, #E8C96A 50%, #C9A646 100%)',
        'forest-gradient': 'linear-gradient(135deg, #0F2A1C 0%, #3E5E3A 100%)',
        'cream-gradient': 'linear-gradient(180deg, #F8F5F0 0%, #EADCC8 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'luxury': '0 4px 30px rgba(201, 166, 70, 0.15)',
        'product': '0 8px 40px rgba(15, 42, 28, 0.12)',
        'glass': '0 8px 32px rgba(15, 42, 28, 0.08)',
      },
    },
  },
  plugins: [],
}
