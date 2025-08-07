const { iconsPlugin } = require("@egoist/tailwindcss-icons");

module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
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
