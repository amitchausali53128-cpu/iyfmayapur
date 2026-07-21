/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        merriweather: ['Merriweather', 'serif'],
        'open-sans': ['Open Sans', 'sans-serif'],
        'kaushan': ['Kaushan Script', 'cursive'],
        'lexend': ['Lexend Deca', 'sans-serif'],
        'host': ['Host Grotesk', 'sans-serif'],
      },
      keyframes:{
        textEntrance:{
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        revealOnScroll: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }, 
      },
      animation:{
        'text-load': 'textEntrance 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scroll-reveal': 'revealOnScroll linear both',
      }
    },
  },
  plugins: [],
}
