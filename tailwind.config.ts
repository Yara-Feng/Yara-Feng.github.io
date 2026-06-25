import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        heading: 'var(--color-heading)',
        body: 'var(--color-body)',
        muted: 'var(--color-muted)',
        'color-border': 'var(--color-border)',
        bg: 'var(--color-bg)',
        accent: {
          DEFAULT: 'var(--color-accent)',
          ai: 'var(--color-accent-ai)',
          aux: 'var(--color-accent-aux)',
        },
      },
      fontFamily: {
        cn: ['"PingFang SC"', '"Noto Sans SC"', '"Microsoft YaHei"', 'sans-serif'],
        en: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
      },
      maxWidth: {
        site: '1280px',
      },
      spacing: {
        nav: '80px',
      },
      borderRadius: {
        card: '24px',
        full: '999px',
      },
      boxShadow: {
        card: '0 10px 40px rgba(0, 0, 0, 0.08)',
        'card-hover': '0 16px 48px rgba(0, 0, 0, 0.12)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.6s ease forwards',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      letterSpacing: {
        'tight-2': '-0.02em',
        'tight-3': '-0.03em',
        'tight-4': '-0.04em',
      },
    },
  },
  plugins: [],
}

export default config
