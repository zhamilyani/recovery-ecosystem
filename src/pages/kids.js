import { get, set } from '../data/store.js';
import { getUser, isAuthenticated } from '../data/auth.js';

const LOCATIONS = [
  { id: 'forest', name: '\u041b\u0435\u0441 \u0441\u043f\u043e\u043a\u043e\u0439\u0441\u0442\u0432\u0438\u044f', icon: '\uD83C\uDF32', color: '#10b981', desc: '\u0422\u0438\u0445\u043e\u0435 \u043c\u0435\u0441\u0442\u043e \u0434\u043b\u044f \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438 \u0438 \u0434\u044b\u0445\u0430\u043d\u0438\u044f', unlockAt: 0 },
  { id: 'lake', name: '\u041e\u0437\u0435\u0440\u043e \u043c\u0443\u0434\u0440\u043e\u0441\u0442\u0438', icon: '\uD83C\uDF0A', color: '#38bdf8', desc: '\u0417\u0434\u0435\u0441\u044c \u043c\u043e\u0436\u043d\u043e \u043d\u0430\u0443\u0447\u0438\u0442\u044c\u0441\u044f \u043f\u043e\u043d\u0438\u043c\u0430\u0442\u044c \u0441\u0435\u0431\u044f', unlockAt: 5 },
  { id: 'mountain', name: '\u0413\u043e\u0440\u0430 \u0441\u0438\u043b\u044b', icon: '\u26F0\uFE0F', color: '#f59e0b', desc: '\u0421\u0442\u0430\u043d\u044c \u0441\u0438\u043b\u044c\u043d\u0435\u0435 \u0441 \u043a\u0430\u0436\u0434\u044b\u043c \u0437\u0430\u0434\u0430\u043d\u0438\u0435\u043c', unlockAt: 15 },
  { id: 'valley', name: '\u0414\u043e\u043b\u0438\u043d\u0430 \u0440\u0430\u0434\u043e\u0441\u0442\u0438', icon: '\uD83C\uDF08', color: '#ec4899', desc: '\u041c\u0435\u0441\u0442\u043e \u0438\u0433\u0440 \u0438 \u0432\u0435\u0441\u0435\u043b\u044c\u044f', unlockAt: 25 },
  { id: 'cave', name: '\u041f\u0435\u0449\u0435\u0440\u0430 \u0442\u0430\u0439\u043d', icon: '\uD83D\uDD78\uFE0F', color: '#a78bfa', desc: '\u0420\u0430\u0437\u0433\u0430\u0434\u0430\u0439 \u0441\u0435\u043a\u0440\u0435\u0442\u044b \u0438 \u043d\u0430\u0439\u0434\u0438 \u0441\u043e\u043a\u0440\u043e\u0432\u0438\u0449\u0430', unlockAt: 40 }
];

const KID_AVATARS = [
  { id: 'a1', icon: '\uD83E\uDDB8', name: '\u0413\u0435\u0440\u043e\u0439' },
  { id: 'a2', icon: '\uD83E\uDDD9', name: '\u0412\u043e\u043b\u0448\u0435\u0431\u043d\u0438\u043a' },
  { id: 'a3', icon: '\uD83E\uDDDA', name: '\u0424\u0435\u044f' },
  { id: 'a4', icon: '\uD83D\uDC09', name: '\u0414\u0440\u0430\u043a\u043e\u043d\u0447\u0438\u043a' },
  { id: 'a5', icon: '\uD83E\uDD84', name: '\u0415\u0434\u0438\u043d\u043e\u0440\u043e\u0433' },
  { id: 'a6', icon: '\uD83D\uDC31\u200D\uD83D\uDC09', name: '\u041a\u043e\u0442\u043e\u0434\u0440\u0430\u043a\u043e\u043d' }
];

const QUESTS = [
  { id: 'q1', title: '\u041e\u0447\u0438\u0441\u0442\u0438 \u0441\u0432\u0435\u0442\u043e\u0432\u043e\u0439 \u0449\u0438\u0442', desc: '\u0421\u0434\u0435\u043b\u0430\u0439 5 \u0433\u043b\u0443\u0431\u043e\u043a\u0438\u0445 \u0432\u0434\u043e\u0445\u043e\u0432 \u0438 \u0432\u044b\u0434\u043e\u0445\u043e\u0432, \u043f\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043b\u044f\u044f \u0437\u043e\u043b\u043e\u0442\u043e\u0439 \u0449\u0438\u0442', reward: 3, difficulty: 1, type: 'breathing', icon: '\uD83D\uDEE1\uFE0F' },
  { id: 'q2', title: '\u041d\u0430\u0439\u0434\u0438 \u043a\u0440\u0438\u0441\u0442\u0430\u043b\u043b \u0441\u043f\u043e\u043a\u043e\u0439\u0441\u0442\u0432\u0438\u044f', desc: '\u041f\u043e\u0441\u0438\u0434\u0438 \u0442\u0438\u0445\u043e 5 \u043c\u0438\u043d\u0443\u0442, \u043f\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043b\u044f\u044f \u0441\u0438\u044f\u044e\u0449\u0438\u0439 \u043a\u0440\u0438\u0441\u0442\u0430\u043b\u043b', reward: 5, difficulty: 2, type: 'meditation', icon: '\uD83D\uDC8E' },
  { id: 'q3', title: '\u041f\u043e\u0431\u0435\u0434\u0438 \u0442\u0451\u043c\u043d\u043e\u0435 \u043e\u0431\u043b\u0430\u0447\u043a\u043e', desc: '\u041d\u0430\u0437\u043e\u0432\u0438 \u0441\u0432\u043e\u044e \u044d\u043c\u043e\u0446\u0438\u044e \u0438 \u043d\u0430\u0440\u0438\u0441\u0443\u0439 \u0435\u0451 \u0432 \u0432\u043e\u043e\u0431\u0440\u0430\u0436\u0435\u043d\u0438\u0438, \u043f\u043e\u0442\u043e\u043c \u043e\u0442\u043f\u0443\u0441\u0442\u0438', reward: 4, difficulty: 2, type: 'emotion', icon: '\uD83C\uDF2B\uFE0F' },
  { id: 'q4', title: '\u0421\u0435\u043a\u0440\u0435\u0442\u043d\u0430\u044f \u0441\u0443\u043f\u0435\u0440\u0441\u043f\u043e\u0441\u043e\u0431\u043d\u043e\u0441\u0442\u044c', desc: '\u041f\u043e\u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0439 \u043a\u0430\u0436\u0434\u0443\u044e \u0447\u0430\u0441\u0442\u044c \u0442\u0435\u043b\u0430 \u043e\u0442 \u043c\u0430\u043a\u0443\u0448\u043a\u0438 \u0434\u043e \u043f\u0430\u043b\u044c\u0446\u0435\u0432 \u043d\u043e\u0433', reward: 5, difficulty: 3, type: 'body_scan', icon: '\u2728' },
  { id: 'q5', title: '\u0421\u043e\u0431\u0435\u0440\u0438 \u0440\u0430\u0434\u0443\u0436\u043d\u044b\u0435 \u043a\u0430\u043c\u043d\u0438', desc: '\u0412\u044b\u043f\u043e\u043b\u043d\u0438 3 \u043b\u044e\u0431\u044b\u0445 \u0437\u0430\u0434\u0430\u043d\u0438\u044f \u0441\u0435\u0433\u043e\u0434\u043d\u044f', reward: 10, difficulty: 3, type: 'combo', icon: '\uD83C\uDF08' }
];

const MAGIC_HELPERS = [
  { id: 'mh1', name: '\u0421\u0432\u0435\u0442\u043b\u044f\u0447\u043e\u043a', icon: '\uD83D\uDD2E', unlockAt: 5 },
  { id: 'mh2', name: '\u041b\u0435\u0441\u043d\u043e\u0439 \u0434\u0443\u0445', icon: '\uD83C\uDF3F', unlockAt: 15 },
  { id: 'mh3', name: '\u0412\u043e\u0434\u044f\u043d\u043e\u0439 \u0434\u0440\u0430\u043a\u043e\u043d', icon: '\uD83D\uDC09', unlockAt: 30 },
  { id: 'mh4', name: '\u041e\u0433\u043d\u0435\u043d\u043d\u044b\u0439 \u0444\u0435\u043d\u0438\u043a\u0441', icon: '\uD83D\uDD25', unlockAt: 50 }
];

function getKidsData() {
  const d = get('kids') || {};
  return {
    crystals: d.crystals || 0,
    completedQuests: d.completedQuests || [],
    selectedAvatar: d.selectedAvatar || 'a1',
    unlockedLocations: d.unlockedLocations || ['forest'],
    helpers: d.helpers || [],
    totalCompleted: d.totalCompleted || 0,
    timeToday: d.timeToday || 0
  };
}

function saveKidsData(data) {
  set('kids', data);
}

export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }

  const data = getKidsData();
  const selectedAv = KID_AVATARS.find(a => a.id === data.selectedAvatar) || KID_AVATARS[0];

  container.innerHTML = `
    <div class="kids-page">
      <header class="kids-header">
        <div class="kids-avatar-display">${selectedAv.icon}</div>
        <div>
          <h2>\u041f\u0440\u0438\u0432\u0435\u0442, \u0438\u0441\u0441\u043b\u0435\u0434\u043e\u0432\u0430\u0442\u0435\u043b\u044c!</h2>
          <div class="crystal-counter">\uD83D\uDC8E ${data.crystals} \u043a\u0440\u0438\u0441\u0442\u0430\u043b\u043b\u043e\u0432</div>
        </div>
        <button class="parent-toggle" id="parentToggle">\uD83D\uDD12 \u0420\u043e\u0434\u0438\u0442\u0435\u043b\u044c</button>
      </header>

      <!-- Parent Mode -->
      <div class="parent-panel" id="parentPanel" style="display:none">
        <h3>\uD83D\uDCCA \u041e\u0442\u0447\u0451\u0442 \u0434\u043b\u044f \u0440\u043e\u0434\u0438\u0442\u0435\u043b\u044f</h3>
        <div class="parent-stats">
          <div class="parent-stat"><strong>${data.totalCompleted}</strong><span>\u0417\u0430\u0434\u0430\u043d\u0438\u0439 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043e</span></div>
          <div class="parent-stat"><strong>${data.timeToday} \u043c\u0438\u043d</strong><span>\u0412\u0440\u0435\u043c\u044f \u0441\u0435\u0433\u043e\u0434\u043d\u044f</span></div>
          <div class="parent-stat"><strong>${data.crystals}</strong><span>\u041d\u0430\u043a\u043e\u043f\u043b\u0435\u043d\u043e \u043a\u0440\u0438\u0441\u0442\u0430\u043b\u043b\u043e\u0432</span></div>
          <div class="parent-stat"><strong>${data.completedQuests.length}</strong><span>\u041a\u0432\u0435\u0441\u0442\u043e\u0432 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043e</span></div>
        </div>
        <div class="parent-activities">
          <h4>\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438:</h4>
          <ul>
            ${data.completedQuests.slice(-5).map(qId => {
              const q = QUESTS.find(x => x.id === qId);
              return q ? `<li>\u2705 ${q.title}</li>` : '';
            }).join('') || '<li>\u041f\u043e\u043a\u0430 \u043d\u0435\u0442 \u0437\u0430\u0432\u0435\u0440\u0448\u0451\u043d\u043d\u044b\u0445 \u0437\u0430\u0434\u0430\u043d\u0438\u0439</li>'}
          </ul>
        </div>
        <div class="parent-tips">
          <h4>\uD83D\uDCA1 \u0420\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u0438:</h4>
          <ul>
            <li>\u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0432\u043c\u0435\u0441\u0442\u0435 \u0434\u044b\u0445\u0430\u0442\u0435\u043b\u044c\u043d\u0443\u044e \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443 \u043f\u0435\u0440\u0435\u0434 \u0441\u043d\u043e\u043c</li>
            <li>\u041e\u0431\u0441\u0443\u0434\u0438\u0442\u0435 \u044d\u043c\u043e\u0446\u0438\u0438 \u0434\u043d\u044f \u0432 \u0438\u0433\u0440\u043e\u0432\u043e\u0439 \u0444\u043e\u0440\u043c\u0435</li>
            <li>\u041f\u043e\u0445\u0432\u0430\u043b\u0438\u0442\u0435 \u0437\u0430 \u043a\u0430\u0436\u0434\u044b\u0439 \u0432\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043d\u044b\u0439 \u043a\u0432\u0435\u0441\u0442</li>
            <li>\u041f\u0440\u0435\u0434\u043b\u043e\u0436\u0438\u0442\u0435 \u0440\u0435\u0431\u0451\u043d\u043a\u0443 \u0432\u044b\u0431\u0440\u0430\u0442\u044c \u043d\u043e\u0432\u0443\u044e \u043b\u043e\u043a\u0430\u0446\u0438\u044e</li>
          </ul>
        </div>
      </div>

      <!-- Avatar Builder -->
      <section class="kids-section avatar-builder">
        <h3>\uD83C\uDFA8 \u0412\u044b\u0431\u0435\u0440\u0438 \u0433\u0435\u0440\u043e\u044f</h3>
        <div class="avatar-options">
          ${KID_AVATARS.map(a => `
            <button class="avatar-option ${a.id === data.selectedAvatar ? 'selected' : ''}" data-avatar="${a.id}">
              <span class="avatar-emoji">${a.icon}</span>
              <span class="avatar-name">${a.name}</span>
            </button>
          `).join('')}
        </div>
      </section>

      <!-- Virtual World Map -->
      <section class="kids-section world-map">
        <h3>\uD83D\uDDFA\uFE0F \u0412\u043e\u043b\u0448\u0435\u0431\u043d\u044b\u0439 \u043c\u0438\u0440</h3>
        <div class="locations-grid">
          ${LOCATIONS.map(loc => {
            const unlocked = data.crystals >= loc.unlockAt || data.unlockedLocations.includes(loc.id);
            return `
              <div class="location-card ${unlocked ? 'unlocked' : 'locked-loc'}" style="--loc-color: ${loc.color}" data-location="${loc.id}">
                <span class="loc-icon">${loc.icon}</span>
                <strong>${loc.name}</strong>
                <p>${unlocked ? loc.desc : '\uD83D\uDD12 \u041d\u0443\u0436\u043d\u043e ' + loc.unlockAt + ' \u043a\u0440\u0438\u0441\u0442\u0430\u043b\u043b\u043e\u0432'}</p>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Quest List -->
      <section class="kids-section quest-list">
        <h3>\uD83D\uDCDC \u0410\u043a\u0442\u0438\u0432\u043d\u044b\u0435 \u043a\u0432\u0435\u0441\u0442\u044b</h3>
        <div class="quests-grid">
          ${QUESTS.map(q => {
            const done = data.completedQuests.includes(q.id);
            const stars = '\u2B50'.repeat(q.difficulty) + '\u2606'.repeat(3 - q.difficulty);
            return `
              <div class="quest-card ${done ? 'quest-done' : ''}">
                <div class="quest-icon">${q.icon}</div>
                <div class="quest-content">
                  <strong>${q.title}</strong>
                  <p>${q.desc}</p>
                  <div class="quest-meta">
                    <span class="quest-stars">${stars}</span>
                    <span class="quest-reward">\uD83D\uDC8E +${q.reward}</span>
                  </div>
                </div>
                ${!done ? `<button class="quest-btn" data-quest="${q.id}" data-reward="${q.reward}">\u0412\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u044c!</button>` : '<span class="quest-complete-badge">\u2705</span>'}
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Rewards -->
      <section class="kids-section rewards-section">
        <h3>\uD83C\uDFC6 \u041d\u0430\u0433\u0440\u0430\u0434\u044b</h3>
        <div class="rewards-grid">
          <div class="reward-block">
            <h4>\uD83D\uDC8E \u041a\u0440\u0438\u0441\u0442\u0430\u043b\u043b\u044b: ${data.crystals}</h4>
          </div>
          <div class="reward-block">
            <h4>\uD83D\uDDFA\uFE0F \u041e\u0442\u043a\u0440\u044b\u0442\u043e \u043b\u043e\u043a\u0430\u0446\u0438\u0439: ${data.unlockedLocations.length}/${LOCATIONS.length}</h4>
          </div>
          <div class="reward-block">
            <h4>\u2728 \u041c\u0430\u0433\u0438\u0447\u0435\u0441\u043a\u0438\u0435 \u043f\u043e\u043c\u043e\u0449\u043d\u0438\u043a\u0438</h4>
            <div class="helpers-list">
              ${MAGIC_HELPERS.map(h => {
                const unlocked = data.crystals >= h.unlockAt;
                return `<div class="helper ${unlocked ? 'helper-unlocked' : ''}">
                  <span>${unlocked ? h.icon : '\uD83D\uDD12'}</span>
                  <small>${unlocked ? h.name : h.unlockAt + ' \u043a\u0440\u0438\u0441\u0442.'}</small>
                </div>`;
              }).join('')}
            </div>
          </div>
        </div>
      </section>
    </div>

    <style>
      .kids-page { max-width: 850px; margin: 0 auto; padding: 20px; }

      .kids-header {
        display: flex; align-items: center; gap: 16px; margin-bottom: 24px;
        background: linear-gradient(135deg, #7c3aed22, #ec489922, #f59e0b22);
        padding: 20px; border-radius: 20px; border: 2px solid #7c3aed44;
      }
      .kids-avatar-display { font-size: 3rem; }
      .kids-header h2 { margin: 0 0 4px; color: #e2e8f0; font-size: 1.3rem; }
      .crystal-counter { color: #a78bfa; font-weight: bold; font-size: 1.1rem; }
      .parent-toggle {
        margin-left: auto; padding: 8px 16px; border: 1px solid #475569; border-radius: 10px;
        background: #1e293b; color: #94a3b8; cursor: pointer; font-size: 0.85rem;
      }
      .parent-toggle:hover { border-color: #7c3aed; color: #e2e8f0; }

      .parent-panel {
        background: #0f172a; padding: 24px; margin-bottom: 24px; border-radius: 16px;
        border: 2px solid #475569;
      }
      .parent-panel h3 { color: #e2e8f0; margin: 0 0 16px; }
      .parent-panel h4 { color: #cbd5e1; margin: 12px 0 8px; }
      .parent-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
      .parent-stat {
        background: #1e293b; padding: 12px; text-align: center; border-radius: 12px;
      }
      .parent-stat strong { display: block; font-size: 1.4rem; color: #7c3aed; }
      .parent-stat span { font-size: 0.75rem; color: #94a3b8; }
      .parent-activities ul, .parent-tips ul { list-style: none; padding: 0; }
      .parent-activities li, .parent-tips li { padding: 4px 0; color: #cbd5e1; font-size: 0.9rem; }

      .kids-section { margin-bottom: 24px; }
      .kids-section h3 { color: #e2e8f0; margin-bottom: 12px; }

      .avatar-options { display: flex; gap: 12px; flex-wrap: wrap; }
      .avatar-option {
        display: flex; flex-direction: column; align-items: center; gap: 4px;
        padding: 12px 16px; background: #1e293b; border: 2px solid #334155; border-radius: 16px;
        cursor: pointer; transition: all 0.2s; color: #cbd5e1; font-size: 0.8rem;
      }
      .avatar-option:hover { border-color: #7c3aed; transform: scale(1.05); }
      .avatar-option.selected { border-color: #fbbf24; background: #1e293b; box-shadow: 0 0 15px rgba(251,191,36,0.3); }
      .avatar-emoji { font-size: 2.5rem; }

      .locations-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px; }
      .location-card {
        padding: 20px 14px; text-align: center; cursor: pointer; border-radius: 16px;
        background: linear-gradient(135deg, color-mix(in srgb, var(--loc-color) 15%, #1e293b), #1e293b);
        border: 2px solid color-mix(in srgb, var(--loc-color) 40%, transparent);
        transition: all 0.3s;
      }
      .location-card:hover { transform: translateY(-4px); box-shadow: 0 8px 25px rgba(0,0,0,0.3); }
      .location-card.locked-loc { opacity: 0.4; filter: grayscale(0.5); cursor: default; }
      .loc-icon { font-size: 2.5rem; display: block; margin-bottom: 8px; }
      .location-card strong { color: #e2e8f0; display: block; margin-bottom: 4px; font-size: 0.9rem; }
      .location-card p { margin: 0; font-size: 0.75rem; color: #94a3b8; }

      .quests-grid { display: flex; flex-direction: column; gap: 12px; }
      .quest-card {
        display: flex; align-items: center; gap: 14px;
        padding: 16px; background: #1e293b; border: 2px solid #334155; border-radius: 16px;
        transition: all 0.2s;
      }
      .quest-card:hover { border-color: #7c3aed; }
      .quest-card.quest-done { opacity: 0.5; }
      .quest-icon { font-size: 2rem; min-width: 40px; text-align: center; }
      .quest-content { flex: 1; }
      .quest-content strong { color: #e2e8f0; display: block; margin-bottom: 2px; }
      .quest-content p { margin: 0 0 6px; font-size: 0.8rem; color: #94a3b8; }
      .quest-meta { display: flex; gap: 12px; font-size: 0.8rem; }
      .quest-stars { color: #fbbf24; }
      .quest-reward { color: #a78bfa; font-weight: bold; }
      .quest-btn {
        padding: 10px 18px; border: none; border-radius: 12px; cursor: pointer;
        background: linear-gradient(135deg, #10b981, #059669); color: #fff;
        font-weight: bold; font-size: 0.9rem; transition: transform 0.15s;
        white-space: nowrap;
      }
      .quest-btn:hover { transform: scale(1.05); }
      .quest-complete-badge { font-size: 1.5rem; }

      .rewards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
      .reward-block {
        background: #1e293b; padding: 16px; border: 2px solid #334155; border-radius: 16px;
      }
      .reward-block h4 { color: #e2e8f0; margin: 0 0 8px; font-size: 0.9rem; }
      .helpers-list { display: flex; gap: 10px; flex-wrap: wrap; }
      .helper {
        display: flex; flex-direction: column; align-items: center; gap: 2px;
        padding: 8px; background: #0f172a; border-radius: 10px; min-width: 60px;
      }
      .helper span { font-size: 1.4rem; }
      .helper small { font-size: 0.6rem; color: #64748b; }
      .helper-unlocked { border: 1px solid #fbbf24; box-shadow: 0 0 8px rgba(251,191,36,0.2); }
      .helper-unlocked small { color: #fbbf24; }

      @media (max-width: 600px) {
        .parent-stats { grid-template-columns: repeat(2, 1fr); }
        .locations-grid { grid-template-columns: repeat(2, 1fr); }
        .kids-header { flex-wrap: wrap; }
        .parent-toggle { margin-left: 0; width: 100%; margin-top: 8px; }
      }
    </style>
  `;

  // Parent mode toggle
  const parentPanel = container.querySelector('#parentPanel');
  container.querySelector('#parentToggle').addEventListener('click', () => {
    const visible = parentPanel.style.display !== 'none';
    parentPanel.style.display = visible ? 'none' : 'block';
  });

  // Avatar selection
  container.querySelectorAll('.avatar-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.avatar;
      const d = getKidsData();
      d.selectedAvatar = id;
      saveKidsData(d);
      render(container);
    });
  });

  // Quest completion
  container.querySelectorAll('.quest-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const questId = btn.dataset.quest;
      const reward = parseInt(btn.dataset.reward);
      const d = getKidsData();
      if (!d.completedQuests.includes(questId)) {
        d.completedQuests.push(questId);
        d.crystals += reward;
        d.totalCompleted += 1;
        d.timeToday += 5;
        LOCATIONS.forEach(loc => {
          if (d.crystals >= loc.unlockAt && !d.unlockedLocations.includes(loc.id)) {
            d.unlockedLocations.push(loc.id);
          }
        });
        saveKidsData(d);
        render(container);
      }
    });
  });

  // Location click
  container.querySelectorAll('.location-card.unlocked').forEach(card => {
    card.addEventListener('click', () => {
      const loc = LOCATIONS.find(l => l.id === card.dataset.location);
      if (loc) alert(loc.icon + ' ' + loc.name + '\n\n' + loc.desc);
    });
  });
}
