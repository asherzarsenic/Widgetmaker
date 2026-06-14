/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Core palette - Dark femme goth/gorecore
        abyss: '#000000',
        void: '#0a0a0a',
        shadow: '#111111',
        charcoal: '#1a1a1a',
        smoke: '#2a2a2a',
        ash: '#3a3a3a',

        // Toxic neon green accent
        toxic: '#39FF14',
        'toxic-dim': '#2bcc10',
        'toxic-bright': '#4dff30',
        'toxic-glow': 'rgba(57, 255, 20, 0.3)',

        // Greyish pink accent
        blush: '#D4A5A5',
        'blush-dim': '#b89494',
        'blush-bright': '#e8b8b8',
        'blush-glow': 'rgba(212, 165, 165, 0.3)',

        // Greyish lilac accent
        haze: '#B8A9C9',
        'haze-dim': '#9a8bab',
        'haze-bright': '#cfc3dd',
        'haze-glow': 'rgba(184, 169, 201, 0.3)',

        // Functional colors
        blood: '#8B0000',
        bone: '#E8E8E8',
        ink: '#1a1a1a',
        parchment: '#2d2d2d',
      },
      fontFamily: {
        raw: ['Courier New', 'monospace'],
        display: ['Impact', 'Haettenschweiler', 'sans-serif'],
        script: ['Brush Script MT', 'cursive'],
      },
      boxShadow: {
        'toxic': '0 0 20px rgba(57, 255, 20, 0.4)',
        'blush': '0 0 20px rgba(212, 165, 165, 0.4)',
        'haze': '0 0 20px rgba(184, 169, 201, 0.4)',
        'inner-glow': 'inset 0 0 30px rgba(0, 0, 0, 0.5)',
        'distressed': '2px 2px 0px rgba(57, 255, 20, 0.2), -1px -1px 0px rgba(212, 165, 165, 0.2)',
      },
      animations: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'flicker': 'flicker 0.15s infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(57, 255, 20, 0.4)' },
          '100%': { boxShadow: '0 0 20px rgba(57, 255, 20, 0.8)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.8 },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
        'smudge': "linear-gradient(135deg, transparent 0%, rgba(57, 255, 20, 0.03) 50%, transparent 100%)",
      },
    },
  },
  plugins: [],
};
