/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        paper: {
          50: '#fefdf8',
          100: '#fdf9ed',
          200: '#faf2d7',
          300: '#f5e6b3',
          400: '#edd585',
          500: '#e3c05a',
          600: '#d4a832',
          700: '#b08a22',
          800: '#8c6d1e',
          900: '#735a1c',
        },
        ink: {
          50: '#f5f4f0',
          100: '#e8e6df',
          200: '#d1cdc1',
          300: '#b3ad9c',
          400: '#948d7b',
          500: '#7a7265',
          600: '#635c52',
          700: '#504a42',
          800: '#423d37',
          900: '#38332e',
          950: '#1e1b17',
        },
        accent: {
          red: '#c1433a',
          blue: '#2d6a9f',
          green: '#3a7d5e',
          amber: '#c97b2e',
          purple: '#6b4c8c',
        }
      },
      boxShadow: {
        'calendar': '0 20px 60px rgba(0,0,0,0.15), 0 4px 16px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.6)',
        'ring-binding': '4px 0 12px rgba(0,0,0,0.2)',
        'day-hover': '0 4px 12px rgba(0,0,0,0.15)',
        'note-card': '0 2px 8px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.05)',
      },
      backgroundImage: {
        'paper-texture': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E%3Crect width='4' height='4' fill='%23fdf9ed'/%3E%3Ccircle cx='1' cy='1' r='0.5' fill='%23f5e6b3' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      animation: {
        'flip-in': 'flipIn 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'flip-out': 'flipOut 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
        'fade-up': 'fadeUp 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        'pulse-gentle': 'pulseGentle 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        flipIn: {
          '0%': { transform: 'rotateX(-90deg)', opacity: '0' },
          '100%': { transform: 'rotateX(0deg)', opacity: '1' },
        },
        flipOut: {
          '0%': { transform: 'rotateX(0deg)', opacity: '1' },
          '100%': { transform: 'rotateX(90deg)', opacity: '0' },
        },
        fadeUp: {
          '0%': { transform: 'translateY(8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGentle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      },
      perspective: {
        '1000': '1000px',
        '1500': '1500px',
      }
    },
  },
  plugins: [],
}
