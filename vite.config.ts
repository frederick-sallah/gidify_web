import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "path"; // Import path module for absolute paths

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"), // Alias '@' to the 'src' directory
      // You can add more aliases as needed, e.g.:
      "@components": path.resolve(__dirname, "./src/components"),
      // '@utils': path.resolve(__dirname, './src/utils'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `
          @import "@/assets/scss/_variables.scss";
          @import "@/assets/scss/_mixins.scss";
          @import "@/assets/scss/_global.scss";
          @import "@/assets/scss/_custom.scss";
          @import "@/assets/scss/app.scss";
        `,
      },
    },
  },
});
