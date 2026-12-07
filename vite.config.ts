import { defineConfig } from "vite";
import { resolve } from "node:path";

// User site (Vrajesh-works.github.io) is served from the domain root.
export default defineConfig({
  base: "/",
  build: {
    target: "es2022",
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        about: resolve(import.meta.dirname, "about.html"),
        notFound: resolve(import.meta.dirname, "404.html"),
      },
    },
  },
});
