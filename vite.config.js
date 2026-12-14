import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src',
  publicDir: '../public',
  build: {
    // GitHub Pages serves the site from docs/ on master
    outDir: '../docs',
    emptyOutDir: true,
  },
})
