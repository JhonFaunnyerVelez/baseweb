import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1e9b67',
          dark: '#007a9b',
          light: '#22c1c3',
        },
        secondary: {
          DEFAULT: '#f3e5c0',
          dark: '#d9d9d9',
        },
        accent: {
          blue: '#007a9b',
          green: '#1e9b67',
          cyan: '#22c1c3',
          beige: '#f3e5c0',
          gray: '#d9d9d9',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
