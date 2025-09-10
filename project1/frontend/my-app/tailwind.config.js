/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Ensure all React files are included
  ],
  theme: {
    extend: {
      colors: {
        customPink: '#b12a79'
    },
  },
},
  plugins: [],
};
