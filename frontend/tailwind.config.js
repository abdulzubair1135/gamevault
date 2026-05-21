/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gaming: {
          dark: '#0a0a0c',
          void: '#050506',
          card: 'rgba(20, 20, 25, 0.7)',
          accent: '#8b5cf6', // Purple
          cyan: '#06b6d4',   // Neon Cyan
          magenta: '#d946ef', // Neon Magenta
          glow: 'rgba(139, 92, 246, 0.15)'
        }
      },
      backgroundImage: {
        'neon-gradient': 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #d946ef 100%)',
        'radial-glow': 'radial-gradient(circle at center, rgba(6, 182, 212, 0.15) 0%, rgba(5, 5, 6, 0) 70%)',
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.4)',
        'neon-purple': '0 0 15px rgba(139, 92, 246, 0.4)',
        'rgb-glow': '0 0 20px rgba(139, 92, 246, 0.25), 0 0 40px rgba(6, 182, 212, 0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
