/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        aloha: {
          pink: '#FF69B4',
          gold: '#FFD700',
          navy: '#1a1f35',
        },
      },
    },
  },
  plugins: [],
}
