import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Caminho relativo: funciona no GitHub Pages em qualquer subpasta
  base: './',
})
