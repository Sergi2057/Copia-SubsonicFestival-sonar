import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },  // el gateway solo admite este origen (CORS_ORIGENES)
  // Build de producción servido con "vite preview": cabeceras de seguridad (en un despliegue real irían en el servidor web)
  preview: {
    port: 5173,
    headers: {
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self'; " +
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com; " +
        "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com; " +
        "img-src 'self' data: https:; " +
        "connect-src 'self' http://localhost:8000 https://*.googleapis.com https://*.firebaseapp.com; " +
        "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://*.firebaseapp.com; " +
        "frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    exclude: ['node_modules'],
  },
})
