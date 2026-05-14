/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        header: "0 2px 10px 0px rgba(0, 0, 0, 0.15)",
      },
      colors: {
        home: "#057088",
        homeExt: "#6BCDCC",
        external: '#6BCDCC',
        main: '#02335B',
        section: '#F5F5F5'
      },
      maxWidth: {
        '1/6': '16.666667%',
        '1/4': '25%',
        '1/2': '50%',
        '3/4': '75%',
        '5/6': '83.333333%',
        '5/12': '41.666667%',
        '7/12': '58.333333%',
        '1/12': '8.333333%',
        '8/12': '66.666667%',
        '1/3': '33.333333%',
        '11/12': '91.666667%'
      },
      backgroundImage: {
        formContact: "url('/src/assets/media/images/bg-form-contact.jpg')",
        formRegister: "url('/src/assets/media/images/bg-form-register.jpg')",
      }

    },
    screens: {
      'sm': '640px',
      // => @media (min-width: 640px) { ... }

      'md': '768px',
      // => @media (min-width: 768px) { ... }

      'lg': '1024px',
      // => @media (min-width: 1024px) { ... }

      'xl': '1200px',

    }
  },
  plugins: [],
};
