import { defineConfig } from "vite"

export default defineConfig({
  base: "./",
  build: {
    outDir: "../app-dist",
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      input: "src/main.ts",
      output: {
        entryFileNames: "main.js",
        chunkFileNames: "chunk-[name].js",
        assetFileNames: (info) =>
          info.names.some((name) => name.endsWith(".css"))
            ? "style.css"
            : "[name][extname]"
      }
    }
  }
})
