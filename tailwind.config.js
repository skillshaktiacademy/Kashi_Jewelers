/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        luxury: {
          black: '#0C0C0E',
          deep: '#111115',
          charcoal: '#18181D',
          card: '#16161B',
          cardBorder: 'rgba(212, 175, 55, 0.15)',
          gold: {
            light: '#F3E5AB',
            champagne: '#E5C483',
            antique: '#C5A059',
            base: '#D4AF37',
            muted: '#8E733E',
            glow: 'rgba(229, 196, 131, 0.25)',
          },
          ivory: {
            DEFAULT: '#F9F7F2',
            soft: '#E8E4DA',
            muted: '#B0AAA0',
          },
          cream: {
            DEFAULT: '#FBF9F5',
            soft: '#F4EFE6',
            card: '#FFFFFF',
            border: '#E8DFCE',
            charcoal: '#222120'
          }
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'serif'],
        display: ['Cinzel', 'serif'],
        cinzelDeco: ['Cinzel Decorative', 'Cinzel', 'serif'],
        oldEnglish: ['UnifrakturMaguntia', 'MedievalSharp', 'Cinzel Decorative', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'luxury-glow': '0 0 25px rgba(229, 196, 131, 0.18)',
        'luxury-card': '0 20px 40px -15px rgba(0, 0, 0, 0.6)',
        'luxury-gold-sm': '0 4px 20px -2px rgba(197, 160, 89, 0.25)',
      },
      animation: {
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { opacity: '0.8' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.7' },
        }
      }
    },
  },
  plugins: [],
}

