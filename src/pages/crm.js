import { get, set } from '../data/store.js';
import { getUser, isAuthenticated } from '../data/auth.js';

const SAMPLE_USERS = [
  { id: 1, name: '\u0410\u043d\u043d\u0430 \u041a\u043e\u0437\u043b\u043e\u0432\u0430', email: 'anna@mail.ru', level: 3, points: 450, sub: '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u044b\u0439', regDate: '2025-09-15' },
  { id: 2, name: '\u0414\u043c\u0438\u0442\u0440\u0438\u0439 \u041c\u043e\u0440\u043e\u0437\u043e\u0432', email: 'dmitry@gmail.com', level: 4, points: 870, sub: '\u041f\u0440\u0435\u043c\u0438\u0443\u043c', regDate: '2025-06-20' },
  { id: 3, name: '\u0415\u043b\u0435\u043d\u0430 \u0421\u043e\u043a\u043e\u043b\u043e\u0432\u0430', email: 'elena@yandex.ru', level: 2, points: 210, sub: '\u0411\u0430\u0437\u043e\u0432\u044b\u0439', regDate: '2025-12-01' },
  { id: 4, name: '\u0410\u043b\u0435\u043a\u0441\u0435\u0439 \u0412\u043e\u043b\u043a\u043e\u0432', email: 'alexey@mail.ru', level: 5, points: 1250, sub: '\u041f\u0440\u0435\u043c\u0438\u0443\u043c', regDate: '2025-03-10' },
  { id: 5, name: '\u041c\u0430\u0440\u0438\u044f \u041f\u0435\u0442\u0440\u043e\u0432\u0430', email: 'maria@gmail.com', level: 4, points: 980, sub: '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u044b\u0439', regDate: '2025-05-22' },
  { id: 6, name: '\u0421\u0435\u0440\u0433\u0435\u0439 \u0411\u0435\u043b\u043e\u0432', email: 'sergey@yandex.ru', level: 3, points: 540, sub: '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u044b\u0439', regDate: '2025-08-14' },
  { id: 7, name: '\u0418\u0440\u0438\u043d\u0430 \u0413\u0440\u0438\u0433\u043e\u0440\u044c\u0435\u0432\u0430', email: 'irina@mail.ru', level: 2, points: 430, sub: '\u0411\u0430\u0437\u043e\u0432\u044b\u0439', regDate: '2025-11-05' },
  { id: 8, name: '\u041f\u0430\u0432\u0435\u043b \u0420\u043e\u043c\u0430\u043d\u043e\u0432', email: 'pavel@gmail.com', level: 2, points: 320, sub: '\u0411\u0430\u0437\u043e\u0432\u044b\u0439', regDate: '2025-10-30' },
  { id: 9, name: '\u041d\u0430\u0442\u0430\u043b\u044c\u044f \u0424\u0451\u0434\u043e\u0440\u043e\u0432\u0430', email: 'natalia@yandex.ru', level: 2, points: 210, sub: '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u044b\u0439', regDate: '2026-01-12' },
  { id: 10, name: '\u0412\u0438\u043a\u0442\u043e\u0440 \u041b\u0435\u0431\u0435\u0434\u0435\u0432', email: 'victor@mail.ru', level: 1, points: 150, sub: '\u0411\u0430\u0437\u043e\u0432\u044b\u0439', regDate: '2026-02-18' }
];

const SAMPLE_ORDERS = [
  { id: 1001, user: '\u0410\u043d\u043d\u0430 \u041a.', product: '\u041a\u043e\u0440\u043e\u0431\u043a\u0430 \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f', sum: 4900, status: '\u0414\u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d', date: '2026-03-01' },
  { id: 1002, user: '\u0414\u043c\u0438\u0442\u0440\u0438\u0439 \u041c.', product: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 \u041f\u0440\u0435\u043c\u0438\u0443\u043c', sum: 5990, status: '\u0410\u043a\u0442\u0438\u0432\u0435\u043d', date: '2026-03-02' },
  { id: 1003, user: '\u0415\u043b\u0435\u043d\u0430 \u0421.', product: '\u0427\u0430\u0439 \u00ab\u0411\u0430\u043b\u0430\u043d\u0441\u00bb', sum: 890, status: '\u0412 \u043f\u0443\u0442\u0438', date: '2026-03-03' },
  { id: 1004, user: '\u0410\u043b\u0435\u043a\u0441\u0435\u0439 \u0412.', product: '\u041d\u0430\u0431\u043e\u0440 \u043c\u0430\u0441\u0435\u043b', sum: 2400, status: '\u0414\u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d', date: '2026-03-04' },
  { id: 1005, user: '\u041c\u0430\u0440\u0438\u044f \u041f.', product: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 \u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u0430\u044f', sum: 2990, status: '\u0410\u043a\u0442\u0438\u0432\u0435\u043d', date: '2026-03-05' }
];

export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }

  const totalUsers = SAMPLE_USERS.length;
  const activeToday = 7;
  const revenue = SAMPLE_ORDERS.reduce((s, o) => s + o.sum, 0);
  const newSignups = 3;

  const subCounts = { '\u0411\u0430\u0437\u043e\u0432\u044b\u0439': 0, '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u044b\u0439': 0, '\u041f\u0440\u0435\u043c\u0438\u0443\u043c': 0 };
  SAMPLE_USERS.forEach(u => { if (subCounts[u.sub] !== undefined) subCounts[u.sub]++; });

  let sortField = get('crmSort') || 'id';
  let sortDir = get('crmSortDir') || 'asc';
  const sorted = [...SAMPLE_USERS].sort((a, b) => {
    const va = a[sortField], vb = b[sortField];
    const cmp = typeof va === 'string' ? va.localeCompare(vb) : va - vb;
    return sortDir === 'asc' ? cmp : -cmp;
  });

  container.innerHTML = `
    <div class="crm-page">
      <h2>CRM \u041f\u0430\u043d\u0435\u043b\u044c \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u044f</h2>

      <!-- Dashboard Stats -->
      <section class="dashboard-stats">
        <div class="dash-card"><div class="dash-number">${totalUsers}</div><div class="dash-label">\u0412\u0441\u0435\u0433\u043e \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439</div></div>
        <div class="dash-card"><div class="dash-number">${activeToday}</div><div class="dash-label">\u0410\u043a\u0442\u0438\u0432\u043d\u044b \u0441\u0435\u0433\u043e\u0434\u043d\u044f</div></div>
        <div class="dash-card"><div class="dash-number">${revenue.toLocaleString()}\u20B8</div><div class="dash-label">\u0412\u044b\u0440\u0443\u0447\u043a\u0430</div></div>
        <div class="dash-card"><div class="dash-number">+${newSignups}</div><div class="dash-label">\u041d\u043e\u0432\u044b\u0445 \u0437\u0430 \u043d\u0435\u0434\u0435\u043b\u044e</div></div>
      </section>

      <!-- Users Table -->
      <section class="users-section">
        <h3>\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0438</h3>
        <div class="table-wrap">
          <table class="crm-table">
            <thead>
              <tr>
                <th data-sort="id">ID ${sortField === 'id' ? (sortDir === 'asc' ? '\u25B2' : '\u25BC') : ''}</th>
                <th data-sort="name">\u0418\u043c\u044f ${sortField === 'name' ? (sortDir === 'asc' ? '\u25B2' : '\u25BC') : ''}</th>
                <th data-sort="email">Email ${sortField === 'email' ? (sortDir === 'asc' ? '\u25B2' : '\u25BC') : ''}</th>
                <th data-sort="level">\u0423\u0440\u043e\u0432\u0435\u043d\u044c ${sortField === 'level' ? (sortDir === 'asc' ? '\u25B2' : '\u25BC') : ''}</th>
                <th data-sort="points">\u0411\u0430\u043b\u043b\u044b ${sortField === 'points' ? (sortDir === 'asc' ? '\u25B2' : '\u25BC') : ''}</th>
                <th data-sort="sub">\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 ${sortField === 'sub' ? (sortDir === 'asc' ? '\u25B2' : '\u25BC') : ''}</th>
                <th data-sort="regDate">\u0414\u0430\u0442\u0430 \u0440\u0435\u0433. ${sortField === 'regDate' ? (sortDir === 'asc' ? '\u25B2' : '\u25BC') : ''}</th>
                <th>\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044f</th>
              </tr>
            </thead>
            <tbody>
              ${sorted.map(u => `
                <tr>
                  <td>${u.id}</td>
                  <td>${u.name}</td>
                  <td>${u.email}</td>
                  <td><span class="level-pill">${u.level}</span></td>
                  <td>${u.points}</td>
                  <td><span class="sub-badge sub-${u.sub === '\u041f\u0440\u0435\u043c\u0438\u0443\u043c' ? 'premium' : u.sub === '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u044b\u0439' ? 'extended' : 'basic'}">${u.sub}</span></td>
                  <td>${u.regDate}</td>
                  <td><button class="action-sm" data-user="${u.id}">\u041f\u0440\u043e\u0441\u043c\u043e\u0442\u0440</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Orders -->
      <section class="orders-section">
        <h3>\u041f\u043e\u0441\u043b\u0435\u0434\u043d\u0438\u0435 \u0437\u0430\u043a\u0430\u0437\u044b</h3>
        <div class="table-wrap">
          <table class="crm-table">
            <thead>
              <tr><th>ID</th><th>\u041a\u043b\u0438\u0435\u043d\u0442</th><th>\u0422\u043e\u0432\u0430\u0440</th><th>\u0421\u0443\u043c\u043c\u0430</th><th>\u0421\u0442\u0430\u0442\u0443\u0441</th><th>\u0414\u0430\u0442\u0430</th></tr>
            </thead>
            <tbody>
              ${SAMPLE_ORDERS.map(o => `
                <tr>
                  <td>#${o.id}</td>
                  <td>${o.user}</td>
                  <td>${o.product}</td>
                  <td>${o.sum.toLocaleString()}\u20B8</td>
                  <td><span class="status-badge status-${o.status === '\u0414\u043e\u0441\u0442\u0430\u0432\u043b\u0435\u043d' ? 'delivered' : o.status === '\u0410\u043a\u0442\u0438\u0432\u0435\u043d' ? 'active' : 'transit'}">${o.status}</span></td>
                  <td>${o.date}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Subscriptions -->
      <section class="subs-section">
        <h3>\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0438</h3>
        <div class="subs-grid">
          ${Object.entries(subCounts).map(([name, count]) => `
            <div class="sub-stat-card">
              <div class="sub-stat-count">${count}</div>
              <div class="sub-stat-name">${name}</div>
            </div>
          `).join('')}
          <div class="sub-stat-card">
            <div class="sub-stat-count">92%</div>
            <div class="sub-stat-name">\u041f\u0440\u043e\u0434\u043b\u0435\u043d\u0438\u0435</div>
          </div>
        </div>
      </section>

      <!-- Content Management -->
      <section class="content-mgmt">
        <h3>\u0423\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u0435 \u043a\u043e\u043d\u0442\u0435\u043d\u0442\u043e\u043c</h3>
        <div class="content-links">
          <a href="#" class="content-link">\uD83E\uDDD8 \u041f\u0440\u0430\u043a\u0442\u0438\u043a\u0438 (24)</a>
          <a href="#" class="content-link">\uD83C\uDFB5 \u041c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438 (18)</a>
          <a href="#" class="content-link">\uD83D\uDCDA \u041b\u0435\u043a\u0446\u0438\u0438 (12)</a>
          <a href="#" class="content-link">\uD83D\uDCF9 \u0412\u0438\u0434\u0435\u043e (8)</a>
          <a href="#" class="content-link">\uD83C\uDF1F \u0414\u043e\u0441\u0442\u0438\u0436\u0435\u043d\u0438\u044f (12)</a>
        </div>
      </section>

      <!-- Analytics -->
      <section class="analytics-section">
        <h3>\u0410\u043d\u0430\u043b\u0438\u0442\u0438\u043a\u0430</h3>
        <div class="analytics-placeholder">
          <div class="chart-placeholder">
            <span>\uD83D\uDCCA</span>
            <p>Coming soon</p>
            <small>\u0413\u0440\u0430\u0444\u0438\u043a\u0438 \u0430\u043a\u0442\u0438\u0432\u043d\u043e\u0441\u0442\u0438, \u0434\u043e\u0445\u043e\u0434\u043e\u0432, \u0440\u043e\u0441\u0442\u0430 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u0435\u0439</small>
          </div>
          <div class="chart-placeholder">
            <span>\uD83D\uDCC8</span>
            <p>Coming soon</p>
            <small>\u0412\u043e\u0440\u043e\u043d\u043a\u0430 \u043a\u043e\u043d\u0432\u0435\u0440\u0441\u0438\u0438, \u0440\u0435\u0442\u0435\u043d\u0448\u043d, LTV</small>
          </div>
        </div>
      </section>
    </div>

    <style>
      .crm-page { max-width: 1000px; margin: 0 auto; padding: 20px; }
      .crm-page h2 { color: #e2e8f0; margin: 0 0 20px; }
      .crm-page h3 { color: #e2e8f0; margin: 0 0 12px; }

      .dashboard-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 28px; }
      .dash-card {
        background: #1e293b; border-radius: 12px; padding: 20px; text-align: center;
        border: 1px solid #334155;
      }
      .dash-number { font-size: 1.8rem; font-weight: bold; color: #7c3aed; }
      .dash-label { font-size: 0.8rem; color: #94a3b8; margin-top: 4px; }

      .users-section, .orders-section, .subs-section, .content-mgmt, .analytics-section {
        margin-bottom: 28px;
      }

      .table-wrap { overflow-x: auto; }
      .crm-table {
        width: 100%; border-collapse: collapse; background: #1e293b;
        border-radius: 12px; overflow: hidden;
      }
      .crm-table th {
        background: #0f172a; color: #94a3b8; font-size: 0.8rem; font-weight: 600;
        padding: 12px 10px; text-align: left; cursor: pointer; white-space: nowrap;
        user-select: none;
      }
      .crm-table th:hover { color: #e2e8f0; }
      .crm-table td {
        padding: 10px; color: #cbd5e1; font-size: 0.85rem;
        border-bottom: 1px solid #334155;
      }
      .crm-table tr:last-child td { border-bottom: none; }
      .crm-table tr:hover td { background: #334155; }

      .level-pill {
        display: inline-block; padding: 2px 10px; border-radius: 10px;
        background: #7c3aed22; color: #a78bfa; font-size: 0.8rem; font-weight: bold;
      }
      .sub-badge {
        display: inline-block; padding: 2px 10px; border-radius: 10px;
        font-size: 0.75rem; font-weight: 600;
      }
      .sub-basic { background: #64748b22; color: #94a3b8; }
      .sub-extended { background: #7c3aed22; color: #a78bfa; }
      .sub-premium { background: #f59e0b22; color: #fbbf24; }

      .status-badge {
        display: inline-block; padding: 2px 10px; border-radius: 10px;
        font-size: 0.75rem; font-weight: 600;
      }
      .status-delivered { background: #10b98122; color: #10b981; }
      .status-active { background: #3b82f622; color: #3b82f6; }
      .status-transit { background: #f59e0b22; color: #f59e0b; }

      .action-sm {
        padding: 4px 12px; border: 1px solid #475569; background: #0f172a;
        color: #94a3b8; border-radius: 6px; cursor: pointer; font-size: 0.75rem;
      }
      .action-sm:hover { border-color: #7c3aed; color: #e2e8f0; }

      .subs-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
      .sub-stat-card {
        background: #1e293b; border-radius: 12px; padding: 16px; text-align: center;
        border: 1px solid #334155;
      }
      .sub-stat-count { font-size: 1.6rem; font-weight: bold; color: #7c3aed; }
      .sub-stat-name { font-size: 0.8rem; color: #94a3b8; margin-top: 4px; }

      .content-links { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 10px; }
      .content-link {
        display: block; padding: 14px 16px; background: #1e293b; border-radius: 10px;
        border: 1px solid #334155; color: #cbd5e1; text-decoration: none;
        font-size: 0.9rem; transition: all 0.2s;
      }
      .content-link:hover { border-color: #7c3aed; color: #e2e8f0; transform: translateY(-2px); }

      .analytics-placeholder { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .chart-placeholder {
        background: #1e293b; border-radius: 12px; padding: 40px; text-align: center;
        border: 2px dashed #334155;
      }
      .chart-placeholder span { font-size: 3rem; }
      .chart-placeholder p { color: #64748b; margin: 8px 0 4px; font-size: 1.1rem; }
      .chart-placeholder small { color: #475569; font-size: 0.8rem; }

      @media (max-width: 700px) {
        .dashboard-stats { grid-template-columns: repeat(2, 1fr); }
        .subs-grid { grid-template-columns: repeat(2, 1fr); }
        .analytics-placeholder { grid-template-columns: 1fr; }
      }
    </style>
  `;

  // Sortable table headers
  container.querySelectorAll('.crm-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const field = th.dataset.sort;
      if (sortField === field) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortField = field;
        sortDir = 'asc';
      }
      set('crmSort', sortField);
      set('crmSortDir', sortDir);
      render(container);
    });
  });

  // User view buttons
  container.querySelectorAll('.action-sm').forEach(btn => {
    btn.addEventListener('click', () => {
      const user = SAMPLE_USERS.find(u => u.id === parseInt(btn.dataset.user));
      if (user) {
        alert(
          '\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c: ' + user.name + '\n' +
          'Email: ' + user.email + '\n' +
          '\u0423\u0440\u043e\u0432\u0435\u043d\u044c: ' + user.level + '\n' +
          '\u0411\u0430\u043b\u043b\u044b: ' + user.points + '\n' +
          '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430: ' + user.sub + '\n' +
          '\u0420\u0435\u0433\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044f: ' + user.regDate
        );
      }
    });
  });
}
