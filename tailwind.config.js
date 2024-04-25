/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true, 
      padding: 24
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        "paragraph": "#2A0028",
        "primary90": "#9C2097",
        "primary30": "#E995E6",
        "primary40": "#E580E1",
        "primary50": "#E16BDC",
        "gray80": "#565C6B",
        "gray90": "#434A5B",
        "nuetral10": "#FAEBFA",
        "nuetral0": "#FDF7FD",
        "header": "#5D005A",
        "mastBlue80": "#233E4C",
        "mastBlue70": "#3B5460"
      }
    },
  },
  plugins: [],
};
