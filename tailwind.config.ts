import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0612',
        foreground: '#ffffff',
        primary: {
          DEFAULT: '#ec4899',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#0f0a16',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#fb923c',
          purple: '#a855f7',
          pink: '#f43f5e',
          blue: '#c084fc',
        },
        muted: {
          DEFAULT: '#1c1424',
          foreground: '#c4b5cd',
        },
        card: {
          DEFAULT: 'rgba(15, 10, 22, 0.8)',
          foreground: '#ffffff',
        },
        border: 'rgba(255, 255, 255, 0.08)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #ec4899 0%, #a855f7 100%)',
        'card-gradient': 'linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
        'glow-gradient': 'linear-gradient(135deg, #ec4899 0%, #a855f7 50%, #fb923c 100%)',
        'mesh-gradient': `
          radial-gradient(at 40% 20%, hsla(330, 81%, 60%, 0.15) 0px, transparent 50%),
          radial-gradient(at 80% 0%, hsla(280, 84%, 67%, 0.12) 0px, transparent 50%),
          radial-gradient(at 0% 50%, hsla(24, 95%, 64%, 0.1) 0px, transparent 50%)
        `,
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'gradient': 'gradient 8s linear infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(236, 72, 153, 0.5)' },
          '100%': { boxShadow: '0 0 40px rgba(168, 85, 247, 0.8)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
      fontFamily: {
        sans: ['var(--font-space-grotesk)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      transitionDuration: {
        '400': '400ms',
      },
      blur: {
        '4xl': '128px',
      },
    },
  },
  plugins: [],
}

export default config
