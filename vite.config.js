import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';

export default defineConfig({
  // imagetools shrinks the gallery photos while the site builds.
  plugins: [
    react(),
    // Matches .jpg and .JPG alike (iPhones save photos as .JPG).
    imagetools({ include: /\.(jpe?g|png|webp)\?.*$/i }),
  ],
  // './' makes the built site work on GitHub Pages at
  // https://<username>.github.io/<repo-name>/ without extra setup.
  base: './',
  build: {
    // One entry per page. Add a line here if you add another .html page.
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        register: resolve(import.meta.dirname, 'register.html'),
        gallery: resolve(import.meta.dirname, 'gallery.html'),
      },
    },
  },
});
