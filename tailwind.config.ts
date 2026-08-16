import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          hover: 'var(--primary-hover)',
          light: 'var(--primary-light)',
        },
        accent: 'var(--accent)',
      },
      boxShadow: {
        'glow-blue': '0 0 24px -4px rgba(59, 130, 246, 0.5)',
        'glow-cyan': '0 0 24px -4px rgba(56, 189, 248, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
