import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/three/') || id.includes('\\node_modules\\three\\')) {
            return 'vendor-three'
          }
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/') || id.includes('\\node_modules\\react\\') || id.includes('\\node_modules\\react-dom\\')) {
            return 'vendor-react'
          }
          if (id.includes('/src/subfamilies/index') || id.includes('\\src\\subfamilies\\index')) {
            return 'subfamily-index'
          }
          if (id.includes('/src/catalog/index.generated') || id.includes('\\src\\catalog\\index.generated')) {
            return 'catalog-index'
          }
          if (id.includes('/src/core/') || id.includes('\\src\\core\\') || id.includes('/src/traits/') || id.includes('\\src\\traits\\') || id.includes('/src/families/') || id.includes('\\src\\families\\')) {
            return 'modular-core-engine'
          }
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
  },
  test: {
    environment: 'jsdom',
  },
})
