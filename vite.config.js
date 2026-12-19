import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        pressExplore: resolve(__dirname, "press-explore.html"),
        quoteConfirm: resolve(__dirname, "quote-confirm.html")
      }
    }
  }
});
