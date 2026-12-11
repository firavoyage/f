import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import yaml from '@rollup/plugin-yaml'

export default defineConfig({
  logLevel: 'silent',
  plugins: [react(), yaml()],
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 4096,
    open: true,
    proxy: {
      '/api': {
        target: 'http://localhost:8192',
        ws: true,
      },
    },
  },
  build: {
    outDir: 'build',
    sourcemap: true,
    emptyOutDir: true,
  },
})
