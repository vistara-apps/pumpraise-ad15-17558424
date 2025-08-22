module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 86% 45%)',
        accent: 'hsl(280 78% 50%)',
        bg: 'hsl(210 36% 13%)',
        surface: 'hsl(210 36% 19%)',
        'text-primary': 'hsl(0 0% 95%)',
        'text-secondary': 'hsl(210 40% 70%)',
        success: 'hsl(145 63% 50%)',
        warning: 'hsl(35 94% 50%)',
        danger: 'hsl(0 84% 60%)',
      },
      spacing: {
        sm: '4px',
        md: '8px',
        lg: '16px',
        xl: '24px',
        xxl: '32px',
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(210, 36%, 10%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
      },
      transitionDuration: {
        '400': '400ms',
      },
    },
  },
  plugins: [],
}
