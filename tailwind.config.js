/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Neon Lime Green accent
        lime: {
          50: '#fefff0',
          100: '#fcffc4',
          200: '#f7ff8a',
          300: '#ecff45',
          400: '#d9ff00', // Main neon lime
          500: '#c6e600',
          600: '#9ab800',
          700: '#748a00',
          800: '#5c6d06',
          900: '#4d5c0a',
        },
        // Dark backgrounds
        dark: {
          DEFAULT: '#0a0a0a',
          50: '#1a1a1a',
          100: '#151515',
          200: '#121212',
          300: '#0f0f0f',
          400: '#0c0c0c',
          500: '#0a0a0a',
          600: '#080808',
          700: '#050505',
          800: '#030303',
          900: '#000000',
        },
        // Light/Warm backgrounds for contrast sections
        light: {
          DEFAULT: '#fafafa',
          50: '#ffffff',
          100: '#fefefe',
          200: '#fcfcfc',
          300: '#f8f8f8',
          400: '#f5f5f5',
          500: '#f0f0f0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Bebas Neue', 'Impact', 'sans-serif'],
        heading: ['Outfit', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        top: "url('./assets/top.jpg')",
        play: "url('./assets/home/play.jpg')",
        game: "url('./assets/game.jpg')",
        shopping: "url('./assets/home/shopping.jpg')",
        aboutTop: "url('./assets/about/court.jpg')",
        contact: "url('./assets/contact.jpg')",
        playHeader: "url('./assets/play/header.jpg')",
        watchHeader: "url('./assets/watch/header.jpg')",
        gearHeader: "url('./assets/gear/header.jpg')",
        contactHeader: "url('./assets/contact/header.jpg')",
      },
      boxShadow: {
        'glow': '0 0 20px rgba(217, 255, 0, 0.3)',
        'glow-lg': '0 0 40px rgba(217, 255, 0, 0.4)',
        'card': '0 8px 32px -4px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 16px 48px -8px rgba(0, 0, 0, 0.4)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(217, 255, 0, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(217, 255, 0, 0.6)' },
        },
      },
    },
  },
  plugins: [],
};
