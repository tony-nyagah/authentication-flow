export default {
  content: ["./app/**/*.{vue,js,ts,jsx,tsx}", "./nuxt.config.ts"],
  theme: {
    extend: {
      colors: {
        neo: {
          yellow: "#FFDE00",
          pink: "#FF90E8",
          blue: "#90A8ED",
          bg: "#F4F4F0",
        },
      },
      boxShadow: {
        neo: "4px 4px 0px 0px rgba(0,0,0,1)",
        "neo-hover": "2px 2px 0px 0px rgba(0,0,0,1)",
        "neo-input": "inset 2px 2px 0px 0px rgba(0,0,0,0.1)",
      },
    },
  },
  plugins: [],
};
