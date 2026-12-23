import { get, set } from '../data/store.js';
import { getUser, isAuthenticated } from '../data/auth.js';

const LEVELS = [
  { name: 'Новичок', min: 0, max: 99 },
  { name: 'Практикующий', min: 100, max: 299 },
  { name: 'Осознанный', min: 300, max: 599 },
  { name: 'Проводник', min: 600, max: 999 },
  { name: 'Наставник', min: 1000, max: Infinity }
];

function getUserLevel(points) {
  const idx = LEVELS.findIndex(l => points >= l.min && points <= l.max);
  return idx === -1 ? 0 : idx;
}

function getLevelProgress(points) {
  const lvl = LEVELS[getUserLevel(points)];
  if (lvl.max === Infinity) return 100;
  const range = lvl.max - lvl.min;
  return Math.round(((points - lvl.min) / range) * 100);
}

function getDefaults() {
  return {
    points: get('points') || 0,
    energy: get('energy') || 65,
    aura: get('aura') || 50,
    practiceDays: get('practiceDays') || 0,
    tasksCompleted: get('tasksCompleted') || 0,
    meditations: get('meditations') || 0
  };
}

export function render(container) {
  if (!isAuthenticated()) {
    window.location.hash = '#/auth';
    return;
  }

  const user = getUser();
  const stats = getDefaults();
  const levelIdx = getUserLevel(stats.points);
  const levelProgress = getLevelProgress(stats.points);
  const levelName = LEVELS[levelIdx].name;

  const todayPlan = get('todayPlan') || [
    { text: 'Утренняя медитация (15 мин)', done: false },
    { text: 'Дыхательная практика', done: false },
    { text: 'Вечерний дневник состояния', done: false }
  ];

  const achievements = get('achievements') || [
    { icon: '\u2728', title: 'Первый шаг', desc: 'Начали свой путь' },
    { icon: '\uD83C\uDF19', title: 'Ранняя пташка', desc: 'Практика до 7 утра' },
    { icon: '\uD83D\uDD25', title: 'Серия 3 дня', desc: '3 дня подряд практик' }
  ];

  const avatarLetter = (user.name || 'U').charAt(0).toUpperCase();

  container.innerHTML = `
    <div class="home-page">
      <header class="home-header">
        <div class="user-welcome">
          <div class="avatar">${avatarLetter}</div>
          <div class="welcome-text">
            <h2>Добро пожаловать, ${user.name || 'Путник'}</h2>
            <span class="level-badge">${levelName}</span>
          </div>
        </div>
      </header>

      <section class="status-bars">
        <div class="level-section">
          <div class="bar-label">
            <span>Уровень ${levelIdx + 1}: ${levelName}</span>
            <span>${levelProgress}%</span>
          </div>
          <div class="progress-bar level-bar">
            <div class="progress-fill" style="width:${levelProgress}%"></div>
          </div>
        </div>

        <div class="bar-row">
          <div class="bar-item">
            <div class="bar-label">
              <span>Энергия</span>
              <span>${stats.energy}/100</span>
            </div>
            <div class="progress-bar energy-bar">
              <div class="progress-fill" style="width:${stats.energy}%"></div>
            </div>
          </div>
          <div class="bar-item">
            <div class="bar-label">
              <span>Чистота ауры</span>
              <span>${stats.aura}/100</span>
            </div>
            <div class="progress-bar aura-bar">
              <div class="progress-fill" style="width:${stats.aura}%"></div>
            </div>
          </div>
        </div>

        <div class="points-counter">
          <span class="points-icon">\u2B50</span>
          <span class="points-value">${stats.points} очков</span>
        </div>
      </section>

      <section class="quick-stats">
        <div class="stat-card">
          <div class="stat-number">${stats.practiceDays}</div>
          <div class="stat-label">дней практики</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${stats.tasksCompleted}</div>
          <div class="stat-label">выполнено заданий</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${stats.meditations}</div>
          <div class="stat-label">медитаций</div>
        </div>
      </section>

      <section class="today-plan">
        <h3>План на сегодня</h3>
        <ul class="plan-list">
          ${todayPlan.map((item, i) => `
            <li class="plan-item ${item.done ? 'done' : ''}" data-index="${i}">
              <label>
                <input type="checkbox" ${item.done ? 'checked' : ''} data-plan-idx="${i}">
                <span>${item.text}</span>
              </label>
            </li>
          `).join('')}
        </ul>
      </section>

      <section class="recent-achievements">
        <h3>Последние достижения</h3>
        <div class="achievements-list">
          ${achievements.slice(0, 3).map(a => `
            <div class="achievement-card">
              <span class="achievement-icon">${a.icon}</span>
              <div>
                <strong>${a.title}</strong>
                <p>${a.desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="quick-actions">
        <button class="action-btn practice-btn" data-action="practice">Начать практику</button>
        <button class="action-btn state-btn" data-action="state">Записать состояние</button>
        <button class="action-btn planner-btn" data-action="planner">Открыть планировщик</button>
      </section>
    </div>

    <style>
      .home-page { max-width: 800px; margin: 0 auto; padding: 20px; }
      .home-header { display: flex; align-items: center; margin-bottom: 24px; }
      .user-welcome { display: flex; align-items: center; gap: 16px; }
      .avatar {
        width: 56px; height: 56px; border-radius: 50%;
        background: linear-gradient(135deg, #7c3aed, #ec4899);
        display: flex; align-items: center; justify-content: center;
        color: #fff; font-size: 24px; font-weight: bold;
      }
      .welcome-text h2 { margin: 0 0 4px; color: #e2e8f0; font-size: 1.3rem; }
      .level-badge {
        display: inline-block; padding: 2px 12px; border-radius: 12px;
        background: linear-gradient(135deg, #7c3aed44, #ec489944);
        color: #c084fc; font-size: 0.85rem; border: 1px solid #7c3aed55;
      }

      .status-bars { margin-bottom: 24px; }
      .bar-label { display: flex; justify-content: space-between; font-size: 0.85rem; color: #94a3b8; margin-bottom: 4px; }
      .progress-bar {
        height: 10px; border-radius: 5px; background: #1e293b; overflow: hidden; margin-bottom: 12px;
      }
      .progress-fill { height: 100%; border-radius: 5px; transition: width 0.5s ease; }
      .level-bar .progress-fill { background: linear-gradient(90deg, #f59e0b, #f97316); }
      .energy-bar .progress-fill { background: linear-gradient(90deg, #10b981, #06b6d4); }
      .aura-bar .progress-fill { background: linear-gradient(90deg, #8b5cf6, #ec4899); }
      .bar-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

      .points-counter {
        display: flex; align-items: center; gap: 8px; justify-content: center;
        padding: 12px; background: #1e293b; border-radius: 12px; margin-top: 8px;
      }
      .points-icon { font-size: 1.5rem; }
      .points-value { font-size: 1.2rem; color: #fbbf24; font-weight: bold; }

      .quick-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
      .stat-card {
        background: #1e293b; border-radius: 12px; padding: 16px; text-align: center;
        border: 1px solid #334155;
      }
      .stat-number { font-size: 1.8rem; font-weight: bold; color: #7c3aed; }
      .stat-label { font-size: 0.8rem; color: #94a3b8; margin-top: 4px; }

      .today-plan, .recent-achievements { margin-bottom: 24px; }
      .today-plan h3, .recent-achievements h3 { color: #e2e8f0; margin-bottom: 12px; }
      .plan-list { list-style: none; padding: 0; }
      .plan-item {
        padding: 10px 14px; background: #1e293b; border-radius: 8px; margin-bottom: 8px;
        border: 1px solid #334155; transition: all 0.2s;
      }
      .plan-item.done { opacity: 0.6; }
      .plan-item.done span { text-decoration: line-through; }
      .plan-item label { display: flex; align-items: center; gap: 10px; cursor: pointer; color: #cbd5e1; }
      .plan-item input[type="checkbox"] { accent-color: #7c3aed; width: 18px; height: 18px; }

      .achievements-list { display: flex; flex-direction: column; gap: 8px; }
      .achievement-card {
        display: flex; align-items: center; gap: 12px;
        padding: 12px 16px; background: #1e293b; border-radius: 10px;
        border: 1px solid #334155;
      }
      .achievement-icon { font-size: 1.6rem; }
      .achievement-card strong { color: #e2e8f0; display: block; }
      .achievement-card p { margin: 2px 0 0; font-size: 0.8rem; color: #94a3b8; }

      .quick-actions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
      .action-btn {
        padding: 14px 12px; border: none; border-radius: 12px; cursor: pointer;
        font-size: 0.9rem; font-weight: 600; color: #fff; transition: transform 0.15s, box-shadow 0.15s;
      }
      .action-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 20px rgba(124,58,237,0.3); }
      .practice-btn { background: linear-gradient(135deg, #7c3aed, #6d28d9); }
      .state-btn { background: linear-gradient(135deg, #06b6d4, #0891b2); }
      .planner-btn { background: linear-gradient(135deg, #ec4899, #db2777); }

      @media (max-width: 600px) {
        .quick-stats { grid-template-columns: 1fr; }
        .bar-row { grid-template-columns: 1fr; }
        .quick-actions { grid-template-columns: 1fr; }
      }
    </style>
  `;

  // Plan checkboxes
  container.querySelectorAll('[data-plan-idx]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      const idx = parseInt(e.target.dataset.planIdx);
      const plan = get('todayPlan') || todayPlan;
      plan[idx].done = e.target.checked;
      set('todayPlan', plan);
      const li = e.target.closest('.plan-item');
      li.classList.toggle('done', e.target.checked);
    });
  });

  // Quick action buttons
  container.querySelector('[data-action="practice"]').addEventListener('click', () => {
    window.location.hash = '#/practices';
  });
  container.querySelector('[data-action="state"]').addEventListener('click', () => {
    window.location.hash = '#/cabinet';
  });
  container.querySelector('[data-action="planner"]').addEventListener('click', () => {
    window.location.hash = '#/planner';
  });
}
