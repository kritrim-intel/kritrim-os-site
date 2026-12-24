import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

const page = (name: string) => fileURLToPath(new URL(name, import.meta.url));

// GitHub Pages project site: served from /kritrim-os-site/ in production.
export default defineConfig({
  base: process.env.SITE_BASE ?? '/kritrim-os-site/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        index: page('./index.html'),
        about: page('./about.html'),
        downloads: page('./downloads.html'),
        privacy: page('./privacy.html'),
        contact: page('./contact.html'),
        account: page('./account.html'),
        'dev-zone': page('./dev-zone.html'),
      },
    },
  },
});
