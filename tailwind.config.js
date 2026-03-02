/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./App.tsx",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors:{
        primary: '#1F86D9',
        secondary: '#151312',
        light:{
          100: '#C1DEF5',
          200: '#78B5E3',
          300: '#9CA4AB'
        },
        dark:{
          100: '#221f3d',
          200: '#0f0d23'
        },
        accent: '#AB8BFF'
      }
    },
  },
  plugins: [],
};
