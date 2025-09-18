import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import { resolve } from "node:path";
import svgr from "vite-plugin-svgr";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackRouter({ target: "react", autoCodeSplitting: false }),
    viteReact(),
    svgr({
      include: "**/*.svg?react",
      svgrOptions: {
        icon: true,
        replaceAttrValues: {
          "#000": "currentColor",
          "#000000": "currentColor",
          black: "currentColor",
        },
      },
    }),
  ],
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      "~app": resolve(__dirname, "./src/app"),
      "~i18n": resolve(__dirname, "./src/i18n"),
      "~widgets": resolve(__dirname, "./src/widgets"),
      "~features": resolve(__dirname, "./src/features"),
      "~entities": resolve(__dirname, "./src/entities"),
      "~shared": resolve(__dirname, "./src/shared"),
      "~lib": resolve(__dirname, "./src/lib"),
    },
  },
});
