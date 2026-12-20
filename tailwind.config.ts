import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { navy: '#101B2B', ink: '#111111', paper: '#F4F3EF', gold: '#B59A62', slate: '#303841' }, fontFamily: { sans: ['var(--font-inter)'], display: ['var(--font-display)'] } } }, plugins: [] };
export default config;
