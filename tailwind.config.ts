import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        black: '#020408',
        deep: '#050b14',
        void: '#08111f',
        navy: '#0a1628',
        'glow-blue': '#2563eb',
        'glow-cyan': '#06b6d4',
        'glow-violet': '#7c3aed',
        star: '#e2e8f0',
        dim: '#64748b',
        muted: '#334155',
        amber: '#f59e0b',
      },
    },
  },
  plugins: [],
}
export default config
