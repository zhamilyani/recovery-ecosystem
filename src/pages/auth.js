import { login, register, isAuthenticated } from '../data/auth.js';
import { set } from '../data/store.js';
import { router } from '../router.js';

export function render(app) {
  if (isAuthenticated()) {
    router.go('#/');
    return;
  }

  let isLogin = true;

  function draw() {
    app.innerHTML = `
      <div class="auth-page">
        <div class="auth-cosmos">
          <div class="floating-orb orb1"></div>
          <div class="floating-orb orb2"></div>
          <div class="floating-orb orb3"></div>
          <div class="floating-orb orb4"></div>
          <div class="floating-orb orb5"></div>
        </div>

        <div class="auth-card">
          <div class="auth-logo">
            <div class="logo-circle">\u2728</div>
            <h1>Recovery Ecosystem</h1>
            <p class="auth-subtitle">Путь к исцелению начинается здесь</p>
          </div>

          <div class="auth-toggle">
            <button class="toggle-btn ${isLogin ? 'active' : ''}" id="toLogin">Вход</button>
            <button class="toggle-btn ${!isLogin ? 'active' : ''}" id="toRegister">Регистрация</button>
          </div>

          ${isLogin ? renderLoginForm() : renderRegisterForm()}

          <div class="auth-divider"><span>или</span></div>

          <button class="btn-demo" id="demoLogin">Демо-вход</button>

          <p class="auth-footer">
            ${isLogin
              ? 'Нет аккаунта? <a href="#" id="switchToRegister">Зарегистрируйтесь</a>'
              : 'Уже есть аккаунт? <a href="#" id="switchToLogin">Войдите</a>'
            }
          </p>
        </div>

        <div class="auth-error" id="authError" style="display:none"></div>
      </div>

      <style>
        .auth-page {
          min-height: 100vh; display: flex; align-items: center; justify-content: center;
          position: relative; overflow: hidden;
          background: radial-gradient(ellipse at center, #1a1033 0%, #0f0a1a 50%, #050208 100%);
        }

        .auth-cosmos { position: fixed; inset: 0; pointer-events: none; z-index: 0; }
        .floating-orb {
          position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.3;
          animation: orbFloat 12s ease-in-out infinite alternate;
        }
        .orb1 { width: 300px; height: 300px; background: #7c3aed; top: 10%; left: 10%; animation-delay: 0s; }
        .orb2 { width: 200px; height: 200px; background: #ec4899; top: 60%; right: 15%; animation-delay: -3s; }
        .orb3 { width: 250px; height: 250px; background: #06b6d4; bottom: 10%; left: 30%; animation-delay: -6s; }
        .orb4 { width: 150px; height: 150px; background: #f59e0b; top: 30%; right: 30%; animation-delay: -2s; }
        .orb5 { width: 180px; height: 180px; background: #8b5cf6; bottom: 30%; right: 10%; animation-delay: -8s; }

        @keyframes orbFloat {
          0% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -20px) scale(1.1); }
          66% { transform: translate(-20px, 30px) scale(0.9); }
          100% { transform: translate(10px, -10px) scale(1.05); }
        }

        .auth-card {
          position: relative; z-index: 1;
          width: 100%; max-width: 420px; padding: 40px 32px;
          background: rgba(15, 23, 42, 0.85); backdrop-filter: blur(20px);
          border-radius: 20px; border: 1px solid rgba(124, 58, 237, 0.3);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(124, 58, 237, 0.1);
        }

        .auth-logo { text-align: center; margin-bottom: 28px; }
        .logo-circle {
          width: 64px; height: 64px; margin: 0 auto 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 28px; border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          box-shadow: 0 0 30px rgba(124, 58, 237, 0.4);
        }
        .auth-logo h1 {
          margin: 0; font-size: 1.4rem; color: #e2e8f0;
          background: linear-gradient(135deg, #c084fc, #f9a8d4);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }
        .auth-subtitle { margin: 4px 0 0; color: #64748b; font-size: 0.85rem; }

        .auth-toggle { display: flex; gap: 4px; margin-bottom: 24px; }
        .toggle-btn {
          flex: 1; padding: 10px; border: 1px solid #334155; border-radius: 10px;
          background: transparent; color: #64748b; cursor: pointer; font-size: 0.9rem;
          transition: all 0.3s;
        }
        .toggle-btn.active { background: #7c3aed; color: #fff; border-color: #7c3aed; }

        .auth-form { display: flex; flex-direction: column; gap: 14px; }
        .form-group { display: flex; flex-direction: column; gap: 4px; }
        .form-group label { color: #94a3b8; font-size: 0.8rem; }
        .form-group input {
          padding: 12px 16px; border-radius: 10px; border: 1px solid #334155;
          background: rgba(15, 23, 42, 0.6); color: #e2e8f0; font-size: 0.95rem;
          transition: border-color 0.3s;
        }
        .form-group input:focus { outline: none; border-color: #7c3aed; box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15); }
        .form-group input::placeholder { color: #475569; }

        .btn-submit {
          padding: 14px; border: none; border-radius: 10px; cursor: pointer;
          font-size: 1rem; font-weight: 600; color: #fff;
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          transition: all 0.3s; margin-top: 4px;
        }
        .btn-submit:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(124, 58, 237, 0.4); }

        .auth-divider {
          display: flex; align-items: center; gap: 12px; margin: 20px 0;
          color: #475569; font-size: 0.8rem;
        }
        .auth-divider::before, .auth-divider::after {
          content: ''; flex: 1; height: 1px; background: #334155;
        }

        .btn-demo {
          width: 100%; padding: 12px; border: 1px solid #334155; border-radius: 10px;
          background: rgba(6, 182, 212, 0.1); color: #06b6d4; cursor: pointer;
          font-size: 0.9rem; transition: all 0.3s;
        }
        .btn-demo:hover { background: rgba(6, 182, 212, 0.2); border-color: #06b6d4; }

        .auth-footer { text-align: center; margin-top: 16px; color: #64748b; font-size: 0.85rem; }
        .auth-footer a { color: #c084fc; text-decoration: none; }
        .auth-footer a:hover { text-decoration: underline; }

        .auth-error {
          position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%);
          padding: 12px 24px; background: #ef4444; color: #fff; border-radius: 10px;
          font-size: 0.9rem; z-index: 10; animation: slideUp 0.3s ease;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateX(-50%) translateY(20px); }
          to { opacity: 1; transform: translateX(-50%) translateY(0); }
        }

        @media (max-width: 480px) {
          .auth-card { margin: 16px; padding: 28px 20px; }
        }
      </style>
    `;

    attachListeners();
  }

  function renderLoginForm() {
    return `
      <form class="auth-form" id="loginForm">
        <div class="form-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="your@email.com" required>
        </div>
        <div class="form-group">
          <label>Пароль</label>
          <input type="password" name="password" placeholder="Введите пароль" required>
        </div>
        <button type="submit" class="btn-submit">Войти</button>
      </form>
    `;
  }

  function renderRegisterForm() {
    return `
      <form class="auth-form" id="registerForm">
        <div class="form-group">
          <label>Имя</label>
          <input type="text" name="name" placeholder="Ваше имя" required>
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" name="email" placeholder="your@email.com" required>
        </div>
        <div class="form-group">
          <label>Пароль</label>
          <input type="password" name="password" placeholder="Минимум 6 символов" required minlength="6">
        </div>
        <div class="form-group">
          <label>Подтвердите пароль</label>
          <input type="password" name="confirmPassword" placeholder="Повторите пароль" required>
        </div>
        <button type="submit" class="btn-submit">Зарегистрироваться</button>
      </form>
    `;
  }

  function showError(msg) {
    const el = app.querySelector('#authError');
    el.textContent = msg;
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 3000);
  }

  function attachListeners() {
    // Toggle buttons
    const toLoginBtn = app.querySelector('#toLogin');
    const toRegBtn = app.querySelector('#toRegister');
    if (toLoginBtn) toLoginBtn.addEventListener('click', () => { isLogin = true; draw(); });
    if (toRegBtn) toRegBtn.addEventListener('click', () => { isLogin = false; draw(); });

    // Footer links
    const switchReg = app.querySelector('#switchToRegister');
    const switchLog = app.querySelector('#switchToLogin');
    if (switchReg) switchReg.addEventListener('click', (e) => { e.preventDefault(); isLogin = false; draw(); });
    if (switchLog) switchLog.addEventListener('click', (e) => { e.preventDefault(); isLogin = true; draw(); });

    // Login form
    const loginForm = app.querySelector('#loginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(loginForm);
        const email = fd.get('email').trim();
        const password = fd.get('password');

        if (!email || !password) {
          showError('Заполните все поля');
          return;
        }

        const result = login(email, password);
        if (result.success) {
          router.go('#/');
        } else {
          showError(result.error);
        }
      });
    }

    // Register form
    const regForm = app.querySelector('#registerForm');
    if (regForm) {
      regForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(regForm);
        const name = fd.get('name').trim();
        const email = fd.get('email').trim();
        const password = fd.get('password');
        const confirm = fd.get('confirmPassword');

        if (!name || !email || !password) {
          showError('Заполните все поля');
          return;
        }
        if (password !== confirm) {
          showError('Пароли не совпадают');
          return;
        }
        if (password.length < 6) {
          showError('Пароль минимум 6 символов');
          return;
        }

        const result = register(name, email, password);
        if (result.success) {
          router.go('#/');
        } else {
          showError(result.error);
        }
      });
    }

    // Demo login
    app.querySelector('#demoLogin').addEventListener('click', () => {
      const result = login('demo@recovery.app', 'demo');
      if (result.success) {
        router.go('#/');
      }
    });
  }

  draw();
}
