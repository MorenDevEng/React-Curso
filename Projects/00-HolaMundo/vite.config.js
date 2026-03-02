import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // <--- ESTO ES VITAL
      interval: 100,    // Revisa cambios cada 100ms
    },
  }
})
