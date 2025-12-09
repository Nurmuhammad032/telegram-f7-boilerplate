import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import { resolve } from "node:path";
import svgr from "vite-plugin-svgr";
import tailwindcss from "@tailwindcss/vite";
import { visualizer } from "rollup-plugin-visualizer";
import mkcert from "vite-plugin-mkcert";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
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
    visualizer({ open: true }),
    process.env.HTTPS ? mkcert() : undefined,
  ],
  resolve: {
    alias: {
      "~app": resolve(__dirname, "./src/app"),
      "~icons": resolve(__dirname, "./src/icons"),
      "~i18n": resolve(__dirname, "./src/i18n"),
      "~widgets": resolve(__dirname, "./src/widgets"),
      "~pages": resolve(__dirname, "./src/pages"),
      "~features": resolve(__dirname, "./src/features"),
      "~entities": resolve(__dirname, "./src/entities"),
      "~shared": resolve(__dirname, "./src/shared"),
      "~lib": resolve(__dirname, "./src/lib"),
    },
  },
});
