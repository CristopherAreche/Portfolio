/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xsPhone: "370px",
        phone: "380px",
        tablet: "768px",
        tabletLandscape: "1024px",
        laptop: "1440px",
      },
      fontFamily: {
        "main-font": ["var(--font-main)", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      colors: {
        dark_mode_text: "#F5F5F7",
        green_text: "#10B981",
        grey_text: "#0F172A",
        dark_bg: "#050507",
        light_text: "#F5F5F7",
        light_bg: "#F5F5F7",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [require("tailwind-scrollbar-hide")],
};
