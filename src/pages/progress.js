import { get, set, update } from '../data/store.js';
import { getUser, isAuthenticated, addPoints } from '../data/auth.js';

const LEVELS = [
  { name: '\u0421\u0442\u0430\u0431\u0438\u043b\u0438\u0437\u0430\u0446\u0438\u044f', min: 0, max: 99, color: '#94a3b8', glow: '#94a3b866' },
  { name: '\u041e\u0447\u0438\u0449\u0435\u043d\u0438\u0435', min: 100, max: 299, color: '#38bdf8', glow: '#38bdf866' },
  { name: '\u041d\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0435', min: 300, max: 599, color: '#a78bfa', glow: '#a78bfa66' },
  { name: '\u0421\u0438\u043b\u0430', min: 600, max: 999, color: '#f59e0b', glow: '#f59e0b66' },
  { name: '\u041f\u0440\u043e\u0432\u043e\u0434\u043d\u0438\u043a', min: 1000, max: Infinity, color: '#ec4899', glow: '#ec489966' }
];

const ALL_ACHIEVEMENTS = [
  { id: 'first_step', icon: '\u2728', title: '\u041f\u0435\u0440\u0432\u044b\u0439 \u0448\u0430\u0433', desc: '\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044c \u043f\u0435\u0440\u0432\u0443\u044e \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443', condition: s => s.tasksCompleted >= 1 },
  { id: 'week_aware', icon: '\uD83D\uDD25', title: '\u041d\u0435\u0434\u0435\u043b\u044f \u043e\u0441\u043e\u0437\u043d\u0430\u043d\u043d\u043e\u0441\u0442\u0438', desc: '\u0421\u0435\u0440\u0438\u044f 7 \u0434\u043d\u0435\u0439', condition: s => s.streak >= 7 },
  { id: 'meditation_master', icon: '\uD83E\uDDD8', title: '\u041c\u0430\u0441\u0442\u0435\u0440 \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438', desc: '50 \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0439', condition: s => s.meditations >= 50 },
  { id: 'early_bird', icon: '\uD83C\uDF05', title: '\u0420\u0430\u043d\u043d\u044f\u044f \u043f\u0442\u0438\u0446\u0430', desc: '10 \u0443\u0442\u0440\u0435\u043d\u043d\u0438\u0445 \u0440\u0438\u0442\u0443\u0430\u043b\u043e\u0432', condition: s => s.morningRituals >= 10 },
  { id: 'artifact_collector', icon: '\uD83D\uDC8E', title: '\u0421\u043e\u0431\u0438\u0440\u0430\u0442\u0435\u043b\u044c \u0430\u0440\u0442\u0435\u0444\u0430\u043a\u0442\u043e\u0432', desc: '\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044c 10 \u0440\u0438\u0442\u0443\u0430\u043b\u043e\u0432', condition: s => s.rituals >= 10 },
  { id: 'aura_keeper', icon: '\uD83D\uDD2E', title: '\u0425\u0440\u0430\u043d\u0438\u0442\u0435\u043b\u044c \u0430\u0443\u0440\u044b', desc: '\u0410\u0443\u0440\u0430 > 80', condition: s => s.aura > 80 },
  { id: 'energy_warrior', icon: '\u26A1', title: '\u042d\u043d\u0435\u0440\u0433\u0435\u0442\u0438\u0447\u0435\u0441\u043a\u0438\u0439 \u0432\u043e\u0438\u043d', desc: '\u042d\u043d\u0435\u0440\u0433\u0438\u044f > 90', condition: s => s.energy > 90 },
  { id: 'light_guide', icon: '\uD83C\uDF1F', title: '\u041f\u0440\u043e\u0432\u043e\u0434\u043d\u0438\u043a \u0441\u0432\u0435\u0442\u0430', desc: '\u0414\u043e\u0441\u0442\u0438\u0447\u044c 5 \u0443\u0440\u043e\u0432\u043d\u044f', condition: s => s.level >= 5 },
  { id: 'breath_master', icon: '\uD83C\uDF2C\uFE0F', title: '\u041c\u0430\u0441\u0442\u0435\u0440 \u0434\u044b\u0445\u0430\u043d\u0438\u044f', desc: '30 \u0434\u044b\u0445\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u043f\u0440\u0430\u043a\u0442\u0438\u043a', condition: s => s.breathingPractices >= 30 },
  { id: 'journal_keeper', icon: '\uD83D\uDCD6', title: '\u0425\u0440\u0430\u043d\u0438\u0442\u0435\u043b\u044c \u0434\u043d\u0435\u0432\u043d\u0438\u043a\u0430', desc: '20 \u0437\u0430\u043f\u0438\u0441\u0435\u0439 \u0432 \u0434\u043d\u0435\u0432\u043d\u0438\u043a\u0435', condition: s => s.diaryEntries >= 20 },
  { id: 'night_owl', icon: '\uD83C\uDF19', title: '\u041d\u043e\u0447\u043d\u043e\u0439 \u0441\u0442\u0440\u0430\u0436', desc: '10 \u0432\u0435\u0447\u0435\u0440\u043d\u0438\u0445 \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0439', condition: s => s.eveningMeditations >= 10 },
  { id: 'community_star', icon: '\uD83C\uDF1E', title: '\u0417\u0432\u0435\u0437\u0434\u0430 \u0441\u043e\u043e\u0431\u0449\u0435\u0441\u0442\u0432\u0430', desc: '\u041f\u043e\u043b\u0443\u0447\u0438\u0442\u044c 50 \u043b\u0430\u0439\u043a\u043e\u0432', condition: s => s.likesReceived >= 50 }
];

const CHALLENGES = [
  { id: 'ch1', title: '\u041e\u0447\u0438\u0441\u0442\u0438\u0442\u044c \u0441\u0442\u0440\u0430\u0445', xp: 25, type: 'breathing' },
  { id: 'ch2', title: '\u041e\u0442\u043f\u0443\u0441\u0442\u0438\u0442\u044c \u043e\u0431\u0438\u0434\u0443', xp: 30, type: 'meditation' },
  { id: 'ch3', title: '\u041f\u0440\u0438\u043d\u044f\u0442\u044c \u0442\u0435\u043d\u044c', xp: 35, type: 'journal' },
  { id: 'ch4', title: '\u0420\u0430\u0441\u0442\u0432\u043e\u0440\u0438\u0442\u044c \u0433\u043d\u0435\u0432', xp: 20, type: 'body_scan' },
  { id: 'ch5', title: '\u041e\u0441\u0432\u043e\u0431\u043e\u0434\u0438\u0442\u044c \u0441\u0435\u0440\u0434\u0446\u0435', xp: 40, type: 'gratitude' }
];

const ARTIFACTS = [
  { id: 'art1', name: '\u041a\u0440\u0438\u0441\u0442\u0430\u043b\u043b \u0441\u043f\u043e\u043a\u043e\u0439\u0441\u0442\u0432\u0438\u044f', icon: '\uD83D\uDC8E' },
  { id: 'art2', name: '\u041f\u0435\u0440\u043e \u043b\u0451\u0433\u043a\u043e\u0441\u0442\u0438', icon: '\uD83E\uDEB6' },
  { id: 'art3', name: '\u041a\u043b\u044e\u0447 \u043e\u0441\u043e\u0437\u043d\u0430\u043d\u043d\u043e\u0441\u0442\u0438', icon: '\uD83D\uDD11' },
  { id: 'art4', name: '\u0429\u0438\u0442 \u0437\u0430\u0449\u0438\u0442\u044b', icon: '\uD83D\uDEE1\uFE0F' },
  { id: 'art5', name: '\u0417\u0432\u0435\u0437\u0434\u0430 \u0441\u0438\u043b\u044b', icon: '\u2B50' },
  { id: 'art6', name: '\u041b\u0443\u043d\u043d\u044b\u0439 \u043a\u0430\u043c\u0435\u043d\u044c', icon: '\uD83C\uDF19' },
  { id: 'art7', name: '\u0421\u043e\u043b\u043d\u0435\u0447\u043d\u044b\u0439 \u0434\u0438\u0441\u043a', icon: '\u2600\uFE0F' },
  { id: 'art8', name: '\u041a\u043e\u0440\u0435\u043d\u044c \u0436\u0438\u0437\u043d\u0438', icon: '\uD83C\uDF3F' }
];

function getUserLevel(points) {
  const idx = LEVELS.findIndex(l => points >= l.min && points <= l.max);
  return idx === -1 ? 0 : idx;
}

function getStats() {
  return {
    points: get('points') || 0,
    energy: get('energy') || 65,
    aura: get('aura') || 50,
    streak: get('streak') || 0,
    tasksCompleted: get('tasksCompleted') || 0,
    meditations: get('meditations') || 0,
    morningRituals: get('morningRituals') || 0,
    rituals: get('rituals') || 0,
    breathingPractices: get('breathingPractices') || 0,
    diaryEntries: get('diary') ? get('diary').length : 0,
    eveningMeditations: get('eveningMeditations') || 0,
    likesReceived: get('likesReceived') || 0,
    level: 0
  };
}

export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }

  const user = getUser();
  const stats = getStats();
  stats.level = getUserLevel(stats.points);
  const lvl = LEVELS[stats.level];
  const nextLvl = LEVELS[Math.min(stats.level + 1, LEVELS.length - 1)];
  const progress = lvl.max === Infinity ? 100 : Math.round(((stats.points - lvl.min) / (lvl.max - lvl.min + 1)) * 100);
  const avatarLetter = (user.name || 'U').charAt(0).toUpperCase();

  const earnedIds = get('earnedAchievements') || [];
  const completedChallenges = get('completedChallenges') || [];
  const collectedArtifacts = get('collectedArtifacts') || [];

  container.innerHTML = `
    <div class="progress-page">
      <!-- Avatar Section -->
      <section class="avatar-section">
        <div class="avatar-frame" style="box-shadow: 0 0 20px ${lvl.glow}, 0 0 40px ${lvl.glow}; border-color: ${lvl.color}">
          <div class="avatar-circle" style="background: linear-gradient(135deg, ${lvl.color}, #7c3aed)">${avatarLetter}</div>
        </div>
        <div class="avatar-info">
          <h2>${user.name || '\u041f\u0443\u0442\u043d\u0438\u043a'}</h2>
          <span class="title-badge" style="border-color: ${lvl.color}; color: ${lvl.color}">${lvl.name}</span>
          <span class="xp-text">${stats.points} XP</span>
        </div>
      </section>

      <!-- Level System -->
      <section class="level-system">
        <h3>\u0423\u0440\u043e\u0432\u0435\u043d\u044c \u0440\u0430\u0437\u0432\u0438\u0442\u0438\u044f</h3>
        <div class="levels-track">
          ${LEVELS.map((l, i) => `
            <div class="level-node ${i <= stats.level ? 'active' : ''} ${i === stats.level ? 'current' : ''}" style="--clr: ${l.color}">
              <div class="level-dot">${i + 1}</div>
              <span class="level-name">${l.name}</span>
              <span class="level-xp">${l.min}${l.max === Infinity ? '+' : '-' + l.max} XP</span>
            </div>
            ${i < LEVELS.length - 1 ? `<div class="level-line ${i < stats.level ? 'filled' : ''}"></div>` : ''}
          `).join('')}
        </div>
        <div class="current-progress">
          <div class="bar-label"><span>\u041f\u0440\u043e\u0433\u0440\u0435\u0441\u0441 \u043a: ${nextLvl.name}</span><span>${progress}%</span></div>
          <div class="progress-bar xl"><div class="progress-fill" style="width:${progress}%; background: linear-gradient(90deg, ${lvl.color}, ${nextLvl.color})"></div></div>
        </div>
      </section>

      <!-- Energy & Aura -->
      <section class="bars-section">
        <div class="big-bar">
          <div class="bar-header">
            <span class="bar-icon">\u26A1</span>
            <span class="bar-title">\u042d\u043d\u0435\u0440\u0433\u0438\u044f</span>
            <span class="bar-value">${stats.energy}/100</span>
          </div>
          <div class="progress-bar xl energy-bar"><div class="progress-fill animated" style="width:${stats.energy}%"></div></div>
        </div>
        <div class="big-bar">
          <div class="bar-header">
            <span class="bar-icon">\uD83D\uDD2E</span>
            <span class="bar-title">\u0427\u0438\u0441\u0442\u043e\u0442\u0430 \u0430\u0443\u0440\u044b</span>
            <span class="bar-value">${stats.aura}/100</span>
          </div>
          <div class="progress-bar xl aura-bar"><div class="progress-fill animated" style="width:${stats.aura}%"></div></div>
        </div>
      </section>

      <!-- Points & Stats -->
      <section class="stats-grid">
        <div class="stat-card glow"><div class="stat-number">${stats.points}</div><div class="stat-label">\u043e\u0447\u043a\u043e\u0432 XP</div></div>
        <div class="stat-card glow"><div class="stat-number">${stats.streak}</div><div class="stat-label">\u0434\u043d\u0435\u0439 \u0441\u0435\u0440\u0438\u0438</div></div>
        <div class="stat-card glow"><div class="stat-number">${stats.tasksCompleted}</div><div class="stat-label">\u043f\u0440\u0430\u043a\u0442\u0438\u043a</div></div>
        <div class="stat-card glow"><div class="stat-number">${stats.meditations}</div><div class="stat-label">\u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0439</div></div>
      </section>

      <!-- Achievements Grid -->
      <section class="achievements-section">
        <h3>\u0414\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f</h3>
        <div class="achievements-grid">
          ${ALL_ACHIEVEMENTS.map(a => {
            const earned = earnedIds.includes(a.id) || a.condition(stats);
            return `
              <div class="ach-card ${earned ? 'earned' : 'locked'}">
                <span class="ach-icon">${a.icon}</span>
                <strong>${a.title}</strong>
                <p>${a.desc}</p>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Game Mechanics -->
      <section class="game-section">
        <h3>\u0418\u0433\u0440\u043e\u0432\u044b\u0435 \u043c\u0435\u0445\u0430\u043d\u0438\u043a\u0438</h3>

        <div class="game-block">
          <h4>\uD83D\uDCA5 \u041e\u0447\u0438\u0449\u0435\u043d\u0438\u0435 \u0431\u043b\u043e\u043a\u043e\u0432</h4>
          <div class="challenges-list">
            ${CHALLENGES.map(ch => {
              const done = completedChallenges.includes(ch.id);
              return `
                <div class="challenge-item ${done ? 'done' : ''}">
                  <div class="challenge-info">
                    <span>${done ? '\u2705' : '\u2B1C'} ${ch.title}</span>
                    <span class="challenge-xp">+${ch.xp} XP</span>
                  </div>
                  ${!done ? `<button class="btn-small complete-challenge" data-id="${ch.id}" data-xp="${ch.xp}">\u0412\u044b\u043f\u043e\u043b\u043d\u0438\u0442\u044c</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="game-block">
          <h4>\uD83D\uDC8E \u0421\u0431\u043e\u0440 \u0430\u0440\u0442\u0435\u0444\u0430\u043a\u0442\u043e\u0432 (${collectedArtifacts.length}/${ARTIFACTS.length})</h4>
          <div class="artifacts-grid">
            ${ARTIFACTS.map(a => {
              const collected = collectedArtifacts.includes(a.id);
              return `<div class="artifact ${collected ? 'collected' : 'hidden-artifact'}" title="${a.name}">
                <span>${collected ? a.icon : '\u2753'}</span>
                <small>${collected ? a.name : '???'}</small>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div class="game-block">
          <h4>\u26A1 \u0411\u044b\u0441\u0442\u0440\u044b\u0435 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0438</h4>
          <div class="quick-practices">
            <button class="practice-action" data-type="meditation" data-xp="15">\uD83E\uDDD8 \u041c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u044f (+15 XP)</button>
            <button class="practice-action" data-type="breathing" data-xp="10">\uD83C\uDF2C\uFE0F \u0414\u044b\u0445\u0430\u043d\u0438\u0435 (+10 XP)</button>
            <button class="practice-action" data-type="gratitude" data-xp="10">\uD83D\uDE4F \u0411\u043b\u0430\u0433\u043e\u0434\u0430\u0440\u043d\u043e\u0441\u0442\u044c (+10 XP)</button>
            <button class="practice-action" data-type="body_scan" data-xp="20">\uD83E\uDEC0 \u0421\u043a\u0430\u043d \u0442\u0435\u043b\u0430 (+20 XP)</button>
          </div>
        </div>
      </section>
    </div>

    <style>
      .progress-page { max-width: 850px; margin: 0 auto; padding: 20px; }

      .avatar-section { display: flex; align-items: center; gap: 24px; margin-bottom: 32px; }
      .avatar-frame {
        width: 90px; height: 90px; border-radius: 50%; border: 3px solid;
        display: flex; align-items: center; justify-content: center;
        animation: pulseGlow 2s ease-in-out infinite;
      }
      .avatar-circle {
        width: 80px; height: 80px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        color: #fff; font-size: 36px; font-weight: bold;
      }
      .avatar-info h2 { margin: 0 0 6px; color: #e2e8f0; }
      .title-badge {
        display: inline-block; padding: 2px 14px; border-radius: 12px;
        border: 1px solid; font-size: 0.85rem; margin-right: 8px;
        background: rgba(255,255,255,0.05);
      }
      .xp-text { color: #fbbf24; font-weight: bold; font-size: 0.9rem; }

      @keyframes pulseGlow {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(1.2); }
      }

      .level-system { margin-bottom: 28px; }
      .level-system h3, .achievements-section h3, .game-section h3 { color: #e2e8f0; margin-bottom: 16px; }
      .levels-track { display: flex; align-items: center; gap: 0; margin-bottom: 20px; overflow-x: auto; padding: 10px 0; }
      .level-node { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 80px; opacity: 0.4; transition: all 0.3s; }
      .level-node.active { opacity: 1; }
      .level-node.current { transform: scale(1.1); }
      .level-dot {
        width: 36px; height: 36px; border-radius: 50%;
        background: var(--clr); color: #fff; display: flex; align-items: center; justify-content: center;
        font-weight: bold; font-size: 1rem;
      }
      .level-name { font-size: 0.75rem; color: #cbd5e1; text-align: center; }
      .level-xp { font-size: 0.65rem; color: #64748b; }
      .level-line { flex: 1; height: 3px; background: #334155; min-width: 20px; }
      .level-line.filled { background: linear-gradient(90deg, #7c3aed, #a78bfa); }

      .current-progress { margin-top: 8px; }
      .bar-label { display: flex; justify-content: space-between; font-size: 0.85rem; color: #94a3b8; margin-bottom: 4px; }
      .progress-bar { height: 10px; border-radius: 5px; background: #1e293b; overflow: hidden; }
      .progress-bar.xl { height: 16px; border-radius: 8px; }
      .progress-fill { height: 100%; border-radius: inherit; transition: width 0.8s ease; }
      .progress-fill.animated { animation: shimmer 2s infinite; }

      @keyframes shimmer {
        0% { filter: brightness(1); }
        50% { filter: brightness(1.3); }
        100% { filter: brightness(1); }
      }

      .bars-section { display: grid; gap: 16px; margin-bottom: 28px; }
      .big-bar { background: #1e293b; padding: 16px; border-radius: 12px; border: 1px solid #334155; }
      .bar-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
      .bar-icon { font-size: 1.4rem; }
      .bar-title { flex: 1; color: #e2e8f0; font-weight: 600; }
      .bar-value { color: #94a3b8; font-size: 0.9rem; }
      .energy-bar .progress-fill { background: linear-gradient(90deg, #10b981, #06b6d4); }
      .aura-bar .progress-fill { background: linear-gradient(90deg, #8b5cf6, #ec4899); }

      .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 28px; }
      .stat-card.glow {
        background: #1e293b; border-radius: 12px; padding: 16px; text-align: center;
        border: 1px solid #334155; transition: box-shadow 0.3s;
      }
      .stat-card.glow:hover { box-shadow: 0 0 20px rgba(124,58,237,0.3); }
      .stat-number { font-size: 1.8rem; font-weight: bold; color: #7c3aed; }
      .stat-label { font-size: 0.75rem; color: #94a3b8; margin-top: 4px; }

      .achievements-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; margin-bottom: 28px; }
      .ach-card {
        background: #1e293b; border-radius: 12px; padding: 14px; text-align: center;
        border: 1px solid #334155; transition: all 0.3s;
      }
      .ach-card.locked { opacity: 0.35; filter: grayscale(1); }
      .ach-card.earned {
        border-color: #fbbf24; box-shadow: 0 0 15px rgba(251,191,36,0.25);
        animation: goldPulse 3s ease-in-out infinite;
      }
      @keyframes goldPulse {
        0%, 100% { box-shadow: 0 0 10px rgba(251,191,36,0.2); }
        50% { box-shadow: 0 0 25px rgba(251,191,36,0.4); }
      }
      .ach-icon { font-size: 2rem; display: block; margin-bottom: 6px; }
      .ach-card strong { color: #e2e8f0; font-size: 0.8rem; display: block; }
      .ach-card p { margin: 4px 0 0; font-size: 0.7rem; color: #94a3b8; }

      .game-section { margin-bottom: 28px; }
      .game-block { background: #1e293b; border-radius: 12px; padding: 20px; border: 1px solid #334155; margin-bottom: 16px; }
      .game-block h4 { color: #e2e8f0; margin: 0 0 12px; font-size: 1rem; }

      .challenges-list { display: flex; flex-direction: column; gap: 8px; }
      .challenge-item {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 14px; background: #0f172a; border-radius: 8px;
      }
      .challenge-item.done { opacity: 0.5; }
      .challenge-info { display: flex; align-items: center; gap: 8px; color: #cbd5e1; font-size: 0.9rem; }
      .challenge-xp { color: #fbbf24; font-size: 0.8rem; font-weight: bold; }
      .btn-small {
        padding: 6px 14px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff; font-size: 0.8rem;
        transition: transform 0.15s;
      }
      .btn-small:hover { transform: scale(1.05); }

      .artifacts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; }
      .artifact {
        display: flex; flex-direction: column; align-items: center; gap: 4px;
        padding: 12px 8px; background: #0f172a; border-radius: 10px; text-align: center;
      }
      .artifact span { font-size: 1.8rem; }
      .artifact small { font-size: 0.65rem; color: #94a3b8; }
      .artifact.collected { border: 1px solid #fbbf24; box-shadow: 0 0 10px rgba(251,191,36,0.2); }
      .artifact.hidden-artifact { opacity: 0.3; }

      .quick-practices { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
      .practice-action {
        padding: 14px 12px; border: none; border-radius: 12px; cursor: pointer;
        background: linear-gradient(135deg, #1e293b, #334155); color: #e2e8f0;
        font-size: 0.9rem; font-weight: 600; border: 1px solid #475569;
        transition: all 0.2s;
      }
      .practice-action:hover { transform: translateY(-2px); border-color: #7c3aed; box-shadow: 0 4px 15px rgba(124,58,237,0.3); }

      @media (max-width: 600px) {
        .stats-grid { grid-template-columns: repeat(2, 1fr); }
        .achievements-grid { grid-template-columns: repeat(2, 1fr); }
        .quick-practices { grid-template-columns: 1fr; }
        .levels-track { justify-content: flex-start; }
        .avatar-section { flex-direction: column; text-align: center; }
      }
    </style>
  `;

  // Challenge completion
  container.querySelectorAll('.complete-challenge').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const xp = parseInt(btn.dataset.xp);
      const completed = get('completedChallenges') || [];
      if (!completed.includes(id)) {
        completed.push(id);
        set('completedChallenges', completed);
        const pts = (get('points') || 0) + xp;
        set('points', pts);
        addPoints(xp);
        render(container);
      }
    });
  });

  // Quick practice actions
  container.querySelectorAll('.practice-action').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.type;
      const xp = parseInt(btn.dataset.xp);
      const pts = (get('points') || 0) + xp;
      set('points', pts);
      addPoints(xp);
      const tc = (get('tasksCompleted') || 0) + 1;
      set('tasksCompleted', tc);
      if (type === 'meditation') set('meditations', (get('meditations') || 0) + 1);
      if (type === 'breathing') set('breathingPractices', (get('breathingPractices') || 0) + 1);
      btn.textContent = '\u2705 \u0412\u044b\u043f\u043e\u043b\u043d\u0435\u043d\u043e!';
      btn.disabled = true;
      btn.style.opacity = '0.5';
      setTimeout(() => render(container), 1000);
    });
  });
}
