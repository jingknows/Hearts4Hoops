import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import { tournament } from './src/data/tournament.js';

// Adds the Google tag to the very top of the <head> of every page, using the
// ID from src/data/tournament.js. Works with a Tag Manager ID ("GTM-...") or a
// GA4 Measurement ID ("G-..."). Does nothing if the ID is empty.
function googleAnalytics(id) {
  return {
    name: 'google-analytics',
    transformIndexHtml() {
      const isTagManager = /^GTM-[A-Z0-9]+$/.test(id);
      const isGa4 = /^G-[A-Z0-9]+$/.test(id);
      if (!isTagManager && !isGa4) return [];

      const src = isTagManager
        ? `https://www.googletagmanager.com/gtm.js?id=${id}`
        : `https://www.googletagmanager.com/gtag/js?id=${id}`;
      const setup = [
        'window.dataLayer = window.dataLayer || [];',
        'function gtag(){dataLayer.push(arguments);}',
        "gtag('js', new Date());",
        ...(isGa4 ? [`gtag('config', '${id}');`] : []),
      ].join('\n');

      // Same order as Google's snippet: the loader first, then the setup.
      return [
        { tag: 'script', attrs: { async: true, src }, injectTo: 'head-prepend' },
        { tag: 'script', children: setup, injectTo: 'head-prepend' },
      ];
    },
  };
}

export default defineConfig({
  // imagetools shrinks the gallery photos while the site builds.
  plugins: [
    react(),
    // Matches .jpg and .JPG alike (iPhones save photos as .JPG).
    imagetools({ include: /\.(jpe?g|png|webp)\?.*$/i }),
    googleAnalytics(tournament.googleAnalyticsId),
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