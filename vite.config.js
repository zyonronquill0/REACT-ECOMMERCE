import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'React E-Commerce App',
        short_name: 'ECommerce',
        description: 'React E-Commerce',
        theme_color: '#000000',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          // In vite.config.js
{
  src: '/icon-192.png',
  sizes: '600x600', // Change this to 600x600 to match your actual file
  type: 'image/png'
},
{
  src: '/icon-512.png',
  sizes: '600x600', // Update this one too if it's the same file
  type: 'image/png'
}
        ]
      }
    })
  ]
})