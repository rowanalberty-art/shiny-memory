module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',
        secondary: '#9333EA',
        accent: '#F59E0B',
        background: '#0F172A',
        foreground: '#F8FAFC'
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'spin-slow': 'spin 4s linear infinite',
        'twinkle': 'twinkle 3s ease-in-out infinite',
        'shooting': 'shooting 1.5s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        },
        twinkle: {
          '0%,100%': { opacity: 1 },
          '50%': { opacity: 0.3 }
        },
        shooting: {
          '0%': { transform: 'translateX(-100%) translateY(-100%)', opacity: 0 },
          '30%': { opacity: 1 },
          '100%': { transform: 'translateX(100%) translateY(100%)', opacity: 0 }
        }
      }
    }
  },
  plugins: []
};