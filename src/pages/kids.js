import { get, set } from '../data/store.js';
import { isAuthenticated } from '../data/auth.js';

// ============================================================
// DATA
// ============================================================

const AGE_GROUPS = [
  { id: 'young', label: '5\u20138 \u043b\u0435\u0442', icon: '\u{1F423}', desc: '\u041c\u044f\u0433\u043a\u0438\u0439 \u0438\u0433\u0440\u043e\u0432\u043e\u0439 \u0444\u043e\u0440\u043c\u0430\u0442' },
  { id: 'middle', label: '9\u201312 \u043b\u0435\u0442', icon: '\u{1F31F}', desc: '\u041f\u0440\u0438\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f \u0438 \u043a\u0432\u0435\u0441\u0442\u044b' },
  { id: 'teen', label: '13\u201316 \u043b\u0435\u0442', icon: '\u{1F680}', desc: '\u0413\u043b\u0443\u0431\u043e\u043a\u0438\u0435 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0438' },
];

const WORLDS = [
  { id: 'forest', name: '\u041c\u0438\u0440 \u043b\u0435\u0441\u0430', icon: '\u{1F332}', color: '#10b981', gradient: 'linear-gradient(135deg, #064e3b, #10b981)', bgLight: '#ecfdf5' },
  { id: 'space', name: '\u041a\u043e\u0441\u043c\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u043c\u0438\u0440', icon: '\u{1F30C}', color: '#7c3aed', gradient: 'linear-gradient(135deg, #1e1b4b, #7c3aed)', bgLight: '#ede9fe' },
  { id: 'ocean', name: '\u041f\u043e\u0434\u0432\u043e\u0434\u043d\u044b\u0439 \u043c\u0438\u0440', icon: '\u{1F30A}', color: '#06b6d4', gradient: 'linear-gradient(135deg, #164e63, #06b6d4)', bgLight: '#ecfeff' },
  { id: 'light_city', name: '\u0413\u043e\u0440\u043e\u0434 \u0441\u0432\u0435\u0442\u0430', icon: '\u{1F3F0}', color: '#f59e0b', gradient: 'linear-gradient(135deg, #78350f, #f59e0b)', bgLight: '#fffbeb' },
  { id: 'elements', name: '\u041c\u0438\u0440 \u0441\u0442\u0438\u0445\u0438\u0439', icon: '\u{1F525}', color: '#ec4899', gradient: 'linear-gradient(135deg, #831843, #ec4899)', bgLight: '#fdf2f8' },
];

const KID_AVATARS = [
  { id: 'a1', icon: '\u{1F9B8}', name: '\u0413\u0435\u0440\u043e\u0439' },
  { id: 'a2', icon: '\u{1F9D9}', name: '\u0412\u043e\u043b\u0448\u0435\u0431\u043d\u0438\u043a' },
  { id: 'a3', icon: '\u{1F9DA}', name: '\u0424\u0435\u044f' },
  { id: 'a4', icon: '\u{1F409}', name: '\u0414\u0440\u0430\u043a\u043e\u043d\u0447\u0438\u043a' },
  { id: 'a5', icon: '\u{1F984}', name: '\u0415\u0434\u0438\u043d\u043e\u0440\u043e\u0433' },
  { id: 'a6', icon: '\u{1F431}\u200D\u{1F409}', name: '\u041a\u043e\u0442\u043e\u0434\u0440\u0430\u043a\u043e\u043d' },
];

const LEVELS = [
  { level: 1, title: '\u041d\u043e\u0432\u0438\u0447\u043e\u043a', xpNeeded: 0, aura: 'rgba(136,136,170,0.3)', brightness: 0.6 },
  { level: 2, title: '\u0423\u0447\u0435\u043d\u0438\u043a', xpNeeded: 20, aura: 'rgba(16,185,129,0.3)', brightness: 0.7 },
  { level: 3, title: '\u0421\u043b\u0435\u0434\u043e\u043f\u044b\u0442', xpNeeded: 50, aura: 'rgba(6,182,212,0.4)', brightness: 0.8 },
  { level: 4, title: '\u0425\u0440\u0430\u043d\u0438\u0442\u0435\u043b\u044c', xpNeeded: 100, aura: 'rgba(124,58,237,0.4)', brightness: 0.9 },
  { level: 5, title: '\u041c\u0430\u0441\u0442\u0435\u0440 \u0441\u0432\u0435\u0442\u0430', xpNeeded: 200, aura: 'rgba(245,158,11,0.5)', brightness: 1.0 },
];

const ABILITIES = [
  { id: 'ab1', name: '\u0421\u0432\u0435\u0442\u043e\u0432\u043e\u0439 \u0449\u0438\u0442', icon: '\u{1F6E1}\uFE0F', desc: '\u0417\u0430\u0449\u0438\u0442\u0430 \u043e\u0442 \u043d\u0435\u0433\u0430\u0442\u0438\u0432\u043d\u044b\u0445 \u044d\u043c\u043e\u0446\u0438\u0439', unlockLevel: 1 },
  { id: 'ab2', name: '\u0421\u043f\u043e\u043a\u043e\u0439\u043d\u043e\u0435 \u0434\u044b\u0445\u0430\u043d\u0438\u0435', icon: '\u{1F32C}\uFE0F', desc: '\u0423\u043c\u0435\u043d\u0438\u0435 \u0443\u0441\u043f\u043e\u043a\u0430\u0438\u0432\u0430\u0442\u044c \u0441\u0435\u0431\u044f', unlockLevel: 1 },
  { id: 'ab3', name: '\u042d\u043c\u043e\u0446\u0438\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0439 \u0440\u0430\u0434\u0430\u0440', icon: '\u{1F4E1}', desc: '\u041f\u043e\u043d\u0438\u043c\u0430\u043d\u0438\u0435 \u0441\u0432\u043e\u0438\u0445 \u0447\u0443\u0432\u0441\u0442\u0432', unlockLevel: 2 },
  { id: 'ab4', name: '\u0412\u043d\u0443\u0442\u0440\u0435\u043d\u043d\u0438\u0439 \u043e\u0433\u043e\u043d\u044c', icon: '\u{1F525}', desc: '\u0421\u0438\u043b\u0430 \u0438 \u0443\u0432\u0435\u0440\u0435\u043d\u043d\u043e\u0441\u0442\u044c', unlockLevel: 3 },
  { id: 'ab5', name: '\u0422\u0435\u043b\u0435\u043f\u0430\u0442\u0438\u044f \u0434\u043e\u0431\u0440\u0430', icon: '\u{1F49C}', desc: '\u0421\u043e\u0447\u0443\u0432\u0441\u0442\u0432\u0438\u0435 \u0438 \u044d\u043c\u043f\u0430\u0442\u0438\u044f', unlockLevel: 3 },
  { id: 'ab6', name: '\u041a\u043e\u0441\u043c\u0438\u0447\u0435\u0441\u043a\u043e\u0435 \u0437\u0440\u0435\u043d\u0438\u0435', icon: '\u{1F52E}', desc: '\u0413\u043b\u0443\u0431\u043e\u043a\u043e\u0435 \u043f\u043e\u043d\u0438\u043c\u0430\u043d\u0438\u0435 \u043c\u0438\u0440\u0430', unlockLevel: 4 },
  { id: 'ab7', name: '\u0413\u0430\u0440\u043c\u043e\u043d\u0438\u044f \u0441\u0442\u0438\u0445\u0438\u0439', icon: '\u2728', desc: '\u0411\u0430\u043b\u0430\u043d\u0441 \u0432\u0441\u0435\u0445 \u044d\u043d\u0435\u0440\u0433\u0438\u0439', unlockLevel: 5 },
];

const MUSIC_CATEGORIES = [
  { id: 'calm', name: '\u0423\u0441\u043f\u043e\u043a\u0430\u0438\u0432\u0430\u044e\u0449\u0430\u044f', icon: '\u{1F33F}', color: '#10b981' },
  { id: 'activate', name: '\u0410\u043a\u0442\u0438\u0432\u0438\u0440\u0443\u044e\u0449\u0430\u044f', icon: '\u26A1', color: '#f59e0b' },
  { id: 'sleep', name: '\u0414\u043b\u044f \u0441\u043d\u0430', icon: '\u{1F319}', color: '#6366f1' },
  { id: 'focus', name: '\u041a\u043e\u043d\u0446\u0435\u043d\u0442\u0440\u0430\u0446\u0438\u044f', icon: '\u{1F3AF}', color: '#06b6d4' },
  { id: 'confidence', name: '\u0423\u0432\u0435\u0440\u0435\u043d\u043d\u043e\u0441\u0442\u044c', icon: '\u{1F4AA}', color: '#ec4899' },
];

const QUESTS_BY_AGE = {
  young: [
    { id: 'yq1', title: '\u041e\u0431\u043d\u0438\u043c\u0438 \u043e\u0431\u043b\u0430\u0447\u043a\u043e', desc: '\u0421\u0434\u0435\u043b\u0430\u0439 3 \u0433\u043b\u0443\u0431\u043e\u043a\u0438\u0445 \u0432\u0434\u043e\u0445\u0430, \u043f\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u044c \u043c\u044f\u0433\u043a\u043e\u0435 \u043e\u0431\u043b\u0430\u0447\u043a\u043e', reward: 3, icon: '\u2601\uFE0F', type: 'breathing' },
    { id: 'yq2', title: '\u0414\u043e\u0431\u0440\u044b\u0439 \u0437\u0432\u0435\u0440\u0451\u043a', desc: '\u041d\u0430\u0437\u043e\u0432\u0438 3 \u0436\u0438\u0432\u043e\u0442\u043d\u044b\u0445, \u043a\u043e\u0442\u043e\u0440\u044b\u0445 \u043b\u044e\u0431\u0438\u0448\u044c', reward: 2, icon: '\u{1F43B}', type: 'emotion' },
    { id: 'yq3', title: '\u0420\u0430\u0434\u0443\u0436\u043d\u044b\u0439 \u0442\u0430\u043d\u0435\u0446', desc: '\u041f\u043e\u0442\u0430\u043d\u0446\u0443\u0439 1 \u043c\u0438\u043d\u0443\u0442\u043a\u0443 \u043a\u0430\u043a \u043b\u044e\u0431\u0438\u043c\u043e\u0435 \u0436\u0438\u0432\u043e\u0442\u043d\u043e\u0435', reward: 3, icon: '\u{1F308}', type: 'body' },
    { id: 'yq4', title: '\u0421\u043a\u0430\u0437\u043a\u0430 \u043d\u0430 \u043d\u043e\u0447\u044c', desc: '\u041f\u043e\u0441\u043b\u0443\u0448\u0430\u0439 \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u044e \u043f\u0435\u0440\u0435\u0434 \u0441\u043d\u043e\u043c', reward: 5, icon: '\u{1F4AB}', type: 'meditation' },
  ],
  middle: [
    { id: 'mq1', title: '\u041e\u0447\u0438\u0441\u0442\u0438 \u0441\u0432\u0435\u0442\u043e\u0432\u043e\u0439 \u0449\u0438\u0442', desc: '\u0421\u0434\u0435\u043b\u0430\u0439 5 \u0433\u043b\u0443\u0431\u043e\u043a\u0438\u0445 \u0432\u0434\u043e\u0445\u043e\u0432, \u043f\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043b\u044f\u044f \u0437\u043e\u043b\u043e\u0442\u043e\u0439 \u0449\u0438\u0442', reward: 4, icon: '\u{1F6E1}\uFE0F', type: 'breathing' },
    { id: 'mq2', title: '\u041d\u0430\u0439\u0434\u0438 \u043a\u0440\u0438\u0441\u0442\u0430\u043b\u043b \u0441\u043f\u043e\u043a\u043e\u0439\u0441\u0442\u0432\u0438\u044f', desc: '\u041f\u043e\u0441\u0438\u0434\u0438 \u0442\u0438\u0445\u043e 5 \u043c\u0438\u043d\u0443\u0442 \u0441 \u0437\u0430\u043a\u0440\u044b\u0442\u044b\u043c\u0438 \u0433\u043b\u0430\u0437\u0430\u043c\u0438', reward: 5, icon: '\u{1F48E}', type: 'meditation' },
    { id: 'mq3', title: '\u041f\u043e\u0431\u0435\u0434\u0438 \u0442\u0451\u043c\u043d\u043e\u0435 \u043e\u0431\u043b\u0430\u0447\u043a\u043e', desc: '\u041d\u0430\u0437\u043e\u0432\u0438 \u044d\u043c\u043e\u0446\u0438\u044e \u0438 \u043e\u0442\u043f\u0443\u0441\u0442\u0438 \u0435\u0451 \u043c\u044b\u0441\u043b\u0435\u043d\u043d\u043e', reward: 4, icon: '\u{1F32B}\uFE0F', type: 'emotion' },
    { id: 'mq4', title: '\u0421\u0435\u043a\u0440\u0435\u0442\u043d\u0430\u044f \u0441\u0443\u043f\u0435\u0440\u0441\u0438\u043b\u0430', desc: '\u041f\u043e\u0447\u0443\u0432\u0441\u0442\u0432\u0443\u0439 \u043a\u0430\u0436\u0434\u0443\u044e \u0447\u0430\u0441\u0442\u044c \u0442\u0435\u043b\u0430', reward: 6, icon: '\u2728', type: 'body_scan' },
    { id: 'mq5', title: '\u0421\u043e\u0431\u0435\u0440\u0438 \u0440\u0430\u0434\u0443\u0436\u043d\u044b\u0435 \u043a\u0430\u043c\u043d\u0438', desc: '\u0412\u044b\u043f\u043e\u043b\u043d\u0438 3 \u043b\u044e\u0431\u044b\u0445 \u0437\u0430\u0434\u0430\u043d\u0438\u044f \u0441\u0435\u0433\u043e\u0434\u043d\u044f', reward: 10, icon: '\u{1F308}', type: 'combo' },
  ],
  teen: [
    { id: 'tq1', title: '\u041c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u044f \u043e\u0441\u043e\u0437\u043d\u0430\u043d\u043d\u043e\u0441\u0442\u0438', desc: '10 \u043c\u0438\u043d\u0443\u0442 \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438 \u0441 \u0444\u043e\u043a\u0443\u0441\u043e\u043c \u043d\u0430 \u0434\u044b\u0445\u0430\u043d\u0438\u0438', reward: 6, icon: '\u{1F9D8}', type: 'meditation' },
    { id: 'tq2', title: '\u042d\u043d\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u0441\u043a\u0430\u043d', desc: '\u041f\u0440\u043e\u0441\u043a\u0430\u043d\u0438\u0440\u0443\u0439 \u0442\u0435\u043b\u043e \u043e\u0442 \u043c\u0430\u043a\u0443\u0448\u043a\u0438 \u0434\u043e \u043f\u044f\u0442\u043e\u043a', reward: 7, icon: '\u{1F4A0}', type: 'body_scan' },
    { id: 'tq3', title: '\u0414\u043d\u0435\u0432\u043d\u0438\u043a \u044d\u043c\u043e\u0446\u0438\u0439', desc: '\u0417\u0430\u043f\u0438\u0448\u0438 3 \u044d\u043c\u043e\u0446\u0438\u0438 \u0434\u043d\u044f \u0438 \u0438\u0445 \u043f\u0440\u0438\u0447\u0438\u043d\u044b', reward: 5, icon: '\u{1F4D3}', type: 'emotion' },
    { id: 'tq4', title: '\u042d\u043d\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043a\u0430\u044f \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0430', desc: '15 \u043c\u0438\u043d\u0443\u0442 \u0439\u043e\u0433\u0438 \u0438\u043b\u0438 \u0446\u0438\u0433\u0443\u043d', reward: 8, icon: '\u{1F525}', type: 'body' },
    { id: 'tq5', title: '\u041a\u043e\u043c\u0431\u043e \u043c\u0430\u0441\u0442\u0435\u0440\u0430', desc: '\u0412\u044b\u043f\u043e\u043b\u043d\u0438 4 \u0437\u0430\u0434\u0430\u043d\u0438\u044f \u0437\u0430 \u0434\u0435\u043d\u044c', reward: 15, icon: '\u{1F451}', type: 'combo' },
  ],
};

// ============================================================
// HELPERS
// ============================================================

function getData() {
  const d = get('kids') || {};
  return {
    crystals: d.crystals || 0,
    xp: d.xp || 0,
    completedQuests: d.completedQuests || [],
    selectedAvatar: d.selectedAvatar || 'a1',
    selectedWorld: d.selectedWorld || null,
    ageGroup: d.ageGroup || null,
    totalCompleted: d.totalCompleted || 0,
    timeToday: d.timeToday || 0,
    streak: d.streak || 0,
    lastActiveDate: d.lastActiveDate || null,
    musicPlaying: d.musicPlaying || null,
    parentPin: d.parentPin || '0000',
    timeLimitMin: d.timeLimitMin || 60,
    history: d.history || [],
  };
}

function save(data) { set('kids', data); }

function getLevel(xp) {
  let current = LEVELS[0];
  for (const l of LEVELS) {
    if (xp >= l.xpNeeded) current = l;
  }
  return current;
}

function getNextLevel(xp) {
  for (const l of LEVELS) {
    if (xp < l.xpNeeded) return l;
  }
  return null;
}

function xpPercent(xp) {
  const cur = getLevel(xp);
  const next = getNextLevel(xp);
  if (!next) return 100;
  const range = next.xpNeeded - cur.xpNeeded;
  const progress = xp - cur.xpNeeded;
  return Math.round((progress / range) * 100);
}

// ============================================================
// RENDER
// ============================================================

export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }

  const data = getData();

  // If no age group selected yet, show onboarding
  if (!data.ageGroup) {
    renderOnboarding(container, data);
    return;
  }

  // If no world selected yet
  if (!data.selectedWorld) {
    renderWorldPicker(container, data);
    return;
  }

  renderMain(container, data);
}

// ============================================================
// ONBOARDING: Age Selection
// ============================================================

function renderOnboarding(container, data) {
  container.innerHTML = `
    <div class="kids-onboard">
      <div class="kids-onboard__inner">
        <h2>\u{1F31F} \u0414\u043e\u0431\u0440\u043e \u043f\u043e\u0436\u0430\u043b\u043e\u0432\u0430\u0442\u044c!</h2>
        <p>\u0421\u043a\u043e\u043b\u044c\u043a\u043e \u0442\u0435\u0431\u0435 \u043b\u0435\u0442?</p>
        <div class="age-cards">
          ${AGE_GROUPS.map(g => `
            <button class="age-card" data-age="${g.id}">
              <span class="age-icon">${g.icon}</span>
              <strong>${g.label}</strong>
              <small>${g.desc}</small>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
    <style>
      .kids-onboard { display:flex; align-items:center; justify-content:center; min-height:80vh; padding:20px; }
      .kids-onboard__inner { text-align:center; max-width:600px; }
      .kids-onboard h2 { font-size:2rem; color:#e2e8f0; margin-bottom:8px; }
      .kids-onboard p { color:#94a3b8; margin-bottom:32px; font-size:1.1rem; }
      .age-cards { display:flex; gap:16px; justify-content:center; flex-wrap:wrap; }
      .age-card {
        display:flex; flex-direction:column; align-items:center; gap:8px;
        padding:28px 32px; background:#1e293b; border:2px solid #334155; border-radius:20px;
        cursor:pointer; transition:all 0.3s; color:#cbd5e1; min-width:150px;
      }
      .age-card:hover { border-color:#7c3aed; transform:translateY(-6px); box-shadow:0 12px 30px rgba(124,58,237,0.3); }
      .age-icon { font-size:3rem; }
      .age-card strong { font-size:1.1rem; color:#e2e8f0; }
      .age-card small { font-size:0.8rem; color:#64748b; }
    </style>
  `;

  container.querySelectorAll('.age-card').forEach(btn => {
    btn.addEventListener('click', () => {
      data.ageGroup = btn.dataset.age;
      save(data);
      render(container);
    });
  });
}

// ============================================================
// WORLD PICKER
// ============================================================

function renderWorldPicker(container, data) {
  container.innerHTML = `
    <div class="kids-onboard">
      <div class="kids-onboard__inner">
        <h2>\u{1F5FA}\uFE0F \u0412\u044b\u0431\u0435\u0440\u0438 \u0441\u0432\u043e\u0439 \u043c\u0438\u0440</h2>
        <p>\u042d\u0442\u043e \u043f\u0440\u043e\u0441\u0442\u0440\u0430\u043d\u0441\u0442\u0432\u043e \u0441\u043e\u0437\u0434\u0430\u043d\u043e \u043b\u0438\u0447\u043d\u043e \u0434\u043b\u044f \u0442\u0435\u0431\u044f</p>
        <div class="world-cards">
          ${WORLDS.map(w => `
            <button class="world-card" data-world="${w.id}" style="--wc:${w.color}; --wg:${w.gradient}">
              <span class="world-card__icon">${w.icon}</span>
              <strong>${w.name}</strong>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
    <style>
      .world-cards { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
      .world-card {
        display:flex; flex-direction:column; align-items:center; gap:10px;
        padding:24px 20px; background:var(--wg); border:2px solid color-mix(in srgb, var(--wc) 50%, transparent);
        border-radius:20px; cursor:pointer; transition:all 0.3s; color:#fff; min-width:130px;
      }
      .world-card:hover { transform:translateY(-6px) scale(1.05); box-shadow:0 12px 35px color-mix(in srgb, var(--wc) 40%, transparent); }
      .world-card__icon { font-size:3rem; }
      .world-card strong { font-size:0.95rem; }
    </style>
  `;

  container.querySelectorAll('.world-card').forEach(btn => {
    btn.addEventListener('click', () => {
      data.selectedWorld = btn.dataset.world;
      save(data);
      render(container);
    });
  });
}

// ============================================================
// MAIN PAGE
// ============================================================

function renderMain(container, data) {
  const avatar = KID_AVATARS.find(a => a.id === data.selectedAvatar) || KID_AVATARS[0];
  const world = WORLDS.find(w => w.id === data.selectedWorld) || WORLDS[0];
  const level = getLevel(data.xp);
  const nextLevel = getNextLevel(data.xp);
  const pct = xpPercent(data.xp);
  const quests = QUESTS_BY_AGE[data.ageGroup] || QUESTS_BY_AGE.middle;
  const unlockedAbilities = ABILITIES.filter(a => a.unlockLevel <= level.level);
  const lockedAbilities = ABILITIES.filter(a => a.unlockLevel > level.level);

  container.innerHTML = `
    <div class="kids-page" style="--world-color:${world.color}; --world-gradient:${world.gradient}; --brightness:${level.brightness}; --aura:${level.aura}">

      <!-- HEADER -->
      <header class="kp-header">
        <div class="kp-avatar" title="${avatar.name}">
          <div class="kp-avatar__glow"></div>
          <span class="kp-avatar__icon">${avatar.icon}</span>
          <span class="kp-avatar__level">${level.level}</span>
        </div>
        <div class="kp-header__info">
          <h2>${level.title} <small>\u2022 ${AGE_GROUPS.find(a => a.id === data.ageGroup).label}</small></h2>
          <div class="kp-xp-bar">
            <div class="kp-xp-fill" style="width:${pct}%"></div>
          </div>
          <div class="kp-xp-label">${nextLevel ? `${data.xp}/${nextLevel.xpNeeded} XP` : '\u041c\u0430\u043a\u0441\u0438\u043c\u0430\u043b\u044c\u043d\u044b\u0439 \u0443\u0440\u043e\u0432\u0435\u043d\u044c!'}</div>
        </div>
        <div class="kp-crystals">\u{1F48E} ${data.crystals}</div>
        <button class="kp-parent-btn" id="parentBtn">\u{1F512} \u0420\u043e\u0434\u0438\u0442\u0435\u043b\u044c</button>
      </header>

      <!-- WORLD BANNER -->
      <section class="kp-world-banner">
        <div class="kp-world-bg"></div>
        <div class="kp-world-content">
          <span class="kp-world-icon">${world.icon}</span>
          <div>
            <h3>${world.name}</h3>
            <p>\u0423\u0440\u043e\u0432\u0435\u043d\u044c \u0441\u0432\u0435\u0442\u0430: ${Math.round(level.brightness * 100)}%</p>
          </div>
          <button class="kp-world-change" id="changeWorld">\u0421\u043c\u0435\u043d\u0438\u0442\u044c \u043c\u0438\u0440</button>
        </div>
      </section>

      <!-- AVATAR PICKER -->
      <section class="kp-section">
        <h3>\u{1F3A8} \u0422\u0432\u043e\u0439 \u0433\u0435\u0440\u043e\u0439</h3>
        <div class="kp-avatars">
          ${KID_AVATARS.map(a => `
            <button class="kp-av-btn ${a.id === data.selectedAvatar ? 'active' : ''}" data-av="${a.id}">
              <span>${a.icon}</span>
              <small>${a.name}</small>
            </button>
          `).join('')}
        </div>
      </section>

      <!-- MUSIC PLAYER -->
      <section class="kp-section">
        <h3>\u{1F3B5} \u041c\u0443\u0437\u044b\u043a\u0430</h3>
        <div class="kp-music-grid">
          ${MUSIC_CATEGORIES.map(m => `
            <button class="kp-music-btn ${data.musicPlaying === m.id ? 'playing' : ''}" data-music="${m.id}" style="--mc:${m.color}">
              <span class="kp-music-icon">${m.icon}</span>
              <span class="kp-music-name">${m.name}</span>
              ${data.musicPlaying === m.id ? '<span class="kp-music-eq">\u{1F50A}</span>' : ''}
            </button>
          `).join('')}
        </div>
      </section>

      <!-- QUESTS -->
      <section class="kp-section">
        <h3>\u{1F4DC} \u041a\u0432\u0435\u0441\u0442\u044b</h3>
        <div class="kp-quests">
          ${quests.map(q => {
            const done = data.completedQuests.includes(q.id);
            return `
              <div class="kp-quest ${done ? 'done' : ''}">
                <span class="kp-quest__icon">${q.icon}</span>
                <div class="kp-quest__body">
                  <strong>${q.title}</strong>
                  <p>${q.desc}</p>
                  <span class="kp-quest__reward">\u{1F48E}+${q.reward} \u2022 \u2B50+${q.reward}</span>
                </div>
                ${!done
                  ? `<button class="kp-quest__btn" data-qid="${q.id}" data-reward="${q.reward}">\u0412\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u044c</button>`
                  : '<span class="kp-quest__done">\u2705</span>'}
              </div>`;
          }).join('')}
        </div>
      </section>

      <!-- ABILITIES -->
      <section class="kp-section">
        <h3>\u{1F52E} \u0421\u043f\u043e\u0441\u043e\u0431\u043d\u043e\u0441\u0442\u0438</h3>
        <div class="kp-abilities">
          ${unlockedAbilities.map(a => `
            <div class="kp-ability unlocked">
              <span class="kp-ab-icon">${a.icon}</span>
              <strong>${a.name}</strong>
              <small>${a.desc}</small>
            </div>
          `).join('')}
          ${lockedAbilities.map(a => `
            <div class="kp-ability locked">
              <span class="kp-ab-icon">\u{1F512}</span>
              <strong>${a.name}</strong>
              <small>\u0423\u0440\u043e\u0432\u0435\u043d\u044c ${a.unlockLevel}</small>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- ENERGY PASSPORT -->
      <section class="kp-section">
        <h3>\u{1F4CB} \u042d\u043d\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u043f\u0430\u0441\u043f\u043e\u0440\u0442</h3>
        <div class="kp-passport">
          <div class="kp-passport__avatar">
            <div class="kp-passport__glow" style="box-shadow:0 0 30px ${level.aura}"></div>
            <span>${avatar.icon}</span>
          </div>
          <div class="kp-passport__info">
            <div class="kp-passport__row"><span>\u0423\u0440\u043e\u0432\u0435\u043d\u044c</span><strong>${level.level} \u2014 ${level.title}</strong></div>
            <div class="kp-passport__row"><span>\u041c\u0438\u0440</span><strong>${world.icon} ${world.name}</strong></div>
            <div class="kp-passport__row"><span>\u041a\u0440\u0438\u0441\u0442\u0430\u043b\u043b\u044b</span><strong>\u{1F48E} ${data.crystals}</strong></div>
            <div class="kp-passport__row"><span>\u041e\u043f\u044b\u0442</span><strong>\u2B50 ${data.xp} XP</strong></div>
            <div class="kp-passport__row"><span>\u041a\u0432\u0435\u0441\u0442\u043e\u0432 \u043f\u0440\u043e\u0439\u0434\u0435\u043d\u043e</span><strong>${data.totalCompleted}</strong></div>
            <div class="kp-passport__row"><span>\u0421\u043f\u043e\u0441\u043e\u0431\u043d\u043e\u0441\u0442\u0435\u0439</span><strong>${unlockedAbilities.length}/${ABILITIES.length}</strong></div>
            <div class="kp-passport__row"><span>\u0421\u0438\u043b\u044c\u043d\u044b\u0435 \u0441\u0442\u043e\u0440\u043e\u043d\u044b</span><strong>${unlockedAbilities.slice(0,3).map(a=>a.icon).join(' ') || '\u2014'}</strong></div>
          </div>
        </div>
      </section>

      <!-- PARENT PANEL (hidden) -->
      <div class="kp-parent-panel" id="parentPanel" style="display:none">
        <div class="kp-parent-overlay" id="parentOverlay"></div>
        <div class="kp-parent-modal">
          <div class="kp-parent-header">
            <h3>\u{1F4CA} \u0420\u043e\u0434\u0438\u0442\u0435\u043b\u044c\u0441\u043a\u0438\u0439 \u043a\u043e\u043d\u0442\u0440\u043e\u043b\u044c</h3>
            <button class="kp-parent-close" id="parentClose">\u2715</button>
          </div>
          <div class="kp-parent-body">
            <div class="kp-parent-stats">
              <div class="kp-ps"><strong>${data.totalCompleted}</strong><span>\u0417\u0430\u0434\u0430\u043d\u0438\u0439</span></div>
              <div class="kp-ps"><strong>${data.xp} XP</strong><span>\u041e\u043f\u044b\u0442</span></div>
              <div class="kp-ps"><strong>${data.crystals}</strong><span>\u041a\u0440\u0438\u0441\u0442\u0430\u043b\u043b\u044b</span></div>
              <div class="kp-ps"><strong>${data.timeToday} \u043c\u0438\u043d</strong><span>\u0421\u0435\u0433\u043e\u0434\u043d\u044f</span></div>
              <div class="kp-ps"><strong>\u0423\u0440. ${level.level}</strong><span>${level.title}</span></div>
              <div class="kp-ps"><strong>${unlockedAbilities.length}</strong><span>\u0421\u043f\u043e\u0441\u043e\u0431\u043d\u043e\u0441\u0442\u0438</span></div>
            </div>

            <h4>\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438</h4>
            <ul class="kp-parent-history">
              ${data.history.slice(-8).reverse().map(h => `<li>\u2705 ${h}</li>`).join('') || '<li>\u041f\u043e\u043a\u0430 \u043d\u0435\u0442</li>'}
            </ul>

            <h4>\u{1F4A1} \u0420\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0430\u0446\u0438\u0438</h4>
            <ul class="kp-parent-tips">
              <li>\u041f\u043e\u043f\u0440\u043e\u0431\u0443\u0439\u0442\u0435 \u0432\u043c\u0435\u0441\u0442\u0435 \u0434\u044b\u0445\u0430\u0442\u0435\u043b\u044c\u043d\u0443\u044e \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443 \u043f\u0435\u0440\u0435\u0434 \u0441\u043d\u043e\u043c</li>
              <li>\u041e\u0431\u0441\u0443\u0434\u0438\u0442\u0435 \u044d\u043c\u043e\u0446\u0438\u0438 \u0434\u043d\u044f \u0432 \u0438\u0433\u0440\u043e\u0432\u043e\u0439 \u0444\u043e\u0440\u043c\u0435</li>
              <li>\u041f\u043e\u0445\u0432\u0430\u043b\u0438\u0442\u0435 \u0437\u0430 \u043a\u0430\u0436\u0434\u044b\u0439 \u043a\u0432\u0435\u0441\u0442</li>
              <li>\u041f\u0440\u0435\u0434\u043b\u043e\u0436\u0438\u0442\u0435 \u0441\u043c\u0435\u043d\u0438\u0442\u044c \u043c\u0438\u0440 \u0434\u043b\u044f \u0440\u0430\u0437\u043d\u043e\u043e\u0431\u0440\u0430\u0437\u0438\u044f</li>
            </ul>

            <h4>\u2699\uFE0F \u041d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438</h4>
            <div class="kp-parent-settings">
              <label>\u041b\u0438\u043c\u0438\u0442 \u0432\u0440\u0435\u043c\u0435\u043d\u0438 (\u043c\u0438\u043d)
                <input type="number" id="timeLimitInput" value="${data.timeLimitMin}" min="10" max="180" step="10">
              </label>
              <label>\u0412\u043e\u0437\u0440\u0430\u0441\u0442\u043d\u0430\u044f \u0433\u0440\u0443\u043f\u043f\u0430
                <select id="ageGroupSelect">
                  ${AGE_GROUPS.map(g => `<option value="${g.id}" ${g.id === data.ageGroup ? 'selected' : ''}>${g.label}</option>`).join('')}
                </select>
              </label>
              <button class="kp-reset-btn" id="resetProgress">\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      /* ===== KIDS PAGE ===== */
      .kids-page {
        max-width:880px; margin:0 auto; padding:20px;
        filter:brightness(var(--brightness));
        transition: filter 0.5s;
      }

      /* Header */
      .kp-header {
        display:flex; align-items:center; gap:16px; padding:20px;
        background:var(--world-gradient); border-radius:20px;
        border:2px solid color-mix(in srgb, var(--world-color) 50%, transparent);
        margin-bottom:24px; position:relative; overflow:hidden;
      }
      .kp-header::after {
        content:''; position:absolute; top:-50%; right:-10%; width:200px; height:200px;
        background:radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%);
        pointer-events:none;
      }
      .kp-avatar { position:relative; }
      .kp-avatar__glow {
        position:absolute; inset:-8px; border-radius:50%;
        background:var(--aura); filter:blur(12px); animation:glow-pulse 3s ease-in-out infinite;
      }
      .kp-avatar__icon { font-size:3.5rem; position:relative; z-index:1; }
      .kp-avatar__level {
        position:absolute; bottom:-4px; right:-4px; width:24px; height:24px;
        background:var(--world-color); border-radius:50%; display:flex;
        align-items:center; justify-content:center; font-size:0.7rem;
        font-weight:800; color:#fff; z-index:2; border:2px solid #0f172a;
      }
      .kp-header__info { flex:1; min-width:0; }
      .kp-header__info h2 { margin:0 0 8px; color:#fff; font-size:1.2rem; }
      .kp-header__info small { color:rgba(255,255,255,0.6); font-weight:400; font-size:0.8rem; }
      .kp-xp-bar {
        height:8px; background:rgba(0,0,0,0.3); border-radius:10px; overflow:hidden;
      }
      .kp-xp-fill {
        height:100%; border-radius:10px; transition:width 0.6s;
        background:linear-gradient(90deg, #fbbf24, #f59e0b);
      }
      .kp-xp-label { font-size:0.75rem; color:rgba(255,255,255,0.6); margin-top:4px; }
      .kp-crystals {
        font-size:1.2rem; font-weight:700; color:#fbbf24;
        padding:8px 16px; background:rgba(0,0,0,0.3); border-radius:12px;
        white-space:nowrap;
      }
      .kp-parent-btn {
        padding:8px 14px; border:1px solid rgba(255,255,255,0.2); border-radius:10px;
        background:rgba(0,0,0,0.3); color:rgba(255,255,255,0.7); cursor:pointer;
        font-size:0.8rem; transition:all 0.2s; white-space:nowrap;
      }
      .kp-parent-btn:hover { border-color:rgba(255,255,255,0.5); color:#fff; }

      /* World Banner */
      .kp-world-banner {
        position:relative; border-radius:16px; overflow:hidden;
        margin-bottom:24px; border:2px solid color-mix(in srgb, var(--world-color) 30%, transparent);
      }
      .kp-world-bg {
        position:absolute; inset:0;
        background:var(--world-gradient); opacity:0.3;
      }
      .kp-world-content {
        position:relative; display:flex; align-items:center; gap:16px; padding:20px;
      }
      .kp-world-icon { font-size:2.5rem; }
      .kp-world-content h3 { color:#e2e8f0; margin:0; font-size:1.1rem; }
      .kp-world-content p { color:#94a3b8; margin:4px 0 0; font-size:0.8rem; }
      .kp-world-change {
        margin-left:auto; padding:6px 14px; border:1px solid #475569; border-radius:8px;
        background:#1e293b; color:#94a3b8; cursor:pointer; font-size:0.8rem; transition:all 0.2s;
      }
      .kp-world-change:hover { border-color:var(--world-color); color:#e2e8f0; }

      /* Sections */
      .kp-section { margin-bottom:24px; }
      .kp-section h3 { color:#e2e8f0; margin-bottom:12px; font-size:1.05rem; }

      /* Avatars */
      .kp-avatars { display:flex; gap:10px; flex-wrap:wrap; }
      .kp-av-btn {
        display:flex; flex-direction:column; align-items:center; gap:4px;
        padding:12px 14px; background:#1e293b; border:2px solid #334155; border-radius:16px;
        cursor:pointer; transition:all 0.2s; color:#cbd5e1; font-size:0.75rem;
      }
      .kp-av-btn span { font-size:2.2rem; }
      .kp-av-btn:hover { border-color:var(--world-color); transform:scale(1.05); }
      .kp-av-btn.active { border-color:#fbbf24; box-shadow:0 0 15px rgba(251,191,36,0.3); }

      /* Music */
      .kp-music-grid { display:flex; gap:10px; flex-wrap:wrap; }
      .kp-music-btn {
        display:flex; align-items:center; gap:8px; padding:12px 18px;
        background:color-mix(in srgb, var(--mc) 12%, #1e293b);
        border:2px solid color-mix(in srgb, var(--mc) 30%, transparent);
        border-radius:14px; cursor:pointer; transition:all 0.2s; color:#cbd5e1;
      }
      .kp-music-btn:hover { border-color:var(--mc); transform:translateY(-2px); }
      .kp-music-btn.playing {
        border-color:var(--mc); box-shadow:0 0 20px color-mix(in srgb, var(--mc) 30%, transparent);
        background:color-mix(in srgb, var(--mc) 20%, #1e293b);
      }
      .kp-music-icon { font-size:1.3rem; }
      .kp-music-name { font-size:0.85rem; font-weight:500; }
      .kp-music-eq { font-size:0.9rem; animation:pulse-eq 1s ease-in-out infinite; }

      /* Quests */
      .kp-quests { display:flex; flex-direction:column; gap:10px; }
      .kp-quest {
        display:flex; align-items:center; gap:14px; padding:16px;
        background:#1e293b; border:2px solid #334155; border-radius:16px; transition:all 0.2s;
      }
      .kp-quest:hover { border-color:var(--world-color); }
      .kp-quest.done { opacity:0.5; }
      .kp-quest__icon { font-size:2rem; min-width:40px; text-align:center; }
      .kp-quest__body { flex:1; }
      .kp-quest__body strong { color:#e2e8f0; display:block; margin-bottom:2px; }
      .kp-quest__body p { margin:0 0 4px; font-size:0.8rem; color:#94a3b8; }
      .kp-quest__reward { font-size:0.75rem; color:#a78bfa; }
      .kp-quest__btn {
        padding:10px 18px; border:none; border-radius:12px; cursor:pointer;
        background:linear-gradient(135deg, var(--world-color), color-mix(in srgb, var(--world-color) 70%, #000));
        color:#fff; font-weight:bold; font-size:0.85rem; transition:transform 0.15s; white-space:nowrap;
      }
      .kp-quest__btn:hover { transform:scale(1.05); }
      .kp-quest__done { font-size:1.5rem; }

      /* Abilities */
      .kp-abilities { display:grid; grid-template-columns:repeat(auto-fill, minmax(140px, 1fr)); gap:10px; }
      .kp-ability {
        display:flex; flex-direction:column; align-items:center; gap:6px; padding:16px 10px;
        background:#1e293b; border:2px solid #334155; border-radius:16px; text-align:center;
        transition:all 0.3s;
      }
      .kp-ability.unlocked {
        border-color:color-mix(in srgb, var(--world-color) 50%, transparent);
        box-shadow:0 0 15px color-mix(in srgb, var(--world-color) 20%, transparent);
      }
      .kp-ability.locked { opacity:0.35; filter:grayscale(0.6); }
      .kp-ab-icon { font-size:1.8rem; }
      .kp-ability strong { color:#e2e8f0; font-size:0.8rem; }
      .kp-ability small { color:#64748b; font-size:0.7rem; }

      /* Passport */
      .kp-passport {
        display:flex; gap:24px; padding:24px; background:#1e293b;
        border:2px solid color-mix(in srgb, var(--world-color) 30%, transparent);
        border-radius:20px;
      }
      .kp-passport__avatar {
        position:relative; display:flex; align-items:center; justify-content:center;
        width:100px; height:100px; flex-shrink:0;
      }
      .kp-passport__glow {
        position:absolute; inset:0; border-radius:50%; filter:blur(15px);
      }
      .kp-passport__avatar span { font-size:4rem; position:relative; z-index:1; }
      .kp-passport__info { flex:1; }
      .kp-passport__row {
        display:flex; justify-content:space-between; padding:6px 0;
        border-bottom:1px solid #334155; font-size:0.85rem;
      }
      .kp-passport__row:last-child { border:none; }
      .kp-passport__row span { color:#94a3b8; }
      .kp-passport__row strong { color:#e2e8f0; }

      /* Parent Panel */
      .kp-parent-panel { position:fixed; inset:0; z-index:1000; }
      .kp-parent-overlay { position:absolute; inset:0; background:rgba(0,0,0,0.7); backdrop-filter:blur(4px); }
      .kp-parent-modal {
        position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
        background:#0f172a; border:2px solid #334155; border-radius:20px;
        width:90%; max-width:600px; max-height:85vh; overflow-y:auto;
      }
      .kp-parent-header {
        display:flex; align-items:center; justify-content:space-between;
        padding:20px 24px; border-bottom:1px solid #1e293b;
      }
      .kp-parent-header h3 { color:#e2e8f0; margin:0; }
      .kp-parent-close {
        background:none; border:none; color:#94a3b8; font-size:1.3rem; cursor:pointer;
        padding:4px 8px; border-radius:8px;
      }
      .kp-parent-close:hover { color:#e2e8f0; background:#1e293b; }
      .kp-parent-body { padding:24px; }
      .kp-parent-body h4 { color:#cbd5e1; margin:20px 0 10px; font-size:0.9rem; }
      .kp-parent-stats { display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; }
      .kp-ps {
        background:#1e293b; padding:14px; text-align:center; border-radius:12px;
      }
      .kp-ps strong { display:block; font-size:1.2rem; color:var(--world-color, #7c3aed); }
      .kp-ps span { font-size:0.7rem; color:#64748b; }
      .kp-parent-history, .kp-parent-tips { padding:0; list-style:none; }
      .kp-parent-history li, .kp-parent-tips li { padding:4px 0; color:#94a3b8; font-size:0.85rem; }
      .kp-parent-settings { display:flex; flex-direction:column; gap:12px; }
      .kp-parent-settings label {
        display:flex; justify-content:space-between; align-items:center;
        color:#94a3b8; font-size:0.85rem;
      }
      .kp-parent-settings input, .kp-parent-settings select {
        padding:6px 10px; background:#1e293b; border:1px solid #334155; border-radius:8px;
        color:#e2e8f0; font-size:0.85rem; width:120px;
      }
      .kp-reset-btn {
        padding:8px 16px; background:#7f1d1d; border:1px solid #991b1b; border-radius:8px;
        color:#fca5a5; cursor:pointer; font-size:0.8rem; align-self:flex-start; transition:all 0.2s;
      }
      .kp-reset-btn:hover { background:#991b1b; }

      /* Animations */
      @keyframes glow-pulse {
        0%, 100% { opacity:0.5; transform:scale(1); }
        50% { opacity:1; transform:scale(1.1); }
      }
      @keyframes pulse-eq {
        0%, 100% { opacity:1; }
        50% { opacity:0.4; }
      }

      /* Mobile */
      @media (max-width:640px) {
        .kp-header { flex-wrap:wrap; }
        .kp-crystals { order:3; }
        .kp-parent-btn { order:4; width:100%; text-align:center; }
        .kp-parent-stats { grid-template-columns:repeat(2, 1fr); }
        .kp-passport { flex-direction:column; align-items:center; text-align:center; }
        .kp-passport__row { flex-direction:column; gap:2px; text-align:center; }
        .kp-abilities { grid-template-columns:repeat(2, 1fr); }
      }
    </style>
  `;

  // ---- EVENT HANDLERS ----

  // Avatar selection
  container.querySelectorAll('.kp-av-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      data.selectedAvatar = btn.dataset.av;
      save(data);
      render(container);
    });
  });

  // Change world
  container.querySelector('#changeWorld').addEventListener('click', () => {
    data.selectedWorld = null;
    save(data);
    render(container);
  });

  // Music toggle
  container.querySelectorAll('.kp-music-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.music;
      data.musicPlaying = data.musicPlaying === id ? null : id;
      save(data);
      render(container);
    });
  });

  // Quest completion
  container.querySelectorAll('.kp-quest__btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      const reward = parseInt(btn.dataset.reward);
      if (!data.completedQuests.includes(qid)) {
        data.completedQuests.push(qid);
        data.crystals += reward;
        data.xp += reward;
        data.totalCompleted += 1;
        data.timeToday += 5;
        const quest = (QUESTS_BY_AGE[data.ageGroup] || []).find(q => q.id === qid);
        if (quest) data.history.push(quest.title);
        save(data);
        render(container);
      }
    });
  });

  // Parent panel
  const parentPanel = container.querySelector('#parentPanel');
  container.querySelector('#parentBtn').addEventListener('click', () => {
    parentPanel.style.display = 'block';
  });
  container.querySelector('#parentClose').addEventListener('click', () => {
    parentPanel.style.display = 'none';
  });
  container.querySelector('#parentOverlay').addEventListener('click', () => {
    parentPanel.style.display = 'none';
  });

  // Parent settings
  container.querySelector('#timeLimitInput').addEventListener('change', (e) => {
    data.timeLimitMin = parseInt(e.target.value) || 60;
    save(data);
  });
  container.querySelector('#ageGroupSelect').addEventListener('change', (e) => {
    data.ageGroup = e.target.value;
    data.completedQuests = [];
    save(data);
    parentPanel.style.display = 'none';
    render(container);
  });
  container.querySelector('#resetProgress').addEventListener('click', () => {
    if (confirm('\u0421\u0431\u0440\u043e\u0441\u0438\u0442\u044c \u0432\u0435\u0441\u044c \u043f\u0440\u043e\u0433\u0440\u0435\u0441\u0441 \u0440\u0435\u0431\u0451\u043d\u043a\u0430?')) {
      set('kids', {});
      parentPanel.style.display = 'none';
      render(container);
    }
  });
}
