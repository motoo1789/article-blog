const { iconsPlugin } = require("@egoist/tailwindcss-icons");

module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  safelist: [
    {
      pattern: /^bg-(red|orange|rose|green|blue|yellow|purple|pink|gray)-(100|200|300|400|500|600|700|800|900)$/,
    },  
  ],
  plugins: [
    require('@tailwindcss/typography'), 
    iconsPlugin({
      // 個別のアイコンパッケージを使用する方法
      collections: {
        mdi: require("@iconify-json/mdi"),
        "simple-icons": require("@iconify-json/simple-icons"),
      },
    }),
  ],
};
