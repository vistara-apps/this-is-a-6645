/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'primary': 'var(--color-primary)',
        'accent': 'var(--color-accent)',
        'dark': {
          'bg': 'var(--color-dark-bg)',
          'surface': 'var(--color-dark-surface)',
          'border': 'var(--color-dark-border)',
          'text': 'var(--color-dark-text)',
          'muted': 'var(--color-dark-muted)',
        },
      },
      boxShadow: {
        'dark-card': 'var(--shadow-dark-card)',
        'dark-modal': 'var(--shadow-dark-modal)',
      },
      spacing: {
        'sm': 'var(--spacing-sm)',
        'md': 'var(--spacing-md)',
        'lg': 'var(--spacing-lg)',
      },
      borderRadius: {
        'sm': 'var(--radius-sm)',
        'md': 'var(--radius-md)',
        'lg': 'var(--radius-lg)',
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.dark.text'),
            a: {
              color: theme('colors.primary'),
              '&:hover': {
                color: theme('colors.primary'),
                opacity: 0.8,
              },
            },
            h1: {
              color: theme('colors.dark.text'),
            },
            h2: {
              color: theme('colors.dark.text'),
            },
            h3: {
              color: theme('colors.dark.text'),
            },
            h4: {
              color: theme('colors.dark.text'),
            },
            h5: {
              color: theme('colors.dark.text'),
            },
            h6: {
              color: theme('colors.dark.text'),
            },
            strong: {
              color: theme('colors.dark.text'),
            },
            code: {
              color: theme('colors.dark.text'),
            },
            blockquote: {
              color: theme('colors.dark.muted'),
              borderLeftColor: theme('colors.dark.border'),
            },
          },
        },
      }),
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
}

