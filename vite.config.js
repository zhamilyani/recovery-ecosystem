import { defineConfig } from 'vite';
export default defineConfig({
  base: '/recovery-ecosystem/',
  server: { port: 3008, open: false },
  root: '.',
  publicDir: 'public'
});
