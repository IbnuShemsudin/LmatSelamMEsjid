/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          brand: '#0A6B3A',
          forest: '#123D2B',
          deep: '#064A28',
          night: '#0F3324',
          secondary: '#1E6345',
          ring: '#0F7D45',
          tint: '#EEF4F0',
          border: '#DCE6DF',
          track: '#E3ECE6',
        },
        gold: {
          brand: '#C99A2E',
          light: '#F5DA8A',
          soft: '#FFF4DA',
          text: '#7A5A0E',
        },
        ivory: {
          DEFAULT: '#FBF8F1',
          warm: '#F4EFE3',
        },
        charcoal: {
          DEFAULT: '#252D28',
          ink: '#14261C',
        },
        muted: {
          DEFAULT: '#747B75',
          slate: '#4A5C52',
          sage: '#9DB5A8',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', '"Noto Sans Ethiopic"', 'system-ui', 'sans-serif'],
        ethiopic: ['"Noto Sans Ethiopic"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(18, 61, 43, 0.06), 0 1px 3px rgba(18, 61, 43, 0.04)',
        elevated: '0 20px 45px -12px rgba(6, 74, 40, 0.22)',
      },
      borderRadius: {
        card: '16px',
        hero: '24px',
      },
    },
  },
  plugins: [],
};
