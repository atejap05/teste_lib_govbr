import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separar React e React-DOM em chunk próprio
          'react-vendor': ['react', 'react-dom'],
          // Separar biblioteca gov-br-react-ui em chunk próprio
          'gov-br-ui': ['gov-br-react-ui'],
        },
      },
    },
    // Aumentar limite de aviso para 600KB (após separação dos chunks)
    chunkSizeWarningLimit: 600,
  },
})
