import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa';
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({

  base: './',

  // -- Vite plugins
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "prompt",
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'Velune App',
        short_name: 'Velune',
        description: 'Velune - Fashion and stuff',
        theme_color: '#000000',
        background_color: '#000000',
        icons: [
          {
            src: "pwa-64x64.png",
            sizes: "64x64",
            type: "image/png"
          },
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png"
          },
          {
            src: "maskable-icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      }
    })
  ],

  // -- For development : simulate the nginx reverse prox : every /api request is routed to back end service
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      }
    }
  },

  // -- Import aliases for cleaner imports
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      // "@customTypes": path.resolve(import.meta.dirname, "../server/src/types"),
      "@customTypes": path.resolve(import.meta.dirname, "./src/types"),
    },
  }

})
