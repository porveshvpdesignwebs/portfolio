/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bordo: {
          950: '#1D0609',
          900: '#31090E',
          800: '#4B0E16',
          DEFAULT: '#6C151E',
          600: '#8A1E2A',
          500: '#A82A38',
          400: '#C84C59',
          300: '#E2848E',
          100: '#F8DFE2',
        },
        forest: {
          950: '#041211',
          900: '#071F1D',
          800: '#0B2F2C',
          DEFAULT: '#0F3D3A',
          600: '#165652',
          500: '#1F736D',
          400: '#3B9790',
          300: '#72BDB7',
          100: '#D8EEEC',
        },
        cream: {
          50: '#FBF3EA',
          100: '#F8E9D8',
          DEFAULT: '#F5DABF',
          300: '#E8C5A2',
          400: '#D4AC86',
          500: '#B88F69',
          700: '#7A5D43',
          900: '#3A281A',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'glass-dark':
          '0 12px 40px -12px rgba(0, 0, 0, 0.55), inset 0 1px 0 0 rgba(245, 218, 191, 0.22), inset 0 -1px 0 0 rgba(245, 218, 191, 0.05)',
        'glass-light':
          '0 12px 36px -14px rgba(108, 21, 30, 0.16), inset 0 1px 0 0 rgba(255, 252, 248, 0.85), inset 0 -1px 0 0 rgba(15, 61, 58, 0.08)',
        'glow-bordo': '0 0 28px -6px rgba(108, 21, 30, 0.65)',
        'glow-forest': '0 0 28px -6px rgba(15, 61, 58, 0.7)',
        'glow-cream': '0 0 26px -8px rgba(245, 218, 191, 0.45)',
      },
      animation: {
        'float-slow': 'floatSlow 9s ease-in-out infinite',
        'float-medium': 'floatMedium 7s ease-in-out infinite',
        'drift-a': 'driftA 22s ease-in-out infinite alternate',
        'drift-b': 'driftB 26s ease-in-out infinite alternate',
        'drift-c': 'driftC 18s ease-in-out infinite alternate',
        'cube-spin': 'cubeSpin 20s linear infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
        floatMedium: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -12px, 0)' },
        },
        driftA: {
          '0%': { transform: 'translate3d(-4%, -3%, 0) scale(1)' },
          '100%': { transform: 'translate3d(6%, 5%, 0) scale(1.12)' },
        },
        driftB: {
          '0%': { transform: 'translate3d(5%, -4%, 0) scale(1.05)' },
          '100%': { transform: 'translate3d(-6%, 6%, 0) scale(0.95)' },
        },
        driftC: {
          '0%': { transform: 'translate3d(-3%, 4%, 0) scale(0.98)' },
          '100%': { transform: 'translate3d(4%, -5%, 0) scale(1.08)' },
        },
        cubeSpin: {
          '0%': { transform: 'rotateX(-24deg) rotateY(32deg)' },
          '50%': { transform: 'rotateX(-14deg) rotateY(212deg)' },
          '100%': { transform: 'rotateX(-24deg) rotateY(392deg)' },
        },
      },
    },
  },
  plugins: [],
};
