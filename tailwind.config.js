/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./resources/**/*.blade.php",
    "./resources/**/*.js",
    "./resources/**/*.jsx",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui"],
      },
      colors: {
        reka: {
          primary: {
            DEFAULT: "#3173C8",
            light: "#3A7ED6",
            soft: "#7DE6FF",
            yellow: "#FFEC03",
          },
          yellow: {
            light: "#FFEC03",
            dark: "#E0CC00",
          },
          neutral: {
            black: "#000000",
            white: "#FFFFFF",
          },
        },
      },
    },
  },
  plugins: [],
};
