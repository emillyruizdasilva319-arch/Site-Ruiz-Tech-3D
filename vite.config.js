import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const previewMode = process.env.BASE44_PREVIEW_MODE === '1'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    // No preview do Base44 a página é servida em https na porta 443 do proxy.
    ...(previewMode ? { hmr: { clientPort: 443 } } : {}),
  },
})
