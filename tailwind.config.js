/** Same design tokens as the Google Sites draft */
module.exports = {
  content: ["./content/**/*.html", "./lib/content/**/*.js", "./components/**/*.js", "./app/**/*.js"],
  theme: {
    extend: {
      fontFamily: { sans: ['"Noto Sans JP"', '"Inter"', "sans-serif"], serif: ['"Noto Serif JP"', "serif"] },
      colors: { zap: { red: "#C8102E", crimson: "#A00C24", lightred: "#FCE8EB", soft: "#FFF6F7", warmgray: "#F9F9FB" } },
    },
  },
  plugins: [],
};
