import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    // GitHub Pages serves the site from docs/ on master
    outDir: '../docs',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'src/index.html'),
        impressum: resolve(import.meta.dirname, 'src/impressum/index.html'),
        datenschutz: resolve(import.meta.dirname, 'src/datenschutz/index.html'),
      },
    },
  },
})
