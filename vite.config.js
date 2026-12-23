import { defineConfig } from 'vite';
// base: '/' для деплоя на корень домена (Railway/Vercel).
// Для GitHub Pages билдить с GHPAGES=1 → '/recovery-ecosystem/'.
export default defineConfig({
  base: process.env.GHPAGES ? '/recovery-ecosystem/' : '/',
  server: { port: 3008, open: false },
  preview: { host: true, allowedHosts: true },
  root: '.',
  publicDir: 'public'
});
