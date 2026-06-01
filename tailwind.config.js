/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        heritageCrimson: "#8B1A1A",
        estateGold:      "#C9A84C",
        inkBlack:        "#1A1A1A",
        ivoryParchment:  "#FAF7F2",
        pureWhite:       "#FFFFFF",
        coolGrey:        "#E5E7EB",
      },
    },
  },
  plugins: [],
}