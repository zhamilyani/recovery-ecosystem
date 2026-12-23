import './styles/main.css';
import { router } from './router.js';
import { initAuth } from './data/auth.js';

document.addEventListener('DOMContentLoaded', () => {
  initAuth();
  router.init();
});
