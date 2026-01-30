import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // 处理 /admin 路由，让它指向 index.html
    proxy: {}
  },
  build: {
    rollupOptions: {
      input: {
        main: './index.html',
      }
    }
  }
});
