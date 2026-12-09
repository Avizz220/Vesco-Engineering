import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // VES brand system: logo navy + gold, electric blue, and the cyan glow from the VES film
        canvas: {
          DEFAULT: '#f1f1f3',
          50: '#fafafb',
          100: '#f6f6f7',
          200: '#e7e7ea',
        },
        mist: {
          DEFAULT: '#f5f7fa',
          100: '#fafbfc',
          200: '#eef1f5',
          300: '#e3e7ee',
        },
        ink: {
          DEFAULT: '#0c1729',
          950: '#060d18',
          900: '#0c1729',
          800: '#132441',
          700: '#1f3560',
          600: '#2b4a82',
          500: '#4a6396',
          400: '#7d8aa3',
          300: '#a9b2c3',
        },
        // dark section backgrounds (a lighter navy than ink)
        // deep teal sampled from the VES film, for the hero around it
        film: { DEFAULT: '#041a1c', 700: '#08302f', 900: '#021113' },
        night: {
          DEFAULT: '#12233f',
          700: '#172c4e',
          900: '#0e1c34',
        },
        volt: {
          DEFAULT: '#1c5fd0',
          50: '#eef5ff',
          100: '#dbe8ff',
          200: '#b8d3ff',
          300: '#83b4ff',
          400: '#4287f0',
          500: '#1c5fd0',
          600: '#174fb3',
          700: '#143f8e',
        },
        spark: {
          DEFAULT: '#3fe0d0',
          300: '#8ff0e6',
        },
        gold: {
          DEFAULT: '#e5a800',
          300: '#f7d56b',
          400: '#f2c230',
          500: '#e5a800',
          600: '#c08b00',
        },
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        secondary: {
          50: '#fdf4ff',
          100: '#fae8ff',
          200: '#f5d0fe',
          300: '#f0abfc',
          400: '#e879f9',
          500: '#d946ef',
          600: '#c026d3',
          700: '#a21caf',
          800: '#86198f',
          900: '#701a75',
          950: '#4a044e',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
        'marquee-reverse': 'marquee var(--marquee-duration, 40s) linear infinite reverse',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
