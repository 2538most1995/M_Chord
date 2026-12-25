import { defineConfig } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
export default defineConfig({
  root: "client",
  base: "./",
  build: { outDir: "../dist", emptyOutDir: true, target: "es2020" },
  plugins: [
    {
      name: "mamp-index",
      apply: "build",
      closeBundle() {
        const html = readFileSync("dist/index.html", "utf8");
        writeFileSync("index.html", html.replaceAll('="./', '="./dist/'));
      },
    },
  ],
});
