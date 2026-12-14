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
          if (id.includes('/engine/models/custom/') || id.includes('\\engine\\models\\custom\\')) {
            const norm = id.replace(/\\/g, '/')
            const segs = norm.split('/engine/models/custom/')[1]?.split('/') ?? []
            if (segs.length >= 2) {
              const fam = segs[0]
              const file = segs[1].toLowerCase()
              const c = file[0] ?? 'z'
              if (fam === 'text') {
                if (c < 'h') return 'custom-models-text-a'
                if (c < 'q') return 'custom-models-text-b'
                return 'custom-models-text-c'
              }
              if (fam === 'vision' || fam === 'audio' || fam === 'multimodal') {
                return `custom-models-${fam}-${c < 'm' ? 'a' : 'b'}`
              }
              return `custom-models-${fam}`
            }
            return 'custom-models-core'
          }
          if (id.includes('/engine/domains/subfamilies/') || id.includes('\\engine\\domains\\subfamilies\\')) {
            const fname = id.split(/[\\/]/).pop() ?? ''
            return fname < 's' ? 'engine-domains-subfamilies-a' : 'engine-domains-subfamilies-b'
          }
          if (id.includes('/engine/domains/classifier') || id.includes('\\engine\\domains\\classifier') || id.includes('/engine/domains/subfamilyMetadata') || id.includes('\\engine\\domains\\subfamilyMetadata')) {
            return 'legacy-domains-classifier'
          }
          if (id.includes('/engine/domains/') || id.includes('\\engine\\domains\\')) {
            return 'engine-domains'
          }
          if (id.includes('/src/subfamilies/index') || id.includes('\\src\\subfamilies\\index')) {
            return 'subfamily-index'
          }
          if (id.includes('/src/catalog/index') || id.includes('\\src\\catalog\\index')) {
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
