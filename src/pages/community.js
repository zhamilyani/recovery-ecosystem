import { get, set } from '../data/store.js';
import { getUser, isAuthenticated } from '../data/auth.js';

const SAMPLE_POSTS = [
  { id: 'fp1', author: '\u0410\u043d\u043d\u0430 \u041a.', avatar: '\uD83E\uDDD8\u200D\u2640\uFE0F', level: 3, levelName: '\u041d\u0430\u043f\u043e\u043b\u043d\u0435\u043d\u0438\u0435', text: '\u0421\u0435\u0433\u043e\u0434\u043d\u044f \u043f\u0435\u0440\u0432\u044b\u0439 \u0440\u0430\u0437 \u0441\u043c\u043e\u0433\u043b\u0430 \u043c\u0435\u0434\u0438\u0442\u0438\u0440\u043e\u0432\u0430\u0442\u044c 30 \u043c\u0438\u043d\u0443\u0442 \u0431\u0435\u0437 \u043e\u0442\u0432\u043b\u0435\u0447\u0435\u043d\u0438\u0439. \u0427\u0443\u0432\u0441\u0442\u0432\u0443\u044e \u043d\u0435\u0432\u0435\u0440\u043e\u044f\u0442\u043d\u043e\u0435 \u0441\u043f\u043e\u043a\u043e\u0439\u0441\u0442\u0432\u0438\u0435!', likes: 24, comments: 8, date: '2 \u0447\u0430\u0441\u0430 \u043d\u0430\u0437\u0430\u0434' },
  { id: 'fp2', author: '\u0414\u043c\u0438\u0442\u0440\u0438\u0439 \u041c.', avatar: '\uD83E\uDDD4', level: 4, levelName: '\u0421\u0438\u043b\u0430', text: '\u0414\u0435\u043b\u044e\u0441\u044c \u043e\u043f\u044b\u0442\u043e\u043c: \u0434\u044b\u0445\u0430\u0442\u0435\u043b\u044c\u043d\u0430\u044f \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0430 4-7-8 \u043f\u043e\u043c\u043e\u0433\u043b\u0430 \u043c\u043d\u0435 \u0441\u043f\u0440\u0430\u0432\u0438\u0442\u044c\u0441\u044f \u0441 \u0431\u0435\u0441\u0441\u043e\u043d\u043d\u0438\u0446\u0435\u0439. \u0420\u0435\u043a\u043e\u043c\u0435\u043d\u0434\u0443\u044e \u0432\u0441\u0435\u043c!', likes: 31, comments: 12, date: '5 \u0447\u0430\u0441\u043e\u0432 \u043d\u0430\u0437\u0430\u0434' },
  { id: 'fp3', author: '\u0415\u043b\u0435\u043d\u0430 \u0421.', avatar: '\uD83D\uDC69\u200D\uD83C\uDF3E', level: 2, levelName: '\u041e\u0447\u0438\u0449\u0435\u043d\u0438\u0435', text: '\u041d\u0430\u0447\u0430\u043b\u0430 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443 \u0431\u043b\u0430\u0433\u043e\u0434\u0430\u0440\u043d\u043e\u0441\u0442\u0438. \u041a\u0430\u0436\u0434\u043e\u0435 \u0443\u0442\u0440\u043e \u0437\u0430\u043f\u0438\u0441\u044b\u0432\u0430\u044e 3 \u0432\u0435\u0449\u0438, \u0437\u0430 \u043a\u043e\u0442\u043e\u0440\u044b\u0435 \u0431\u043b\u0430\u0433\u043e\u0434\u0430\u0440\u043d\u0430. \u042d\u0442\u043e \u043c\u0435\u043d\u044f\u0435\u0442 \u0432\u0441\u0451!', likes: 18, comments: 5, date: '\u0432\u0447\u0435\u0440\u0430' },
  { id: 'fp4', author: '\u0410\u043b\u0435\u043a\u0441\u0435\u0439 \u0412.', avatar: '\uD83E\uDDD1\u200D\uD83D\uDE80', level: 5, levelName: '\u041f\u0440\u043e\u0432\u043e\u0434\u043d\u0438\u043a', text: '\u041f\u0440\u043e\u0448\u0451\u043b \u0440\u0435\u0442\u0440\u0438\u0442 \u043d\u0430 \u0411\u0430\u043b\u0438. \u042d\u0442\u043e \u0431\u044b\u043b \u043f\u0435\u0440\u0435\u0432\u043e\u0440\u043e\u0442 \u0432 \u043c\u043e\u0451\u043c \u043f\u043e\u043d\u0438\u043c\u0430\u043d\u0438\u0438 \u0441\u0435\u0431\u044f. \u0413\u043e\u0442\u043e\u0432 \u0434\u0435\u043b\u0438\u0442\u044c\u0441\u044f \u043e\u043f\u044b\u0442\u043e\u043c.', likes: 45, comments: 20, date: '2 \u0434\u043d\u044f \u043d\u0430\u0437\u0430\u0434' }
];

const LEADERBOARD = [
  { name: '\u0410\u043b\u0435\u043a\u0441\u0435\u0439 \u0412.', points: 1250, level: 5 },
  { name: '\u041c\u0430\u0440\u0438\u044f \u041f.', points: 980, level: 4 },
  { name: '\u0414\u043c\u0438\u0442\u0440\u0438\u0439 \u041c.', points: 870, level: 4 },
  { name: '\u041e\u043b\u044c\u0433\u0430 \u041d.', points: 720, level: 3 },
  { name: '\u0410\u043d\u043d\u0430 \u041a.', points: 650, level: 3 },
  { name: '\u0421\u0435\u0440\u0433\u0435\u0439 \u0411.', points: 540, level: 3 },
  { name: '\u0418\u0440\u0438\u043d\u0430 \u0413.', points: 430, level: 2 },
  { name: '\u041f\u0430\u0432\u0435\u043b \u0420.', points: 320, level: 2 },
  { name: '\u041d\u0430\u0442\u0430\u043b\u044c\u044f \u0424.', points: 210, level: 2 },
  { name: '\u0412\u0438\u043a\u0442\u043e\u0440 \u041b.', points: 150, level: 1 }
];

const EVENTS = [
  { id: 'e1', title: '\u0420\u0435\u0442\u0440\u0438\u0442 \u00ab\u041f\u0435\u0440\u0435\u0437\u0430\u0433\u0440\u0443\u0437\u043a\u0430\u00bb', date: '15-22 \u0430\u043f\u0440\u0435\u043b\u044f', desc: '7 \u0434\u043d\u0435\u0439 \u043f\u043e\u043b\u043d\u043e\u0433\u043e \u043f\u043e\u0433\u0440\u0443\u0436\u0435\u043d\u0438\u044f \u0432 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0438, \u0411\u0430\u043b\u0438', type: 'retreat' },
  { id: 'e2', title: '\u0412\u0435\u0431\u0438\u043d\u0430\u0440: \u041e\u0441\u043e\u0437\u043d\u0430\u043d\u043d\u043e\u0435 \u0434\u044b\u0445\u0430\u043d\u0438\u0435', date: '10 \u043c\u0430\u0440\u0442\u0430, 19:00', desc: '\u041e\u043d\u043b\u0430\u0439\u043d-\u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0443\u043c \u0441 \u043c\u0430\u0441\u0442\u0435\u0440\u043e\u043c \u0434\u044b\u0445\u0430\u0442\u0435\u043b\u044c\u043d\u044b\u0445 \u0442\u0435\u0445\u043d\u0438\u043a', type: 'webinar' },
  { id: 'e3', title: '\u0413\u0440\u0443\u043f\u043f\u043e\u0432\u043e\u0439 \u0440\u0430\u0437\u0431\u043e\u0440: \u0420\u0430\u0431\u043e\u0442\u0430 \u0441 \u0442\u0435\u043d\u044c\u044e', date: '12 \u043c\u0430\u0440\u0442\u0430, 20:00', desc: '\u0413\u043b\u0443\u0431\u0438\u043d\u043d\u0430\u044f \u0440\u0430\u0431\u043e\u0442\u0430 \u0441 \u043f\u043e\u0434\u0441\u043e\u0437\u043d\u0430\u043d\u0438\u0435\u043c \u0432 \u0433\u0440\u0443\u043f\u043f\u0435', type: 'webinar' },
  { id: 'e4', title: '\u0420\u0435\u0442\u0440\u0438\u0442 \u00ab\u041f\u0440\u043e\u0431\u0443\u0436\u0434\u0435\u043d\u0438\u0435\u00bb', date: '1-5 \u043c\u0430\u044f', desc: '\u0418\u043d\u0442\u0435\u043d\u0441\u0438\u0432 \u0432 \u0433\u043e\u0440\u0430\u0445 \u041a\u0430\u0432\u043a\u0430\u0437\u0430, \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438 \u0438 \u0439\u043e\u0433\u0430', type: 'retreat' }
];

const MENTORS = [
  { id: 'm1', name: '\u0415\u0432\u0433\u0435\u043d\u0438\u0439 \u041a\u043e\u0441\u0442\u0438\u043d', avatar: '\uD83E\uDDD1\u200D\uD83C\uDF93', spec: '\u041c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u044f, \u043e\u0441\u043e\u0437\u043d\u0430\u043d\u043d\u043e\u0441\u0442\u044c', rating: 4.9 },
  { id: 'm2', name: '\u041c\u0430\u0440\u0438\u043d\u0430 \u0421\u0432\u0435\u0442\u043e\u0432\u0430', avatar: '\uD83E\uDDD1\u200D\uD83C\uDF93', spec: '\u0422\u0435\u043b\u0435\u0441\u043d\u044b\u0435 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0438, \u0439\u043e\u0433\u0430', rating: 4.8 },
  { id: 'm3', name: '\u0410\u043d\u0434\u0440\u0435\u0439 \u0412\u043e\u043b\u043a\u043e\u0432', avatar: '\uD83E\uDDD1\u200D\uD83C\uDF93', spec: '\u042d\u043d\u0435\u0440\u0433\u0435\u0442\u0438\u043a\u0430, \u0434\u044b\u0445\u0430\u043d\u0438\u0435', rating: 4.7 },
  { id: 'm4', name: '\u041e\u043b\u044c\u0433\u0430 \u041c\u0438\u0440\u043d\u0430\u044f', avatar: '\uD83E\uDDD1\u200D\uD83C\uDF93', spec: '\u0414\u0435\u0442\u0441\u043a\u0430\u044f \u043f\u0441\u0438\u0445\u043e\u043b\u043e\u0433\u0438\u044f, \u0441\u0435\u043c\u044c\u044f', rating: 4.9 }
];

export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }

  const user = getUser();
  const communityData = get('community') || { posts: [], groups: [] };
  const userPosts = communityData.posts || [];
  const allPosts = [...userPosts.map(p => ({
    ...p, author: user.name || '\u0412\u044b', avatar: '\uD83D\uDE42', level: user.level || 1,
    levelName: '\u041d\u043e\u0432\u0438\u0447\u043e\u043a', likes: p.likes || 0, comments: p.comments || 0,
    date: '\u0442\u043e\u043b\u044c\u043a\u043e \u0447\u0442\u043e'
  })), ...SAMPLE_POSTS];

  container.innerHTML = `
    <div class="community-page">
      <div class="community-layout">
        <div class="community-main">
          <!-- Create Post -->
          <section class="create-post">
            <div class="post-compose">
              <div class="compose-avatar">${(user.name || 'U').charAt(0).toUpperCase()}</div>
              <textarea id="postText" placeholder="\u041f\u043e\u0434\u0435\u043b\u0438\u0442\u0435\u0441\u044c \u0441\u0432\u043e\u0438\u043c \u043e\u043f\u044b\u0442\u043e\u043c..." rows="3"></textarea>
            </div>
            <button class="post-submit" id="postSubmit">\u041e\u043f\u0443\u0431\u043b\u0438\u043a\u043e\u0432\u0430\u0442\u044c</button>
          </section>

          <!-- Feed -->
          <section class="feed">
            ${allPosts.map(post => `
              <div class="post-card">
                <div class="post-header">
                  <span class="post-avatar">${post.avatar}</span>
                  <div class="post-author-info">
                    <strong>${post.author}</strong>
                    <span class="post-level-badge">\u2B50 ${post.levelName || '\u0423\u0440. ' + post.level}</span>
                  </div>
                  <span class="post-date">${post.date}</span>
                </div>
                <div class="post-body">${post.text}</div>
                <div class="post-actions">
                  <button class="post-action like-btn" data-id="${post.id}">\u2764\uFE0F ${post.likes}</button>
                  <button class="post-action comment-btn">\uD83D\uDCAC ${post.comments}</button>
                </div>
              </div>
            `).join('')}
          </section>

          <!-- Events -->
          <section class="events-section">
            <h3>\u041c\u0435\u0440\u043e\u043f\u0440\u0438\u044f\u0442\u0438\u044f</h3>
            <div class="events-grid">
              ${EVENTS.map(ev => `
                <div class="event-card">
                  <div class="event-type ${ev.type}">${ev.type === 'retreat' ? '\uD83C\uDFD5\uFE0F \u0420\u0435\u0442\u0440\u0438\u0442' : '\uD83C\uDF10 \u0412\u0435\u0431\u0438\u043d\u0430\u0440'}</div>
                  <div class="event-date">${ev.date}</div>
                  <h4>${ev.title}</h4>
                  <p>${ev.desc}</p>
                  <button class="event-btn" data-event="${ev.id}">\u0417\u0430\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f</button>
                </div>
              `).join('')}
            </div>
          </section>

          <!-- Mentors -->
          <section class="mentors-section">
            <h3>\u041d\u0430\u0441\u0442\u0430\u0432\u043d\u0438\u043a\u0438</h3>
            <div class="mentors-grid">
              ${MENTORS.map(m => `
                <div class="mentor-card">
                  <span class="mentor-avatar">${m.avatar}</span>
                  <div class="mentor-info">
                    <strong>${m.name}</strong>
                    <p>${m.spec}</p>
                    <span class="mentor-rating">\u2B50 ${m.rating}</span>
                  </div>
                  <button class="mentor-btn" data-mentor="${m.id}">\u0417\u0430\u043f\u0438\u0441\u0430\u0442\u044c\u0441\u044f \u043d\u0430 \u0440\u0430\u0437\u0431\u043e\u0440</button>
                </div>
              `).join('')}
            </div>
          </section>
        </div>

        <!-- Leaderboard Sidebar -->
        <aside class="leaderboard-sidebar">
          <h3>\uD83C\uDFC6 \u041b\u0438\u0434\u0435\u0440\u044b</h3>
          <div class="leaderboard-list">
            ${LEADERBOARD.map((u, i) => `
              <div class="leader-item ${i < 3 ? 'top-three' : ''}">
                <span class="leader-rank">${i < 3 ? ['\uD83E\uDD47', '\uD83E\uDD48', '\uD83E\uDD49'][i] : (i + 1)}</span>
                <div class="leader-info">
                  <strong>${u.name}</strong>
                  <span>\u2B50 ${u.points} XP</span>
                </div>
                <span class="leader-level">\u0423\u0440. ${u.level}</span>
              </div>
            `).join('')}
          </div>
        </aside>
      </div>
    </div>

    <style>
      .community-page { max-width: 1000px; margin: 0 auto; padding: 20px; }
      .community-layout { display: grid; grid-template-columns: 1fr 280px; gap: 24px; }

      .create-post {
        background: #1e293b; border-radius: 12px; padding: 16px; margin-bottom: 20px;
        border: 1px solid #334155;
      }
      .post-compose { display: flex; gap: 12px; margin-bottom: 12px; }
      .compose-avatar {
        width: 40px; height: 40px; border-radius: 50%; flex-shrink: 0;
        background: linear-gradient(135deg, #7c3aed, #ec4899);
        display: flex; align-items: center; justify-content: center;
        color: #fff; font-weight: bold; font-size: 1.1rem;
      }
      #postText {
        flex: 1; background: #0f172a; border: 1px solid #334155; border-radius: 10px;
        color: #e2e8f0; padding: 10px; font-size: 0.9rem; resize: vertical;
        font-family: inherit;
      }
      #postText:focus { outline: none; border-color: #7c3aed; }
      .post-submit {
        float: right; padding: 8px 20px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.85rem; font-weight: 600;
      }
      .post-submit:hover { opacity: 0.9; }

      .feed { margin-bottom: 28px; }
      .post-card {
        background: #1e293b; border-radius: 12px; padding: 16px; margin-bottom: 12px;
        border: 1px solid #334155;
      }
      .post-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
      .post-avatar { font-size: 1.6rem; }
      .post-author-info { flex: 1; }
      .post-author-info strong { color: #e2e8f0; display: block; font-size: 0.9rem; }
      .post-level-badge { font-size: 0.7rem; color: #a78bfa; }
      .post-date { font-size: 0.75rem; color: #64748b; }
      .post-body { color: #cbd5e1; font-size: 0.9rem; line-height: 1.5; margin-bottom: 12px; }
      .post-actions { display: flex; gap: 16px; }
      .post-action {
        background: none; border: 1px solid #334155; border-radius: 20px;
        color: #94a3b8; padding: 4px 14px; cursor: pointer; font-size: 0.8rem;
        transition: all 0.2s;
      }
      .post-action:hover { border-color: #7c3aed; color: #e2e8f0; }

      .events-section, .mentors-section { margin-bottom: 28px; }
      .events-section h3, .mentors-section h3 { color: #e2e8f0; margin-bottom: 12px; }
      .events-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .event-card {
        background: #1e293b; border-radius: 12px; padding: 16px;
        border: 1px solid #334155; transition: all 0.2s;
      }
      .event-card:hover { border-color: #7c3aed; }
      .event-type {
        display: inline-block; padding: 2px 10px; border-radius: 12px;
        font-size: 0.7rem; margin-bottom: 8px;
      }
      .event-type.retreat { background: #10b98122; color: #10b981; border: 1px solid #10b98144; }
      .event-type.webinar { background: #3b82f622; color: #3b82f6; border: 1px solid #3b82f644; }
      .event-date { font-size: 0.8rem; color: #fbbf24; font-weight: bold; margin-bottom: 4px; }
      .event-card h4 { color: #e2e8f0; margin: 0 0 4px; font-size: 0.95rem; }
      .event-card p { color: #94a3b8; font-size: 0.8rem; margin: 0 0 10px; }
      .event-btn {
        padding: 6px 16px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #10b981, #059669); color: #fff;
        font-size: 0.8rem; transition: transform 0.15s;
      }
      .event-btn:hover { transform: scale(1.03); }

      .mentors-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .mentor-card {
        background: #1e293b; border-radius: 12px; padding: 16px;
        border: 1px solid #334155; display: flex; flex-direction: column; align-items: center;
        text-align: center; gap: 8px;
      }
      .mentor-avatar { font-size: 2.5rem; }
      .mentor-info strong { color: #e2e8f0; display: block; }
      .mentor-info p { color: #94a3b8; font-size: 0.8rem; margin: 4px 0; }
      .mentor-rating { color: #fbbf24; font-size: 0.85rem; font-weight: bold; }
      .mentor-btn {
        padding: 8px 16px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.8rem; margin-top: 4px; transition: transform 0.15s;
      }
      .mentor-btn:hover { transform: scale(1.03); }

      .leaderboard-sidebar {
        background: #1e293b; border-radius: 12px; padding: 16px;
        border: 1px solid #334155; height: fit-content; position: sticky; top: 20px;
      }
      .leaderboard-sidebar h3 { color: #e2e8f0; margin: 0 0 12px; font-size: 1rem; }
      .leaderboard-list { display: flex; flex-direction: column; gap: 6px; }
      .leader-item {
        display: flex; align-items: center; gap: 8px;
        padding: 8px 10px; background: #0f172a; border-radius: 8px;
      }
      .leader-item.top-three { border: 1px solid #fbbf2433; }
      .leader-rank { font-size: 1rem; min-width: 24px; text-align: center; color: #94a3b8; }
      .leader-info { flex: 1; }
      .leader-info strong { color: #e2e8f0; font-size: 0.8rem; display: block; }
      .leader-info span { font-size: 0.7rem; color: #64748b; }
      .leader-level { font-size: 0.7rem; color: #a78bfa; }

      @media (max-width: 768px) {
        .community-layout { grid-template-columns: 1fr; }
        .events-grid, .mentors-grid { grid-template-columns: 1fr; }
        .leaderboard-sidebar { position: static; }
      }
    </style>
  `;

  // Post submission
  container.querySelector('#postSubmit').addEventListener('click', () => {
    const text = container.querySelector('#postText').value.trim();
    if (!text) return;
    const data = get('community') || { posts: [], groups: [] };
    data.posts = data.posts || [];
    data.posts.unshift({
      id: 'up_' + Date.now(),
      text,
      likes: 0,
      comments: 0,
      createdAt: new Date().toISOString()
    });
    set('community', data);
    render(container);
  });

  // Like buttons
  container.querySelectorAll('.like-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const post = SAMPLE_POSTS.find(p => p.id === id);
      if (post) {
        post.likes += 1;
        btn.textContent = '\u2764\uFE0F ' + post.likes;
      }
    });
  });

  // Event buttons
  container.querySelectorAll('.event-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = '\u2705 \u0417\u0430\u043f\u0438\u0441\u0430\u043d\u044b';
      btn.disabled = true;
      btn.style.opacity = '0.6';
    });
  });

  // Mentor buttons
  container.querySelectorAll('.mentor-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mentor = MENTORS.find(m => m.id === btn.dataset.mentor);
      if (mentor) alert('\u0417\u0430\u044f\u0432\u043a\u0430 \u043d\u0430 \u0440\u0430\u0437\u0431\u043e\u0440 \u0441 ' + mentor.name + ' \u043e\u0442\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0430!');
    });
  });
}
