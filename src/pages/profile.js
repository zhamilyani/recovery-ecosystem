import { get, set } from '../data/store.js';
import { getUser, isAuthenticated, updateUser, logout } from '../data/auth.js';

const PROFILE_AVATARS = [
  { id: 'av1', icon: '\uD83E\uDDD8', name: '\u041c\u0435\u0434\u0438\u0442\u0430\u0442\u043e\u0440' },
  { id: 'av2', icon: '\uD83E\uDDD9', name: '\u041c\u0443\u0434\u0440\u0435\u0446' },
  { id: 'av3', icon: '\uD83E\uDDDA', name: '\u0425\u0440\u0430\u043d\u0438\u0442\u0435\u043b\u044c' },
  { id: 'av4', icon: '\uD83E\uDDB8', name: '\u0413\u0435\u0440\u043e\u0439' },
  { id: 'av5', icon: '\uD83C\uDF1F', name: '\u0417\u0432\u0435\u0437\u0434\u0430' },
  { id: 'av6', icon: '\uD83D\uDD2E', name: '\u041c\u0438\u0441\u0442\u0438\u043a' }
];

const LEVEL_NAMES = ['\u0421\u0442\u0430\u0431\u0438\u043b\u0438\u0437\u0430\u0446\u0438\u044f', '\u041e\u0447\u0438\u0449\u0435\u043d\u0438\u0435', '\u041d\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0435', '\u0421\u0438\u043b\u0430', '\u041f\u0440\u043e\u0432\u043e\u0434\u043d\u0438\u043a'];

export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }

  const user = getUser();
  const avatarIcon = user.avatar ? (PROFILE_AVATARS.find(a => a.id === user.avatar)?.icon || user.avatar) : null;
  const avatarLetter = (user.name || 'U').charAt(0).toUpperCase();
  const levelIdx = Math.min((user.level || 1) - 1, LEVEL_NAMES.length - 1);
  const levelName = LEVEL_NAMES[levelIdx];

  const stats = {
    points: get('points') || user.points || 0,
    practices: get('tasksCompleted') || 0,
    daysActive: get('practiceDays') || 0,
    streak: get('streak') || 0
  };

  const currentPlan = get('subscription') || '\u0411\u0430\u0437\u043e\u0432\u044b\u0439';
  const renewalDate = get('renewalDate') || '2026-04-06';
  const settings = get('settings') || { notifications: true, theme: 'dark', language: 'ru' };
  const bio = get('profileBio') || '';
  const memberSince = user.createdAt ? new Date(user.createdAt).toLocaleDateString('ru-RU') : '\u2014';

  container.innerHTML = `
    <div class="profile-page">
      <!-- Profile Header -->
      <section class="profile-header">
        <div class="profile-avatar-large">
          ${avatarIcon || `<span class="avatar-letter">${avatarLetter}</span>`}
        </div>
        <div class="profile-main-info">
          <h2>${user.name || '\u041f\u0443\u0442\u043d\u0438\u043a'}</h2>
          <p class="profile-email">${user.email || ''}</p>
          <span class="profile-level-badge">\u2B50 ${levelName} (\u0443\u0440. ${user.level || 1})</span>
          <p class="member-since">\u0423\u0447\u0430\u0441\u0442\u043d\u0438\u043a \u0441: ${memberSince}</p>
        </div>
      </section>

      <!-- Edit Profile -->
      <section class="profile-section">
        <h3>\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c \u043f\u0440\u043e\u0444\u0438\u043b\u044c</h3>
        <div class="edit-form">
          <div class="form-row">
            <div class="form-group">
              <label>\u0418\u043c\u044f</label>
              <input class="form-input" id="editName" value="${user.name || ''}" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input class="form-input" id="editEmail" value="${user.email || ''}" />
            </div>
          </div>
          <div class="form-group">
            <label>\u041e \u0441\u0435\u0431\u0435</label>
            <textarea class="form-input" id="editBio" rows="3" placeholder="\u0420\u0430\u0441\u0441\u043a\u0430\u0436\u0438\u0442\u0435 \u043e \u0441\u0435\u0431\u0435...">${bio}</textarea>
          </div>
          <div class="form-group">
            <label>\u0410\u0432\u0430\u0442\u0430\u0440</label>
            <div class="avatar-picker">
              ${PROFILE_AVATARS.map(a => `
                <button class="av-pick ${user.avatar === a.id ? 'selected' : ''}" data-avatar="${a.id}">
                  <span>${a.icon}</span>
                  <small>${a.name}</small>
                </button>
              `).join('')}
            </div>
          </div>
          <button class="save-btn" id="saveProfile">\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c</button>
        </div>
      </section>

      <!-- Statistics -->
      <section class="profile-section">
        <h3>\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043a\u0430</h3>
        <div class="profile-stats">
          <div class="p-stat"><div class="p-stat-num">${stats.points}</div><div class="p-stat-label">\u043e\u0447\u043a\u043e\u0432</div></div>
          <div class="p-stat"><div class="p-stat-num">${stats.practices}</div><div class="p-stat-label">\u043f\u0440\u0430\u043a\u0442\u0438\u043a</div></div>
          <div class="p-stat"><div class="p-stat-num">${stats.daysActive}</div><div class="p-stat-label">\u0434\u043d\u0435\u0439 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438</div></div>
          <div class="p-stat"><div class="p-stat-num">${stats.streak}</div><div class="p-stat-label">\u0441\u0435\u0440\u0438\u044f</div></div>
        </div>
      </section>

      <!-- Subscription -->
      <section class="profile-section">
        <h3>\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430</h3>
        <div class="subscription-info">
          <div class="sub-current">
            <strong>\u0422\u0435\u043a\u0443\u0449\u0438\u0439 \u043f\u043b\u0430\u043d:</strong> <span class="sub-plan-name">${currentPlan}</span>
          </div>
          <div class="sub-renewal">
            <strong>\u041f\u0440\u043e\u0434\u043b\u0435\u043d\u0438\u0435:</strong> <span>${renewalDate}</span>
          </div>
          <button class="upgrade-btn" id="upgradePlan">\u041f\u043e\u0432\u044b\u0441\u0438\u0442\u044c \u043f\u043b\u0430\u043d</button>
        </div>
      </section>

      <!-- Services -->
      <section class="profile-section">
        <h3>\u0423\u0441\u043b\u0443\u0433\u0438</h3>
        <div class="services-grid">
          <div class="service-card">
            <h4>\uD83D\uDCDE \u041a\u043e\u043d\u0441\u044c\u0435\u0440\u0436-\u0441\u043b\u0443\u0436\u0431\u0430</h4>
            <p>\u041f\u043e\u043c\u043e\u0449\u044c \u0441 \u0431\u0440\u043e\u043d\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435\u043c \u0440\u0435\u0442\u0440\u0438\u0442\u043e\u0432, \u0436\u0438\u043b\u044c\u0451\u043c, \u043b\u044e\u0431\u044b\u043c\u0438 \u0432\u043e\u043f\u0440\u043e\u0441\u0430\u043c\u0438</p>
            <textarea class="form-input" id="conciergeRequest" rows="2" placeholder="\u041e\u043f\u0438\u0448\u0438\u0442\u0435 \u0432\u0430\u0448 \u0437\u0430\u043f\u0440\u043e\u0441..."></textarea>
            <button class="service-btn" id="sendConcierge">\u041e\u0442\u043f\u0440\u0430\u0432\u0438\u0442\u044c \u0437\u0430\u043f\u0440\u043e\u0441</button>
          </div>
          <div class="service-card">
            <h4>\uD83C\uDFA5 \u041b\u0438\u0447\u043d\u044b\u0439 \u0440\u0430\u0437\u0431\u043e\u0440</h4>
            <p>\u0417\u0430\u043f\u0438\u0448\u0438\u0442\u0435\u0441\u044c \u043d\u0430 \u0432\u0438\u0434\u0435\u043e/\u0430\u0443\u0434\u0438\u043e \u0441\u0435\u0441\u0441\u0438\u044e \u0441 \u043d\u0430\u0441\u0442\u0430\u0432\u043d\u0438\u043a\u043e\u043c</p>
            <div class="session-options">
              <label><input type="radio" name="sessionType" value="video" checked> \u0412\u0438\u0434\u0435\u043e</label>
              <label><input type="radio" name="sessionType" value="audio"> \u0410\u0443\u0434\u0438\u043e</label>
            </div>
            <button class="service-btn" id="bookSession">\u0417\u0430\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f</button>
          </div>
        </div>
      </section>

      <!-- Settings -->
      <section class="profile-section">
        <h3>\u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438</h3>
        <div class="settings-list">
          <div class="setting-item">
            <span>\u0423\u0432\u0435\u0434\u043e\u043c\u043b\u0435\u043d\u0438\u044f</span>
            <label class="toggle">
              <input type="checkbox" id="notifToggle" ${settings.notifications ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="setting-item">
            <span>\u0422\u0435\u043c\u0430 \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d\u0438\u044f</span>
            <select class="form-select" id="themeSelect">
              <option value="dark" ${settings.theme === 'dark' ? 'selected' : ''}>\u0422\u0451\u043c\u043d\u0430\u044f</option>
              <option value="light" ${settings.theme === 'light' ? 'selected' : ''}>\u0421\u0432\u0435\u0442\u043b\u0430\u044f</option>
            </select>
          </div>
          <div class="setting-item">
            <span>\u042f\u0437\u044b\u043a</span>
            <select class="form-select" id="langSelect">
              <option value="ru" ${settings.language === 'ru' ? 'selected' : ''}>\u0420\u0443\u0441\u0441\u043a\u0438\u0439</option>
              <option value="en" ${settings.language === 'en' ? 'selected' : ''}>English</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Legal -->
      <section class="profile-section legal-section">
        <a href="#" class="legal-link">\u041e\u0442\u043a\u0430\u0437 \u043e\u0442 \u043c\u0435\u0434\u0438\u0446\u0438\u043d\u0441\u043a\u043e\u0439 \u043e\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0435\u043d\u043d\u043e\u0441\u0442\u0438</a>
        <a href="#" class="legal-link">\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c\u0441\u043a\u043e\u0435 \u0441\u043e\u0433\u043b\u0430\u0448\u0435\u043d\u0438\u0435</a>
        <a href="#" class="legal-link">\u041f\u043e\u043b\u0438\u0442\u0438\u043a\u0430 \u043a\u043e\u043d\u0444\u0438\u0434\u0435\u043d\u0446\u0438\u0430\u043b\u044c\u043d\u043e\u0441\u0442\u0438</a>
      </section>

      <!-- Logout -->
      <section class="profile-section">
        <button class="logout-btn" id="logoutBtn">\u0412\u044b\u0439\u0442\u0438 \u0438\u0437 \u0430\u043a\u043a\u0430\u0443\u043d\u0442\u0430</button>
      </section>
    </div>

    <style>
      .profile-page { max-width: 750px; margin: 0 auto; padding: 20px; }

      .profile-header {
        display: flex; align-items: center; gap: 24px; margin-bottom: 28px;
        background: linear-gradient(135deg, #7c3aed11, #ec489911);
        padding: 24px; border-radius: 16px; border: 1px solid #334155;
      }
      .profile-avatar-large {
        width: 90px; height: 90px; border-radius: 50%;
        background: linear-gradient(135deg, #7c3aed, #ec4899);
        display: flex; align-items: center; justify-content: center;
        font-size: 3rem; flex-shrink: 0;
      }
      .avatar-letter { color: #fff; font-size: 2.5rem; font-weight: bold; }
      .profile-main-info h2 { margin: 0 0 4px; color: #e2e8f0; }
      .profile-email { color: #94a3b8; font-size: 0.9rem; margin: 0 0 6px; }
      .profile-level-badge {
        display: inline-block; padding: 2px 14px; border-radius: 12px;
        background: #7c3aed22; color: #a78bfa; font-size: 0.85rem;
        border: 1px solid #7c3aed44;
      }
      .member-since { color: #64748b; font-size: 0.8rem; margin: 6px 0 0; }

      .profile-section {
        background: #1e293b; border-radius: 12px; padding: 20px;
        border: 1px solid #334155; margin-bottom: 16px;
      }
      .profile-section h3 { color: #e2e8f0; margin: 0 0 16px; font-size: 1rem; }

      .edit-form { display: flex; flex-direction: column; gap: 14px; }
      .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .form-group { display: flex; flex-direction: column; gap: 4px; }
      .form-group label { color: #94a3b8; font-size: 0.8rem; }
      .form-input {
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        color: #e2e8f0; padding: 10px; font-size: 0.9rem; font-family: inherit;
      }
      .form-input:focus { outline: none; border-color: #7c3aed; }

      .avatar-picker { display: flex; gap: 10px; flex-wrap: wrap; }
      .av-pick {
        display: flex; flex-direction: column; align-items: center; gap: 2px;
        padding: 10px 12px; background: #0f172a; border: 2px solid #334155; border-radius: 12px;
        cursor: pointer; transition: all 0.2s; color: #94a3b8; font-size: 0.7rem;
      }
      .av-pick:hover { border-color: #7c3aed; }
      .av-pick.selected { border-color: #fbbf24; box-shadow: 0 0 10px rgba(251,191,36,0.3); }
      .av-pick span { font-size: 2rem; }

      .save-btn {
        padding: 10px 24px; border: none; border-radius: 10px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.9rem; font-weight: 600; align-self: flex-start;
      }
      .save-btn:hover { opacity: 0.9; }

      .profile-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
      .p-stat {
        background: #0f172a; border-radius: 10px; padding: 14px; text-align: center;
      }
      .p-stat-num { font-size: 1.6rem; font-weight: bold; color: #7c3aed; }
      .p-stat-label { font-size: 0.75rem; color: #94a3b8; margin-top: 2px; }

      .subscription-info { display: flex; flex-direction: column; gap: 8px; }
      .sub-current, .sub-renewal { color: #cbd5e1; font-size: 0.9rem; }
      .sub-plan-name { color: #fbbf24; font-weight: bold; }
      .upgrade-btn {
        margin-top: 8px; padding: 10px 20px; border: none; border-radius: 10px;
        background: linear-gradient(135deg, #f59e0b, #ec4899); color: #fff;
        cursor: pointer; font-weight: 600; align-self: flex-start;
      }
      .upgrade-btn:hover { opacity: 0.9; }

      .services-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .service-card {
        background: #0f172a; border-radius: 12px; padding: 16px;
        border: 1px solid #334155;
      }
      .service-card h4 { color: #e2e8f0; margin: 0 0 6px; font-size: 0.95rem; }
      .service-card p { color: #94a3b8; font-size: 0.8rem; margin: 0 0 10px; }
      .session-options { display: flex; gap: 16px; margin-bottom: 10px; }
      .session-options label { color: #cbd5e1; font-size: 0.85rem; display: flex; align-items: center; gap: 4px; }
      .session-options input { accent-color: #7c3aed; }
      .service-btn {
        padding: 8px 16px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.8rem; margin-top: 6px;
      }
      .service-btn:hover { opacity: 0.9; }

      .settings-list { display: flex; flex-direction: column; gap: 12px; }
      .setting-item {
        display: flex; justify-content: space-between; align-items: center;
        padding: 10px 0; border-bottom: 1px solid #334155;
      }
      .setting-item:last-child { border-bottom: none; }
      .setting-item span { color: #cbd5e1; font-size: 0.9rem; }

      .toggle { position: relative; display: inline-block; width: 44px; height: 24px; }
      .toggle input { opacity: 0; width: 0; height: 0; }
      .toggle-slider {
        position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
        background: #334155; border-radius: 24px; transition: 0.3s;
      }
      .toggle-slider::before {
        content: ''; position: absolute; height: 18px; width: 18px; left: 3px; bottom: 3px;
        background: #fff; border-radius: 50%; transition: 0.3s;
      }
      .toggle input:checked + .toggle-slider { background: #7c3aed; }
      .toggle input:checked + .toggle-slider::before { transform: translateX(20px); }

      .form-select {
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        color: #e2e8f0; padding: 6px 12px; font-size: 0.85rem;
      }
      .form-select:focus { outline: none; border-color: #7c3aed; }

      .legal-section { display: flex; gap: 16px; flex-wrap: wrap; background: transparent; border: none; padding: 0; }
      .legal-link {
        color: #64748b; font-size: 0.8rem; text-decoration: underline;
        transition: color 0.2s;
      }
      .legal-link:hover { color: #94a3b8; }

      .logout-btn {
        width: 100%; padding: 12px; border: 1px solid #ef4444; border-radius: 10px;
        background: transparent; color: #ef4444; cursor: pointer; font-size: 0.9rem;
        transition: all 0.2s;
      }
      .logout-btn:hover { background: #ef444422; }

      @media (max-width: 600px) {
        .profile-header { flex-direction: column; text-align: center; }
        .form-row { grid-template-columns: 1fr; }
        .profile-stats { grid-template-columns: repeat(2, 1fr); }
        .services-grid { grid-template-columns: 1fr; }
      }
    </style>
  `;

  // Avatar picker
  let selectedAvatar = user.avatar;
  container.querySelectorAll('.av-pick').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.av-pick').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedAvatar = btn.dataset.avatar;
    });
  });

  // Save profile
  container.querySelector('#saveProfile').addEventListener('click', () => {
    const name = container.querySelector('#editName').value.trim();
    const email = container.querySelector('#editEmail').value.trim();
    const bio = container.querySelector('#editBio').value.trim();
    if (name) updateUser({ name, email, avatar: selectedAvatar });
    set('profileBio', bio);
    alert('\u041f\u0440\u043e\u0444\u0438\u043b\u044c \u0441\u043e\u0445\u0440\u0430\u043d\u0451\u043d!');
    render(container);
  });

  // Upgrade plan
  container.querySelector('#upgradePlan').addEventListener('click', () => {
    window.location.hash = '#/shop';
  });

  // Concierge request
  container.querySelector('#sendConcierge').addEventListener('click', () => {
    const text = container.querySelector('#conciergeRequest').value.trim();
    if (!text) return alert('\u041e\u043f\u0438\u0448\u0438\u0442\u0435 \u0432\u0430\u0448 \u0437\u0430\u043f\u0440\u043e\u0441');
    alert('\u0417\u0430\u043f\u0440\u043e\u0441 \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d \u0432 \u043a\u043e\u043d\u0441\u044c\u0435\u0440\u0436-\u0441\u043b\u0443\u0436\u0431\u0443!');
    container.querySelector('#conciergeRequest').value = '';
  });

  // Book session
  container.querySelector('#bookSession').addEventListener('click', () => {
    const type = container.querySelector('input[name="sessionType"]:checked').value;
    alert('\u0417\u0430\u044f\u0432\u043a\u0430 \u043d\u0430 ' + (type === 'video' ? '\u0432\u0438\u0434\u0435\u043e' : '\u0430\u0443\u0434\u0438\u043e') + '-\u0441\u0435\u0441\u0441\u0438\u044e \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0430!');
  });

  // Settings
  container.querySelector('#notifToggle').addEventListener('change', (e) => {
    const s = get('settings') || {};
    s.notifications = e.target.checked;
    set('settings', s);
  });

  container.querySelector('#themeSelect').addEventListener('change', (e) => {
    const s = get('settings') || {};
    s.theme = e.target.value;
    set('settings', s);
  });

  container.querySelector('#langSelect').addEventListener('change', (e) => {
    const s = get('settings') || {};
    s.language = e.target.value;
    set('settings', s);
  });

  // Logout
  container.querySelector('#logoutBtn').addEventListener('click', () => {
    logout();
  });
}
