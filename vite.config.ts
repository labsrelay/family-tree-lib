import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(),],
  build: {
    lib: {
      entry: 'src/index.js',
      name: 'FamilyTree',
      formats: ['es', 'umd'],
      fileName: (format) => `family-tree.${format}.js`
    }
  }  
})
