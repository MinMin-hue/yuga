/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        sans: ['"Inter Tight"', 'system-ui', 'sans-serif'],
        jp: ['"Noto Serif JP"', 'serif'],
        kr: ['"Noto Serif KR"', 'serif'],
      },
      colors: {
        paper: {
          DEFAULT: '#F5F1E8',
          deep: '#EDE6D3',
          soft: '#FAF7EE',
        },
        ink: {
          DEFAULT: '#1A1714',
          soft: '#5C544A',
          mute: '#8C8275',
          line: '#D8CFB8',
        },
        terracotta: {
          DEFAULT: '#C8553D',
          deep: '#A8412C',
        },
        sage: '#6B7A5A',
        plum: '#7A4B5B',
        lang: {
          en: '#2E4A6B',
          jp: '#B83A4B',
          kr: '#B88A4B',
        },
      },
      boxShadow: {
        paper: '0 1px 0 rgba(26,23,20,0.06), 0 12px 32px -16px rgba(26,23,20,0.18)',
        'paper-lg': '0 1px 0 rgba(26,23,20,0.08), 0 24px 60px -24px rgba(26,23,20,0.25)',
        'ink-press': 'inset 0 2px 0 rgba(26,23,20,0.18)',
      },
      letterSpacing: {
        editorial: '-0.02em',
      },
    },
  },
  plugins: [],
}
