import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    target: 'esnext',
    rollupOptions: {
      input: {
        index: resolve(process.cwd(), 'index.html'),
        about: resolve(process.cwd(), 'about.html'),
        roe: resolve(process.cwd(), 'roe.html'),
        eon: resolve(process.cwd(), 'eon.html'),
        contact: resolve(process.cwd(), 'contact.html'),
        admin: resolve(process.cwd(), 'admin.html')
      }
    }
  }
});
