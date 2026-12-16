import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        pressroom: resolve(__dirname, "pressroom.html"),
        bindery: resolve(__dirname, "bindery.html"),
        templates: resolve(__dirname, "templates.html"),
        quote: resolve(__dirname, "quote.html"),
        about: resolve(__dirname, "about.html")
      }
    }
  }
});
