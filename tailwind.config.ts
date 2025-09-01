/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['var(--font-playfair)'],
        nunito: ['var(--font-nunito)'],
        amatic: ['var(--font-amatic)'],
        dancing: ['var(--font-dancing)'],
      },
      backdropBlur: {
        'xs': '2px',
        'xl': '24px',
        '2xl': '40px',
        '3xl': '64px',
      },
      backdropSaturate: {
        25: '.25',
        75: '.75',
        125: '1.25',
        150: '1.5',
        200: '2',
      }
    },
  },
  plugins: [],
}
