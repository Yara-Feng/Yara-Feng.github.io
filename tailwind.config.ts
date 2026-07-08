import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        heading: '#111111',
        body: '#555555',
        muted: '#888888',
        border: '#EEEEEE',
        accent: {
          DEFAULT: '#4F8CFF',
          ai: '#CFF7E8',
          aux: '#B58AF3',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          '"PingFang SC"',
          '"Noto Sans SC"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
      },
      maxWidth: {
        site: '1280px',
      },
      spacing: {
        nav: '80px',
      },
      borderRadius: {
        card: '24px',
      },
      boxShadow: {
        card: '0 10px 40px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 16px 48px rgba(0, 0, 0, 0.12)',
      },
      transitionDuration: {
        '250': '250ms',
      },
    },
  },
  plugins: [],
}

export default config
