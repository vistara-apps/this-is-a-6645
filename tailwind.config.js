/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 98%)',
        accent: 'hsl(330, 70%, 60%)',
        primary: 'hsl(210, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          bg: 'hsl(210, 30%, 8%)',
          surface: 'hsl(210, 20%, 12%)',
          border: 'hsl(210, 20%, 18%)',
          text: 'hsl(210, 10%, 90%)',
          muted: 'hsl(210, 10%, 60%)'
        }
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px'
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 10px 30px hsla(0, 0%, 0%, 0.12)',
        'dark-card': '0 4px 12px hsla(0, 0%, 0%, 0.3)',
        'dark-modal': '0 10px 30px hsla(0, 0%, 0%, 0.5)'
      }
    },
  },
  plugins: [],
  darkMode: 'class'
}