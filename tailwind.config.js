/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        neeeda: {
          orange: '#F99B35',
          pink: '#FC67B2',
          blue: '#8B97EA',
          purple: '#A78BDC',
        },
        dark: {
          primary: '#000000',
          secondary: '#0A0A0A',
          card: '#141414',
          elevated: '#1A1A1A',
          input: '#0A0A0A',
        },
        light: {
          primary: '#FAFAFA',
          secondary: '#FFFFFF',
          card: '#FFFFFF',
          elevated: '#FFFFFF',
          input: '#F5F5F5',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'pill': '9999px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease forwards',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-right': 'slideInRight 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-left': 'slideInLeft 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'spin-slow': 'spin 1.5s linear infinite',
        'float': 'float 4s ease-in-out infinite',
        'pulse-gentle': 'gentlePulse 2.5s ease-in-out infinite',
        'draw': 'draw 1.2s ease forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(3deg)' },
        },
        gentlePulse: {
          '0%, 100%': { opacity: '0.95', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
        draw: {
          '0%': { strokeDashoffset: '100' },
          '100%': { strokeDashoffset: '0' },
        },
        fall: {
          '0%': { transform: 'translateY(0)', opacity: '0.6' },
          '100%': { transform: 'translateY(100px)', opacity: '0' },
        },
        fadeOut: {
          '0%': { opacity: '0.8', transform: 'translateY(0)' },
          '100%': { opacity: '0', transform: 'translateY(24px)' },
        },
      },
    },
  },
  plugins: [],
}
