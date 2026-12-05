import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { radarMiddleware } from './services/local-api.mjs';
export default defineConfig({
  plugins: [react(),tailwindcss(),{
    name:'local-radar-api',
    configureServer(server){server.middlewares.use(radarMiddleware);},
    configurePreviewServer(server){server.middlewares.use(radarMiddleware);}
  }],
  server:{host:'127.0.0.1',port:3000,strictPort:true},
  preview:{host:'127.0.0.1',port:4173,strictPort:true}
});
