import type { Config } from "tailwindcss";
const { iconsPlugin, getIconCollections } = require("@egoist/tailwindcss-icons");

module.exports = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  plugins: [
    iconsPlugin({
      // 個別のアイコンパッケージを使用する方法
      collections: 
        getIconCollections(['mdi',  'simple-icons']),
    }),
    require('@tailwindcss/typography'), 
  ],
} satisfies Config
