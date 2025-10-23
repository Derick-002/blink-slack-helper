import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 2017,
    // open: true,
    strictPort: true,
    host: '0.0.0.0',
  },
})
