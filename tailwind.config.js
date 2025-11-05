/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "float-slow": "float 5s ease-in-out infinite",
        "float-slow-delayed": "float 5s ease-in-out infinite 2.5s", // start half cycle later
      },
      fontFamily: {
        nunito: ["NunitoVariable", "ui-sans-serif", "system-ui", "sans-serif"],
        poppins: ["PoppinsVariable", "ui-sans-serif", "system-ui", "sans-serif"],
        strike: ["ProtestStrike", "ui-sans-serif", "system-ui", "sans-serif"],
        montserrat: ["MontserratLocal", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        darkBlue:" #001549",
        accentOrange: "#F6823A", 
        offWhite: "#F6F4F4",    //card bg
        
        
      },
    }
  },
  plugins: [],
}
