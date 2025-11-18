import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 新しいカラースキーム（幾何学パターン用）
        navy: {
          DEFAULT: '#0D1B3F',
          50: '#E8EBF2',
          100: '#D1D7E5',
          200: '#A3AFCB',
          300: '#7587B1',
          400: '#475F97',
          500: '#0D1B3F',
          600: '#0A1632',
          700: '#081026',
          800: '#050B19',
          900: '#03050D',
        },
        sky: {
          DEFAULT: '#4CC9F0',
          50: '#F0FBFE',
          100: '#E1F7FD',
          200: '#C3EFFB',
          300: '#A5E7F9',
          400: '#87DFF7',
          500: '#4CC9F0',
          600: '#3DA1C0',
          700: '#2E7990',
          800: '#1F5060',
          900: '#0F2830',
        },
        base: {
          DEFAULT: '#F7FAFC',
          dark: '#E2E8F0',
        },
        // 既存のベージュ・ブラウン（後方互換性のため維持）
        beige: {
          50: '#FDFCFB',
          100: '#FAF7F4',
          200: '#F5EFE7',
          300: '#EDE3D8',
          400: '#E5D5C4',
          500: '#D9C2AD',
          600: '#C4A88A',
          700: '#A68968',
          800: '#7D6349',
          900: '#4D3D2E',
        },
        brown: {
          50: '#F8F5F2',
          100: '#EDE6DE',
          200: '#D9CEC0',
          300: '#C4B29E',
          400: '#A8907A',
          500: '#8B6F59',
          600: '#6F5742',
          700: '#5A4433',
          800: '#453327',
          900: '#32241C',
        },
      },
      maxWidth: {
        container: '1120px',
      },
      backgroundImage: {
        'geometric-pattern':
          `linear-gradient(45deg, rgba(13, 27, 63, 0.02) 1px, transparent 1px),
           linear-gradient(-45deg, rgba(13, 27, 63, 0.02) 1px, transparent 1px),
           linear-gradient(0deg, rgba(76, 201, 240, 0.03) 1px, transparent 1px),
           linear-gradient(90deg, rgba(76, 201, 240, 0.03) 1px, transparent 1px)`,
      },
    },
  },
  plugins: [],
}
export default config
