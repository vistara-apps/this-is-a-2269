/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        text: 'hsl(240, 5%, 96%)',
        textMuted: 'hsl(240, 5%, 64%)',
        primary: 'hsl(260, 85%, 60%)',
        primaryHover: 'hsl(260, 85%, 55%)',
        accent: 'hsl(340, 82%, 62%)',
        surface: 'hsl(240, 8%, 10%)',
        surfaceElevated: 'hsl(240, 8%, 14%)',
        border: 'hsl(240, 8%, 18%)',
        success: 'hsl(142, 71%, 45%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 84%, 60%)',
        wellness: 'hsl(160, 60%, 50%)',
        mental: 'hsl(280, 60%, 65%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 3%, 0.12)',
        'elevated': '0 16px 48px hsla(240, 10%, 3%, 0.18)',
        'glow': '0 0 32px hsla(260, 85%, 60%, 0.3)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.22, 1, 0.36, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px hsla(260, 85%, 60%, 0.3)' },
          '50%': { boxShadow: '0 0 40px hsla(260, 85%, 60%, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}