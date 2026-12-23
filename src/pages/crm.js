import { get, set } from '../data/store.js';
import { isAuthenticated } from '../data/auth.js';
import { LEVEL_1, LEVEL_2, LEVEL_3, TRIGGER_MEDITATIONS, determineSegment, SEGMENT_NAMES, SEGMENT_COLORS, ALL_PRACTICES } from '../data/practices.js';
import * as XLSX from 'xlsx';

// ── Excel Export ──
function downloadXlsx(sheets, filename) {
  const wb = XLSX.utils.book_new();
  for (const { name, data } of sheets) {
    const ws = XLSX.utils.aoa_to_sheet(data);
    const colWidths = data[0].map((_, ci) => {
      let max = 10;
      for (const row of data) { const v = String(row[ci] ?? ''); if (v.length > max) max = v.length; }
      return { wch: Math.min(max + 2, 40) };
    });
    ws['!cols'] = colWidths;
    XLSX.utils.book_append_sheet(wb, ws, name.substring(0, 31));
  }
  XLSX.writeFile(wb, filename);
}

// ── Date filter helpers ──
function formatPeriod(from, to) {
  const parts = [];
  if (from) parts.push(`с ${from}`);
  if (to) parts.push(`по ${to}`);
  return parts.length ? parts.join(' ') : 'Все даты';
}

function filterByPeriod(list, from, to, includeNoDate) {
  if (!from && !to) return list;
  return list.filter(s => {
    if (!s.joinDate) return includeNoDate;
    const d = s.joinDate;
    if (from && d < from) return false;
    if (to && d > to) return false;
    return true;
  });
}

function showExportModal(exportType) {
  const existing = document.getElementById('exportModal');
  if (existing) existing.remove();

  const hasAnyDates = students().some(s => s.joinDate);
  const labels = { students: 'Список учеников', dashboard: 'Статистика + рейтинг', practices: 'Практики учеников' };

  const modal = document.createElement('div');
  modal.id = 'exportModal';
  modal.className = 'export-modal-overlay';
  modal.innerHTML = `
    <div class="export-modal">
      <div class="export-modal-header">
        <h3>📥 ${labels[exportType] || 'Выгрузка'}</h3>
        <button class="export-modal-close" id="exportModalClose">✕</button>
      </div>
      <div class="export-modal-body">
        <div class="export-period-row">
          <label>Период отчёта:</label>
          <div class="export-period-preset">
            <button class="period-btn active" data-period="all">Всё время</button>
            <button class="period-btn" data-period="month">Месяц</button>
            <button class="period-btn" data-period="quarter">Квартал</button>
            <button class="period-btn" data-period="year">Год</button>
            <button class="period-btn" data-period="custom">Свой</button>
          </div>
        </div>
        <div class="export-date-row" id="exportDateRow" style="display:none">
          <div class="export-date-field">
            <label>С:</label>
            <input type="date" id="exportFrom" />
          </div>
          <div class="export-date-field">
            <label>По:</label>
            <input type="date" id="exportTo" />
          </div>
        </div>
        <div class="export-nodate-row">
          <label><input type="checkbox" id="exportIncludeNoDate" checked /> Включить учеников без даты${hasAnyDates ? '' : ' (даты не заполнены — будут все)'}</label>
        </div>
        <div class="export-preview" id="exportPreview">Будет выгружено: <strong>${students().length}</strong> учеников</div>
      </div>
      <div class="export-modal-footer">
        <button class="export-modal-cancel" id="exportModalCancel">Отмена</button>
        <button class="export-modal-go" id="exportModalGo">Выгрузить .xlsx</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const fromEl = modal.querySelector('#exportFrom');
  const toEl = modal.querySelector('#exportTo');
  const dateRow = modal.querySelector('#exportDateRow');
  const noDateEl = modal.querySelector('#exportIncludeNoDate');
  const preview = modal.querySelector('#exportPreview');

  function updatePreview() {
    const filtered = filterByPeriod(students(), fromEl.value, toEl.value, noDateEl.checked);
    preview.innerHTML = `Будет выгружено: <strong>${filtered.length}</strong> учеников`;
  }

  function setPeriod(p) {
    const today = new Date();
    const fmt = d => d.toISOString().slice(0, 10);
    if (p === 'all') {
      fromEl.value = ''; toEl.value = '';
      dateRow.style.display = 'none';
    } else if (p === 'month') {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      fromEl.value = fmt(start); toEl.value = fmt(today);
      dateRow.style.display = 'flex';
    } else if (p === 'quarter') {
      const qm = Math.floor(today.getMonth() / 3) * 3;
      const start = new Date(today.getFullYear(), qm, 1);
      fromEl.value = fmt(start); toEl.value = fmt(today);
      dateRow.style.display = 'flex';
    } else if (p === 'year') {
      const start = new Date(today.getFullYear(), 0, 1);
      fromEl.value = fmt(start); toEl.value = fmt(today);
      dateRow.style.display = 'flex';
    } else {
      dateRow.style.display = 'flex';
    }
    updatePreview();
  }

  modal.querySelectorAll('.period-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modal.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      setPeriod(btn.dataset.period);
    });
  });

  fromEl.addEventListener('change', updatePreview);
  toEl.addEventListener('change', updatePreview);
  noDateEl.addEventListener('change', updatePreview);

  const close = () => modal.remove();
  modal.querySelector('#exportModalClose').addEventListener('click', close);
  modal.querySelector('#exportModalCancel').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });

  modal.querySelector('#exportModalGo').addEventListener('click', () => {
    const from = fromEl.value;
    const to = toEl.value;
    const includeNoDate = noDateEl.checked;
    const period = formatPeriod(from, to);
    close();
    if (exportType === 'students') exportStudents(from, to, includeNoDate, period);
    else if (exportType === 'dashboard') exportDashboard(from, to, includeNoDate, period);
    else if (exportType === 'practices') exportPractices(from, to, includeNoDate, period);
  });
}

function exportStudents(from, to, includeNoDate, period) {
  const all = filterByPeriod(students(), from, to, includeNoDate);
  const header = ['#', 'Имя', 'Сегмент', 'Дата', 'Йога Цигун', 'Вебинаров', 'Ретритов', 'Всего', 'Активность', 'Запрос', 'Цели', 'Проблемы', 'Барьеры', 'Желаемые результаты', 'Индивидуальные особенности'];
  const rows = all
    .sort((a, b) => ((b.weeks||0)+(b.webinars||0)+(b.retreats||0)) - ((a.weeks||0)+(a.webinars||0)+(a.retreats||0)))
    .map((s, i) => {
      const total = (s.weeks||0) + (s.webinars||0) + (s.retreats||0);
      return [i+1, s.name, SEGMENT_NAMES[segmentOf(s)], s.joinDate||'—', s.weeks||0, s.webinars||0, s.retreats||0, total, activityLevel(s).label, s.initialRequest||'', s.currentGoals||'', s.problems||'', s.barriers||'', s.desiredResults||'', s.individualNotes||''];
    });
  const title = [['CRM Школа КосмоЙоги — Ученики'], [`Период: ${period}`, `Дата выгрузки: ${new Date().toLocaleDateString('ru-RU')}`], []];
  downloadXlsx([{ name: 'Ученики', data: [...title, header, ...rows] }], `CRM_Ученики_${period.replace(/\s/g,'_')}.xlsx`);
}

function exportDashboard(from, to, includeNoDate, period) {
  const all = filterByPeriod(students(), from, to, includeNoDate);
  const seg1 = all.filter(s => segmentOf(s) === 1);
  const seg2 = all.filter(s => segmentOf(s) === 2);
  const seg3 = all.filter(s => segmentOf(s) === 3);
  const totalW = all.reduce((s, st) => s + (st.weeks||0), 0);
  const totalWb = all.reduce((s, st) => s + (st.webinars||0), 0);
  const totalR = all.reduce((s, st) => s + (st.retreats||0), 0);

  const stats = [
    ['CRM Школа КосмоЙоги — Статистика'],
    [`Период: ${period}`, `Дата выгрузки: ${new Date().toLocaleDateString('ru-RU')}`],
    [],
    ['Показатель', 'Значение'],
    ['Всего учеников', all.length],
    ['Йога Цигун (посещено)', totalW],
    ['Вебинаров', totalWb],
    ['Ретритов', totalR],
    [''],
    ['Сегментация'],
    ['До Мастера', seg1.length],
    ['Мастер→Магистр', seg2.length],
    ['Магистр+', seg3.length],
    [''],
    ['Активность'],
    ['Высокая', all.filter(s => activityLevel(s).score === 3).length],
    ['Средняя', all.filter(s => activityLevel(s).score === 2).length],
    ['Низкая', all.filter(s => activityLevel(s).score === 1).length],
    ['Новичок', all.filter(s => activityLevel(s).score === 0).length],
  ];

  const top = [['#', 'Имя', 'Йога Цигун', 'Вебинаров', 'Ретритов', 'Всего', 'Активность']];
  all.sort((a, b) => ((b.weeks||0)+(b.webinars||0)+(b.retreats||0)) - ((a.weeks||0)+(a.webinars||0)+(a.retreats||0)))
    .forEach((s, i) => {
      const total = (s.weeks||0)+(s.webinars||0)+(s.retreats||0);
      top.push([i+1, s.name, s.weeks||0, s.webinars||0, s.retreats||0, total, activityLevel(s).label]);
    });

  downloadXlsx([
    { name: 'Сводка', data: stats },
    { name: 'Рейтинг', data: top },
  ], `CRM_Статистика_${period.replace(/\s/g,'_')}.xlsx`);
}

function exportPractices(from, to, includeNoDate, period) {
  const all = filterByPeriod(students(), from, to, includeNoDate).filter(s => (s.practices||[]).length > 0);
  if (all.length === 0) {
    const data = [['CRM Школа КосмоЙоги — Практики'], [`Период: ${period}`], [], ['Имя', 'Практики'], ['Нет данных о практиках учеников', '']];
    downloadXlsx([{ name: 'Практики', data }], `CRM_Практики_${period.replace(/\s/g,'_')}.xlsx`);
    return;
  }
  const allPractices = [...LEVEL_1, ...LEVEL_2, ...LEVEL_3, ...TRIGGER_MEDITATIONS];
  const title = [['CRM Школа КосмоЙоги — Практики'], [`Период: ${period}`, `Дата выгрузки: ${new Date().toLocaleDateString('ru-RU')}`], []];
  const header = ['Имя', 'Сегмент', ...allPractices];
  const rows = all.map(s => {
    const pracs = s.practices || [];
    return [s.name, SEGMENT_NAMES[segmentOf(s)], ...allPractices.map(p => pracs.includes(p) ? '✓' : '')];
  });
  downloadXlsx([{ name: 'Практики', data: [...title, header, ...rows] }], `CRM_Практики_${period.replace(/\s/g,'_')}.xlsx`);
}

// ── State ──
let tab = 'dashboard';
let search = '';
let segFilter = 'all';
let selectedId = null;
let practiceTab = null;

// ── Data helpers ──
function students() { return get('crm_students') || []; }
function save(list) { set('crm_students', list); }

function activityLevel(s) {
  const total = (s.weeks || 0) + (s.webinars || 0) + (s.retreats || 0);
  if (total >= 50) return { label: 'Высокая', cls: 'act-high', score: 3 };
  if (total >= 20) return { label: 'Средняя', cls: 'act-mid', score: 2 };
  if (total >= 5)  return { label: 'Низкая', cls: 'act-low', score: 1 };
  return { label: 'Новичок', cls: 'act-new', score: 0 };
}

function segmentOf(s) { return determineSegment(s.practices || []); }

// ── Seed initial data if empty ──
function seedIfEmpty() {
  if (students().length > 0) return;
  const raw = SEED_DATA.split('\n').filter(Boolean);
  const list = raw.map((line, i) => {
    const [name, w, wb, rt] = line.split('|');
    return {
      id: 's_' + (i + 1),
      name: name.trim(),
      weeks: +w, webinars: +wb, retreats: +rt,
      practices: [], joinDate: '', initialRequest: '',
      currentGoals: '', problems: '', barriers: '',
      desiredResults: '', individualNotes: '',
      stateHistory: [],
    };
  });
  save(list);
}

// ── SVG Charts ──
function donutChart(segments, size = 160) {
  const total = segments.reduce((s, d) => s + d.value, 0) || 1;
  let cum = 0;
  const r = 60, cx = 80, cy = 80;
  const paths = segments.map(d => {
    const start = cum / total * 2 * Math.PI - Math.PI / 2;
    cum += d.value;
    const end = cum / total * 2 * Math.PI - Math.PI / 2;
    const large = d.value / total > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
    return `<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2} Z" fill="${d.color}" opacity="0.85"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${paths}
    <circle cx="${cx}" cy="${cy}" r="38" fill="var(--bg-secondary)"/>
    <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="var(--text-primary)" font-size="22" font-weight="bold">${total}</text>
    <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="var(--text-secondary)" font-size="10">учеников</text>
  </svg>`;
}

function barChart(data, maxH = 100) {
  const max = Math.max(...data.map(d => d.value), 1);
  const w = 36, gap = 8;
  const totalW = data.length * (w + gap);
  const bars = data.map((d, i) => {
    const h = (d.value / max) * maxH;
    const x = i * (w + gap);
    return `<rect x="${x}" y="${maxH - h}" width="${w}" height="${h}" rx="4" fill="${d.color}" opacity="0.85"/>
      <text x="${x + w / 2}" y="${maxH + 16}" text-anchor="middle" fill="var(--text-secondary)" font-size="10">${d.label}</text>
      <text x="${x + w / 2}" y="${maxH - h - 6}" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="bold">${d.value}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${totalW} ${maxH + 24}" width="100%" height="${maxH + 30}" preserveAspectRatio="xMidYMid meet">${bars}</svg>`;
}

// ── Render ──
export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }
  seedIfEmpty();
  const all = students();
  const seg1 = all.filter(s => segmentOf(s) === 1);
  const seg2 = all.filter(s => segmentOf(s) === 2);
  const seg3 = all.filter(s => segmentOf(s) === 3);

  const actHigh = all.filter(s => activityLevel(s).score === 3).length;
  const actMid = all.filter(s => activityLevel(s).score === 2).length;
  const actLow = all.filter(s => activityLevel(s).score === 1).length;
  const actNew = all.filter(s => activityLevel(s).score === 0).length;

  container.innerHTML = `
    <div class="crm">
      <div class="crm-header">
        <h2>CRM Школа КосмоЙога</h2>
        <div class="crm-tabs">
          <button class="crm-tab ${tab === 'dashboard' ? 'active' : ''}" data-tab="dashboard">Дашборд</button>
          <button class="crm-tab ${tab === 'students' ? 'active' : ''}" data-tab="students">Ученики (${all.length})</button>
          <button class="crm-tab ${tab === 'add' ? 'active' : ''}" data-tab="add">+ Добавить</button>
          <button class="crm-tab ${tab === 'practices' ? 'active' : ''}" data-tab="practices">Практики</button>
          <div class="export-wrap">
            <button class="crm-tab export-btn" id="exportToggle">📥 Выгрузить</button>
            <div class="export-menu" id="exportMenu">
              <button class="export-item" data-export="students">Список учеников</button>
              <button class="export-item" data-export="dashboard">Статистика + рейтинг</button>
              <button class="export-item" data-export="practices">Практики учеников</button>
            </div>
          </div>
        </div>
      </div>

      <div class="crm-body" id="crmBody"></div>
    </div>
    ${CRM_STYLES}
  `;

  const body = container.querySelector('#crmBody');

  if (tab === 'dashboard') renderDashboard(body, all, seg1, seg2, seg3, actHigh, actMid, actLow, actNew);
  else if (tab === 'students') renderStudents(body, all);
  else if (tab === 'add') renderAddForm(body, container);
  else if (tab === 'practices') renderPractices(body);

  container.querySelectorAll('.crm-tab[data-tab]').forEach(b => {
    b.addEventListener('click', () => { tab = b.dataset.tab; selectedId = null; render(container); });
  });

  // Export dropdown
  const exportToggle = container.querySelector('#exportToggle');
  const exportMenu = container.querySelector('#exportMenu');
  if (exportToggle && exportMenu) {
    exportToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      exportMenu.classList.toggle('open');
    });
    document.addEventListener('click', () => exportMenu.classList.remove('open'), { once: true });
    exportMenu.querySelectorAll('.export-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        exportMenu.classList.remove('open');
        showExportModal(btn.dataset.export);
      });
    });
  }
}

function renderDashboard(body, all, seg1, seg2, seg3, actHigh, actMid, actLow, actNew) {
  const totalWeeks = all.reduce((s, st) => s + (st.weeks || 0), 0);
  const totalWeb = all.reduce((s, st) => s + (st.webinars || 0), 0);
  const totalRet = all.reduce((s, st) => s + (st.retreats || 0), 0);

  body.innerHTML = `
    <div class="dash-row">
      <div class="dash-card stat-card">
        <div class="stat-num">${all.length}</div><div class="stat-lbl">Всего учеников</div>
      </div>
      <div class="dash-card stat-card">
        <div class="stat-num">${totalWeeks}</div><div class="stat-lbl">Йога Цигун</div>
      </div>
      <div class="dash-card stat-card">
        <div class="stat-num">${totalWeb}</div><div class="stat-lbl">Вебинаров</div>
      </div>
      <div class="dash-card stat-card">
        <div class="stat-num">${totalRet}</div><div class="stat-lbl">Ретритов</div>
      </div>
    </div>

    <div class="dash-row charts-row">
      <div class="dash-card chart-card">
        <h3>Сегментация</h3>
        <div class="chart-wrap">
          ${donutChart([
            { value: seg1.length, color: SEGMENT_COLORS[1] },
            { value: seg2.length, color: SEGMENT_COLORS[2] },
            { value: seg3.length, color: SEGMENT_COLORS[3] },
          ])}
          <div class="legend">
            <div class="legend-item"><span class="dot" style="background:${SEGMENT_COLORS[1]}"></span>До Мастера (${seg1.length})</div>
            <div class="legend-item"><span class="dot" style="background:${SEGMENT_COLORS[2]}"></span>Мастер→Магистр (${seg2.length})</div>
            <div class="legend-item"><span class="dot" style="background:${SEGMENT_COLORS[3]}"></span>Магистр+ (${seg3.length})</div>
          </div>
        </div>
      </div>

      <div class="dash-card chart-card">
        <h3>Активность учеников</h3>
        <div class="chart-wrap">
          ${barChart([
            { value: actHigh, color: '#10b981', label: 'Высокая' },
            { value: actMid,  color: '#7c3aed', label: 'Средняя' },
            { value: actLow,  color: '#f59e0b', label: 'Низкая' },
            { value: actNew,  color: '#64748b', label: 'Новички' },
          ])}
        </div>
      </div>
    </div>

    <div class="dash-row charts-row">
      <div class="dash-card chart-card wide">
        <h3>Участие: йога цигун / вебинары / ретриты</h3>
        <div class="chart-wrap">
          ${barChart([
            { value: totalWeeks, color: '#06b6d4', label: 'Йога Цигун' },
            { value: totalWeb,   color: '#7c3aed', label: 'Вебинары' },
            { value: totalRet,   color: '#f59e0b', label: 'Ретриты' },
          ])}
        </div>
      </div>
    </div>

    <div class="dash-card">
      <h3>Топ-10 активных учеников</h3>
      <div class="table-wrap">
        <table class="crm-tbl">
          <thead><tr><th>#</th><th>Имя</th><th>Йога Цигун</th><th>Вебинаров</th><th>Ретритов</th><th>Всего</th><th>Активность</th></tr></thead>
          <tbody>
            ${all.sort((a, b) => ((b.weeks||0)+(b.webinars||0)+(b.retreats||0)) - ((a.weeks||0)+(a.webinars||0)+(a.retreats||0)))
              .slice(0, 10).map((s, i) => {
              const act = activityLevel(s);
              const total = (s.weeks||0)+(s.webinars||0)+(s.retreats||0);
              return `<tr><td>${i+1}</td><td>${s.name}</td><td>${s.weeks||0}</td><td>${s.webinars||0}</td><td>${s.retreats||0}</td><td><b>${total}</b></td><td><span class="badge ${act.cls}">${act.label}</span></td></tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStudents(body, all) {
  const filtered = all.filter(s => {
    if (search && !s.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (segFilter !== 'all' && segmentOf(s) !== +segFilter) return false;
    return true;
  }).sort((a, b) => ((b.weeks||0)+(b.webinars||0)+(b.retreats||0)) - ((a.weeks||0)+(a.webinars||0)+(a.retreats||0)));

  const selected = selectedId ? all.find(s => s.id === selectedId) : null;

  body.innerHTML = `
    <div class="filters-row">
      <input type="text" class="crm-search" placeholder="Поиск по имени..." value="${search}" id="crmSearch">
      <div class="seg-filters">
        <button class="seg-btn ${segFilter==='all'?'active':''}" data-seg="all">Все</button>
        <button class="seg-btn ${segFilter==='1'?'active':''}" data-seg="1" style="--sc:${SEGMENT_COLORS[1]}">До Мастера</button>
        <button class="seg-btn ${segFilter==='2'?'active':''}" data-seg="2" style="--sc:${SEGMENT_COLORS[2]}">Мастер→Магистр</button>
        <button class="seg-btn ${segFilter==='3'?'active':''}" data-seg="3" style="--sc:${SEGMENT_COLORS[3]}">Магистр+</button>
      </div>
      <span class="count-badge">${filtered.length} из ${all.length}</span>
    </div>

    <div class="students-layout">
      <div class="students-list">
        <table class="crm-tbl">
          <thead><tr><th>Имя</th><th>Сегмент</th><th>Всего</th><th>Активность</th></tr></thead>
          <tbody>
            ${filtered.map(s => {
              const seg = segmentOf(s);
              const act = activityLevel(s);
              const total = (s.weeks||0)+(s.webinars||0)+(s.retreats||0);
              return `<tr class="student-row ${selectedId === s.id ? 'selected' : ''}" data-id="${s.id}">
                <td>${s.name}</td>
                <td><span class="seg-pill" style="background:${SEGMENT_COLORS[seg]}22;color:${SEGMENT_COLORS[seg]}">${SEGMENT_NAMES[seg]}</span></td>
                <td>${total}</td>
                <td><span class="badge ${act.cls}">${act.label}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>

      ${selected ? renderCard(selected) : '<div class="card-placeholder">Выберите ученика для просмотра карточки</div>'}
    </div>
  `;

  body.querySelector('#crmSearch').addEventListener('input', e => {
    search = e.target.value; renderStudents(body, all);
  });
  body.querySelectorAll('.seg-btn').forEach(b => {
    b.addEventListener('click', () => { segFilter = b.dataset.seg; renderStudents(body, all); });
  });
  body.querySelectorAll('.student-row').forEach(r => {
    r.addEventListener('click', () => { selectedId = r.dataset.id; renderStudents(body, all); });
  });

  // Card save handler
  const saveBtn = body.querySelector('#saveCard');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      const list = students();
      const idx = list.findIndex(s => s.id === selectedId);
      if (idx < 0) return;
      list[idx].initialRequest = body.querySelector('#fldRequest')?.value || '';
      list[idx].currentGoals = body.querySelector('#fldGoals')?.value || '';
      list[idx].problems = body.querySelector('#fldProblems')?.value || '';
      list[idx].barriers = body.querySelector('#fldBarriers')?.value || '';
      list[idx].desiredResults = body.querySelector('#fldResults')?.value || '';
      list[idx].individualNotes = body.querySelector('#fldNotes')?.value || '';
      save(list);
      const btn = body.querySelector('#saveCard');
      btn.textContent = 'Сохранено ✓';
      setTimeout(() => { btn.textContent = 'Сохранить'; }, 1500);
    });
  }

  // Practice toggle handler
  body.querySelectorAll('.practice-check').forEach(cb => {
    cb.addEventListener('change', () => {
      const list = students();
      const idx = list.findIndex(s => s.id === selectedId);
      if (idx < 0) return;
      if (!list[idx].practices) list[idx].practices = [];
      if (cb.checked) {
        if (!list[idx].practices.includes(cb.value)) list[idx].practices.push(cb.value);
      } else {
        list[idx].practices = list[idx].practices.filter(p => p !== cb.value);
      }
      save(list);
      renderStudents(body, all.map((s, i) => i === idx ? list[idx] : s));
    });
  });

  // Practice tab switching
  body.querySelectorAll('.prac-tab').forEach(b => {
    b.addEventListener('click', () => { practiceTab = +b.dataset.plvl; renderStudents(body, all); });
  });
}

function renderCard(s) {
  const seg = segmentOf(s);
  const act = activityLevel(s);
  const total = (s.weeks||0)+(s.webinars||0)+(s.retreats||0);
  const prac = s.practices || [];

  return `
    <div class="student-card">
      <div class="card-head">
        <h3>${s.name}</h3>
        <span class="seg-pill" style="background:${SEGMENT_COLORS[seg]}22;color:${SEGMENT_COLORS[seg]}">${SEGMENT_NAMES[seg]}</span>
      </div>

      <div class="card-stats">
        <div class="mini-stat"><span>${s.weeks||0}</span><small>йога цигун</small></div>
        <div class="mini-stat"><span>${s.webinars||0}</span><small>вебинаров</small></div>
        <div class="mini-stat"><span>${s.retreats||0}</span><small>ретритов</small></div>
        <div class="mini-stat"><span>${total}</span><small>всего</small></div>
      </div>

      <div class="card-bar">
        <div class="bar-fill" style="width:${Math.min(total / 73 * 100, 100)}%;background:${SEGMENT_COLORS[seg]}"></div>
      </div>
      <div class="bar-label"><span class="badge ${act.cls}">${act.label}</span></div>

      <div class="card-section">
        <h4>Индивидуальная карта</h4>
        <label>Запрос при входе</label>
        <textarea id="fldRequest" rows="2">${s.initialRequest || ''}</textarea>
        <label>Цели и задачи</label>
        <textarea id="fldGoals" rows="2">${s.currentGoals || ''}</textarea>
        <label>Проблемы и сложности</label>
        <textarea id="fldProblems" rows="2">${s.problems || ''}</textarea>
        <label>Барьеры</label>
        <textarea id="fldBarriers" rows="2">${s.barriers || ''}</textarea>
        <label>Желаемые результаты</label>
        <textarea id="fldResults" rows="2">${s.desiredResults || ''}</textarea>
        <label>Индивидуальные особенности</label>
        <textarea id="fldNotes" rows="2">${s.individualNotes || ''}</textarea>
        <button class="btn-save" id="saveCard">Сохранить</button>
      </div>

      <div class="card-section">
        <h4>Пройденные практики (${prac.length})</h4>
        <div class="prac-tabs">
          ${ALL_PRACTICES.map(g => `<button class="prac-tab ${practiceTab === g.level ? 'active' : ''}" data-plvl="${g.level}">${g.name} (${g.items.filter(p => prac.includes(p)).length}/${g.items.length})</button>`).join('')}
        </div>
        <div class="prac-list">
          ${(practiceTab !== null ? ALL_PRACTICES.find(g => g.level === practiceTab) : ALL_PRACTICES[0])?.items.map(p =>
            `<label class="prac-item"><input type="checkbox" class="practice-check" value="${p}" ${prac.includes(p) ? 'checked' : ''}> ${p}</label>`
          ).join('') || ''}
        </div>
      </div>
    </div>
  `;
}

function renderAddForm(body, container) {
  body.innerHTML = `
    <div class="add-form">
      <h3>Добавить ученика</h3>
      <label>ФИО *</label>
      <input type="text" id="addName" placeholder="Имя Фамилия" required>
      <label>Дата прихода</label>
      <input type="date" id="addDate">
      <label>Запрос при входе</label>
      <textarea id="addRequest" rows="3" placeholder="С каким запросом пришёл человек..."></textarea>
      <label>Цели</label>
      <textarea id="addGoals" rows="2" placeholder="Какие задачи хочет решить..."></textarea>
      <button class="btn-save" id="addBtn">Добавить</button>
    </div>
  `;
  body.querySelector('#addBtn').addEventListener('click', () => {
    const name = body.querySelector('#addName').value.trim();
    if (!name) return;
    const list = students();
    list.push({
      id: 's_' + Date.now(),
      name,
      weeks: 0, webinars: 0, retreats: 0,
      practices: [],
      joinDate: body.querySelector('#addDate').value || '',
      initialRequest: body.querySelector('#addRequest').value || '',
      currentGoals: body.querySelector('#addGoals').value || '',
      problems: '', barriers: '', desiredResults: '', individualNotes: '',
      stateHistory: [],
    });
    save(list);
    tab = 'students';
    render(container);
  });
}

function renderPractices(body) {
  body.innerHTML = `
    <div class="practices-overview">
      <h3>Система практик и уровней</h3>
      <div class="levels-grid">
        ${ALL_PRACTICES.map(g => {
          const color = g.level === 0 ? '#ec4899' : SEGMENT_COLORS[g.level] || '#64748b';
          return `
            <div class="level-card" style="border-color:${color}40">
              <div class="level-head" style="color:${color}">
                <span class="level-dot" style="background:${color}"></span>
                ${g.name}
                <span class="level-count">${g.items.length}</span>
              </div>
              <div class="level-items">
                ${g.items.map(p => `<span class="prac-pill">${p}</span>`).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

// ── Seed data (top 150 real students from xlsx) ──
const SEED_DATA = `Тамара Хабирянова|55|12|8
Женя Калинина|55|13|7
Наталья Мухина|53|12|8
Алла Покоякова|53|12|8
Дима Молчанов|53|12|8
Жулдыз Шарипова|53|12|8
Эдуард Золотухин|53|12|8
Ксюша Дворникова|53|12|8
Катя Бурая|53|12|8
Катя Горбенко|53|12|7
Катя Дворникова|52|12|8
Оля Дмитриева|52|12|8
Денис Личман|52|12|8
Саша Мухин|52|12|8
Наталья Малышева|52|12|7
Анна Низовцева|52|12|7
Света Белова|51|12|8
Петр Юркевич|51|11|8
Ира Долотко|50|12|8
Таня Лазукина|53|12|4
Василий Землянкин|50|12|7
Вера Махаева|51|12|5
Юля Хамрай|48|12|8
Лена Гжибовская|53|12|2
Саша Жук|51|12|4
Лена Колесникова|52|12|2
Оксана Петухова|50|12|4
Люба Абразей|52|12|2
Таня Малова|51|11|3
Лена Новикова|45|12|8
Виктория Рослякова|52|12|1
Оля Ортнер|50|11|4
Настя Керова|50|12|2
Вера Старикова|50|12|2
Лидия Глазкова|51|10|2
Олег Дробенко|50|12|1
Таня Дробенко|50|12|1
Денис Ерасов|50|12|1
Наталья Гуденко|50|12|1
Валерия Лоренс|51|7|4
Люда Кудряшова|50|12|0
Максим Лещенко|50|12|0
Оля Доминова|50|12|0
Лена Ушакова|46|11|4
Сергей Цыганков|53|0|7
Ира Коробко|48|12|0
Сергей Рудычев|48|12|0
Люда Бирюля|50|10|0
Александр Гребенев|48|10|2
Аня Тарасова|47|12|1
Евгений Олейников|46|11|2
Лена Галкина|47|11|1
Кристина Калюжа|47|11|1
Света Шкюдитис|50|9|0
Света Иванова|47|10|1
Армаан Граф|51|5|2
Лусине Граф|51|5|2
Наталья Кулешова|44|12|1
Люда Сидоренко|45|12|0
Наталья Быстрова|43|12|2
Аня Кипина|47|9|0
Алексей Дорн|42|12|1
Евгений Сердюков|51|3|1
Ира Фадеева|49|6|0
Наталья Яковлева|43|12|0
Вика Шиян|42|10|3
Таня Ракинова|37|9|8
Диана Петухова|37|11|6
Марина Чернова|42|10|2
Света Кеба|44|7|3
Алена Чернова|42|10|1
Яна Ходанецкая|42|7|3
Юра Фролов|38|12|2
Наталья Грошева|46|6|0
Люба Зайцева|43|8|1
Паша Емельянов|48|3|0
Марина Каркавцева|47|4|0
Юля Никитюк|41|9|0
Таня Яковлева|41|9|0
Люба Лупешко|47|2|0
Лилия Тимофеева|32|12|4
Лена Владимировна|39|8|1
Галина Генадьевна|47|0|0
Таня Юдина|40|5|1
Альфред Якупов|39|4|3
Жамантаева Шолпан|42|2|0
Лидия Павленко|31|12|0
Вика Лашкарава|39|3|1
Лена Кудеярова|36|6|1
Лена Сафонова|35|5|3
Саша Личман|28|7|8
Юля Щегольская|26|12|3
Люда Ивлиева|26|12|3
Нейля Айметова|35|3|0
Ната Жук|29|7|2
Радослава Йовчева|33|5|0
Настя Холмова|31|7|0
Андрей Яценко|34|1|2
Степа Фомичев|26|11|0
Добромира Полименова|31|5|1
Юля Кононова|29|7|0
Ира Кошкина|26|9|0
Павлина Шевченко|29|6|0
Лидия Чукина|23|9|2
Лена Коносевич|21|12|0
Денис Трофимович|25|5|3
Света Кириченко|21|11|1
Кирилл Кустов|22|11|0
Марина Трубникова|18|12|2
Инна Дергачева|17|9|5
Александра Личман|26|5|0
Драгана Чакыч|20|7|4
Ира Рохоева|29|2|0
Таня Назаренко|31|0|0
Люда Гапичева|31|0|0
Оксана Сажина|26|3|1
Алексей Матренников|25|3|2
Тиит Луигас|28|1|0
Лена Камардина|16|11|2
Вера Кудрина|24|4|1
Арайлым Шарипова|22|3|4
Ната Муляр|22|5|2
Ира Михайлова|25|4|0
Юля Казакова|28|0|1
Александр Репкин|10|12|7
Анна Понамарева|26|2|0
Анна Дубкова|25|1|0
Настя Долгополова|11|10|5
Александр Григорьев|14|12|0
Марина Кузнецова|24|1|1
Света Яшина|5|12|8
Таня Грасмик|19|4|1
Лена Косовская|13|4|7
Оля Хмель|12|11|0
Юля Конова|19|4|0
Добромира|16|4|3
Габриэлла Лука|22|0|0
Света Ефимова|20|2|0
Олег Цыгаркин|21|0|0
Даша Чукина|19|1|1
Таня Коробейникова|16|5|0
Вадим Трохов|14|6|0
Лена Шабарина|11|8|0
Оксана Савельева|15|4|0
Ира Щаникова|12|5|2
Люда Батурко|13|4|2
Астриде Скулме|12|6|0
Евгения Савина|8|10|0
Алексис|5|10|3
Надя Тен|5|10|3
Люба Алексеева|11|4|2
Айнура Шарипова|3|8|6
Таня Ежикеева|13|3|0
Алексей Срибный|7|9|0
Юля Бычкова|16|0|0
Ира Пустоселова|11|4|0
Арай Шарипова|11|3|1
Лена Волкова|14|0|1
Валя Зирбернагель|2|12|1
Алла Сосновских|7|7|0
Света Даниелян|13|1|0
Мария Харитонова|14|0|0
Андрей Леонидов|7|6|1
Анна Стрелецка|13|1|0
Эдуард Никитсин|1|11|2
Настя Цимбал|1|11|2
Света Дмитриева|3|10|0
Лена Кашина|10|2|1
Антон Переладов|8|5|0
Лилия Полякова|7|5|1
Оля Морозова|12|0|0
Настя Матвеева|9|2|0
Лена Дубровина|11|0|0
Нина Подлипняк|8|3|0
Оля Максимова|6|5|0
Катя Яцура|8|3|0
Таня Токарева|8|3|0
Лена Охотникова|0|11|0
Ира Гурина|9|1|0
Алена Сивова|10|0|0
Таня Рубанкова|7|3|0
Алина Абсултанова|8|1|1
Дмитрий Броди|8|1|1
Елени Монокроусси|0|10|0
Наиль Зинатуллин|9|0|0
Оля Антонова|7|2|0
Шабалина Оксана|7|2|0
Ира Сорока|0|8|1
Ева|2|0|7
Путимир|3|0|6
Таня Камнева|5|3|0
Шолпан Жамантаева|8|0|0
Наталья Купцова|6|2|0
Валя Перепускова|6|2|0
Ира Даутова|4|4|0
Сергей Климаков|0|8|0
Руслан Габец|2|0|6
Влад Зенов|7|0|0
Лена Хлынина|7|0|0
Люба Котлова|6|1|0
Гульшат Садардинова|3|4|0
Оксана Кутлукова|3|0|4
Катя Симонова|7|0|0
Таня Костицина|2|5|0
Дима Ким|7|0|0
Лена Михайличенко|1|5|1
Надежда Бочагова|7|0|0
Алексей Солнышков|0|7|0
Настя Пащенко|0|5|2
Ирина Веннергрунд|5|1|0
Оксана Шабалина|3|1|2
Наталья Зенова|5|0|0
Алекс Саитадзе|4|1|0
Люда Моруз|3|0|2
Света Шатц|3|2|0
Таня Лыжова|3|2|0
Тамара Левашова|1|4|0
Лена Зорькина|2|2|1
Ксения Гомонова|0|5|0
Ирина Виннергрунд|4|0|0
Манчук Джумагулова|4|0|0
Женя Олейников|3|1|0
Юлия Кононова|3|1|0
Люда Мурашева|4|0|0
Ира Горда|3|0|1
Алекс Головченко|2|1|1
Оля Соцкова|3|1|0
Лена Файзулина|3|1|0
Ира Корниенко|3|1|0
Наташа Любчик|1|3|0
Лена Романенко|3|0|0
Алексей Хлынин|3|0|0
Жамиля Ни|3|0|0
Алена Ивановская|3|0|0
Валентина Лопарева|1|2|0
Люда Морозова|2|0|1
Анна Броди|1|2|0
Катя Захарова|3|0|0
Лариса Жогликова|2|1|0
Марина Казакова|1|2|0
Алла Прокопенко|1|2|0
Андрей Эрхардт|2|1|0
Игорь Беличко|1|2|0
Виталий Бутенко|1|2|0
Виктор Николаенко|0|3|0
Света Блоцкая|0|3|0
Александра Зенина|2|0|0
Света Чернецкая|2|0|0
Валя Козуб|2|0|0
Николай Михайличенко|2|0|0
Ирина Ручушкина|2|0|0
Жанна Гусева|2|0|0
Лиза Рудычева|2|0|0
Таня Федун|2|0|0
Ирина Парамонова|2|0|0
Александр Парфиненко|0|1|1
Нелли Эрвлад|0|2|0
Гомонова Ксения|0|2|0
Михаил Ежикеев|0|2|0
Галина Трасцин|1|1|0
Александр Сосновских|0|2|0
Мария Белл|0|2|0
Люда Курицина|1|0|0
Руслан  Ци|1|0|0
Ирина Ярофеева|1|0|0
Илья Ястребов|1|0|0
Мария Арт|1|0|0
Анна Шишнева|1|0|0
Инна Боляева|1|0|0
Валентина Дрозд|1|0|0
Яна Боброва|1|0|0
Алексей Шоповалов|1|0|0
Алексей Шаповалов|1|0|0
Юля Б|1|0|0
Юля Соловьева|1|0|0
Яна Ходнацекая|1|0|0
Лена Коржик|1|0|0
Жанна Болдырева|1|0|0
Жанна Болыдрева|1|0|0
Наталья Васелькова|1|0|0
Самал Казмагамбетова|1|0|0
Надя Волкова|1|0|0
Таня Исаева|1|0|0
Евгений Шлыков|1|0|0
Анна Гребенев|1|0|0
Тамара Мазуренко|1|0|0
Виктория Поздянкова|1|0|0
Нелли Эльвард|1|0|0
Надежда Богачева|1|0|0
Нина Потемина|1|0|0
Вероника Кудрина|1|0|0
Наталья Ромашова|1|0|0
Люда Вершинина|1|0|0
Регина Бесчастнова|1|0|0
Лука Габриэлла|1|0|0
Нелли Ервлад|0|1|0
Лена Завгородняя|0|1|0
Алена Абаленская|0|1|0
Вальтер Эрвлад|0|1|0
Елизавета Рудычева|0|1|0
Наталья Зозулина|0|0|1
Оля Ростовская|0|1|0
Юля Шарапова|0|0|1
Наталья Мигун|0|1|0
Наталья Германия|0|1|0
Денис Евстифейкин|0|0|1
Катя Каменских|0|1|0
Виктория Позднякова|0|1|0
Замира Омарова|0|1|0
Ира Викол|0|1|0
Павел Иванов|0|0|1
Дима Чернявский|0|1|0
Люба Ефремова|0|1|0
Русик Габец|1|0|0
Алина Сентякова|0|1|0
Диана Якушева|0|1|0
Татьяна Соловьева|0|1|0
Алена Ибрагимова|1|0|0`;

// ── Styles ──
const CRM_STYLES = `<style>
.crm { max-width: 100%; padding: 0; }
.crm-header { margin-bottom: 20px; }
.crm-header h2 { color: var(--text-primary); margin: 0 0 12px; font-size: 1.4rem; }
.crm-tabs { display: flex; gap: 4px; flex-wrap: wrap; }
.crm-tab {
  padding: 8px 18px; border: 1px solid #334155; background: transparent;
  color: var(--text-secondary); border-radius: 8px; cursor: pointer; font-size: 0.85rem;
  transition: all 0.2s;
}
.crm-tab.active, .crm-tab:hover { background: var(--accent-purple); color: #fff; border-color: var(--accent-purple); }

/* Export dropdown */
.export-wrap { position: relative; margin-left: auto; }
.export-btn { background: #065f46 !important; border-color: #059669 !important; color: #fff !important; }
.export-btn:hover { background: #059669 !important; }
.export-menu {
  display: none; position: absolute; top: 100%; right: 0; margin-top: 4px;
  background: var(--bg-card); border: 1px solid #334155; border-radius: 8px;
  min-width: 200px; z-index: 50; overflow: hidden;
  box-shadow: 0 8px 24px rgba(0,0,0,.4);
}
.export-menu.open { display: block; }
.export-item {
  display: block; width: 100%; padding: 10px 16px; border: none; background: transparent;
  color: var(--text-primary); font-size: 0.85rem; cursor: pointer; text-align: left;
}
.export-item:hover { background: var(--accent-purple); color: #fff; }

/* Export modal */
.export-modal-overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.6); z-index: 1000;
  display: flex; align-items: center; justify-content: center;
}
.export-modal {
  background: var(--bg-card); border: 1px solid #334155; border-radius: 12px;
  width: 420px; max-width: 95vw; box-shadow: 0 12px 40px rgba(0,0,0,.5);
}
.export-modal-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 20px; border-bottom: 1px solid #334155;
}
.export-modal-header h3 { margin: 0; color: var(--text-primary); font-size: 1.1rem; }
.export-modal-close {
  background: none; border: none; color: var(--text-secondary); font-size: 1.2rem; cursor: pointer;
}
.export-modal-body { padding: 20px; }
.export-period-row { margin-bottom: 14px; }
.export-period-row > label { display: block; color: var(--text-secondary); font-size: 0.8rem; margin-bottom: 8px; }
.export-period-preset { display: flex; gap: 4px; flex-wrap: wrap; }
.period-btn {
  padding: 6px 12px; border: 1px solid #334155; background: transparent;
  color: var(--text-secondary); border-radius: 6px; cursor: pointer; font-size: 0.8rem;
}
.period-btn.active { background: var(--accent-purple); color: #fff; border-color: var(--accent-purple); }
.export-date-row {
  display: flex; gap: 12px; margin-bottom: 14px;
}
.export-date-field { flex: 1; }
.export-date-field label { display: block; color: var(--text-secondary); font-size: 0.75rem; margin-bottom: 4px; }
.export-date-field input[type="date"] {
  width: 100%; padding: 8px; border: 1px solid #334155; border-radius: 6px;
  background: var(--bg-secondary); color: var(--text-primary); font-size: 0.85rem;
}
.export-nodate-row {
  margin-bottom: 14px; color: var(--text-secondary); font-size: 0.8rem;
}
.export-nodate-row input { margin-right: 6px; }
.export-preview {
  padding: 10px; background: var(--bg-secondary); border-radius: 6px;
  color: var(--text-secondary); font-size: 0.85rem; text-align: center;
}
.export-preview strong { color: var(--accent-purple); }
.export-modal-footer {
  display: flex; justify-content: flex-end; gap: 8px;
  padding: 14px 20px; border-top: 1px solid #334155;
}
.export-modal-cancel {
  padding: 8px 16px; border: 1px solid #334155; background: transparent;
  color: var(--text-secondary); border-radius: 6px; cursor: pointer; font-size: 0.85rem;
}
.export-modal-go {
  padding: 8px 20px; border: none; background: #059669;
  color: #fff; border-radius: 6px; cursor: pointer; font-size: 0.85rem; font-weight: 600;
}
.export-modal-go:hover { background: #047857; }

/* Stats */
.dash-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 16px; }
.dash-card { background: var(--bg-card); border-radius: var(--radius); padding: 16px; border: 1px solid #334155; }
.stat-card { text-align: center; }
.stat-num { font-size: 1.8rem; font-weight: bold; color: var(--accent-purple); }
.stat-lbl { font-size: 0.8rem; color: var(--text-secondary); margin-top: 2px; }

/* Charts */
.charts-row { grid-template-columns: 1fr 1fr; }
.chart-card h3 { color: var(--text-primary); font-size: 0.95rem; margin: 0 0 12px; }
.chart-card.wide { grid-column: 1/-1; }
.chart-wrap { display: flex; align-items: center; gap: 20px; justify-content: center; flex-wrap: wrap; }
.legend { display: flex; flex-direction: column; gap: 8px; }
.legend-item { display: flex; align-items: center; gap: 8px; font-size: 0.82rem; color: var(--text-secondary); }
.dot { width: 12px; height: 12px; border-radius: 50%; flex-shrink: 0; }

/* Table */
.table-wrap { overflow-x: auto; }
.crm-tbl { width: 100%; border-collapse: collapse; }
.crm-tbl th {
  background: rgba(0,0,0,0.3); color: var(--text-secondary); font-size: 0.78rem;
  font-weight: 600; padding: 10px 8px; text-align: left; white-space: nowrap;
}
.crm-tbl td { padding: 8px; color: var(--text-primary); font-size: 0.84rem; border-bottom: 1px solid #1e293b; }
.crm-tbl tr:hover td { background: rgba(124,58,237,0.08); }
.student-row { cursor: pointer; }
.student-row.selected td { background: rgba(124,58,237,0.15); }

/* Badges */
.badge { padding: 2px 10px; border-radius: 10px; font-size: 0.75rem; font-weight: 600; white-space: nowrap; }
.act-high { background: #10b98122; color: #10b981; }
.act-mid { background: #7c3aed22; color: #a78bfa; }
.act-low { background: #f59e0b22; color: #f59e0b; }
.act-new { background: #64748b22; color: #94a3b8; }
.seg-pill { padding: 2px 10px; border-radius: 10px; font-size: 0.72rem; font-weight: 600; white-space: nowrap; }

/* Filters */
.filters-row { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; flex-wrap: wrap; }
.crm-search {
  flex: 1; min-width: 200px; padding: 8px 14px; border-radius: 8px;
  border: 1px solid #334155; background: var(--bg-secondary); color: var(--text-primary);
  font-size: 0.9rem; outline: none;
}
.crm-search:focus { border-color: var(--accent-purple); }
.seg-filters { display: flex; gap: 4px; }
.seg-btn {
  padding: 6px 12px; border: 1px solid #334155; background: transparent;
  color: var(--text-secondary); border-radius: 6px; cursor: pointer; font-size: 0.78rem;
}
.seg-btn.active { background: var(--sc, var(--accent-purple)); color: #fff; border-color: transparent; }
.count-badge { font-size: 0.8rem; color: var(--text-secondary); }

/* Layout */
.students-layout { display: grid; grid-template-columns: 1fr 400px; gap: 16px; }
.students-list { background: var(--bg-card); border-radius: var(--radius); padding: 0; overflow: hidden; max-height: 70vh; overflow-y: auto; }
.card-placeholder {
  background: var(--bg-card); border-radius: var(--radius); padding: 40px;
  text-align: center; color: var(--text-secondary); border: 2px dashed #334155;
  display: flex; align-items: center; justify-content: center;
}

/* Student card */
.student-card {
  background: var(--bg-card); border-radius: var(--radius); padding: 16px;
  max-height: 70vh; overflow-y: auto;
}
.card-head { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.card-head h3 { color: var(--text-primary); margin: 0; font-size: 1.1rem; flex: 1; }
.card-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 12px; }
.mini-stat { text-align: center; background: rgba(0,0,0,0.2); border-radius: 8px; padding: 8px 4px; }
.mini-stat span { display: block; font-size: 1.2rem; font-weight: bold; color: var(--accent-purple); }
.mini-stat small { font-size: 0.7rem; color: var(--text-secondary); }
.card-bar { height: 6px; background: #1e293b; border-radius: 3px; overflow: hidden; margin-bottom: 4px; }
.bar-fill { height: 100%; border-radius: 3px; transition: width 0.3s; }
.bar-label { display: flex; justify-content: flex-end; margin-bottom: 12px; }

.card-section { margin-top: 16px; border-top: 1px solid #334155; padding-top: 12px; }
.card-section h4 { color: var(--text-primary); font-size: 0.9rem; margin: 0 0 8px; }
.card-section label { display: block; font-size: 0.78rem; color: var(--text-secondary); margin: 8px 0 4px; }
.card-section textarea {
  width: 100%; padding: 8px; border-radius: 6px; border: 1px solid #334155;
  background: var(--bg-secondary); color: var(--text-primary); font-size: 0.84rem;
  resize: vertical; font-family: inherit;
}
.btn-save {
  margin-top: 10px; padding: 8px 20px; background: var(--gradient-main);
  color: #fff; border: none; border-radius: 8px; cursor: pointer; font-size: 0.85rem;
}
.btn-save:hover { opacity: 0.9; }

/* Practices */
.prac-tabs { display: flex; gap: 4px; margin-bottom: 10px; flex-wrap: wrap; }
.prac-tab {
  padding: 4px 10px; border: 1px solid #334155; background: transparent;
  color: var(--text-secondary); border-radius: 6px; cursor: pointer; font-size: 0.72rem;
}
.prac-tab.active { background: var(--accent-purple); color: #fff; border-color: transparent; }
.prac-list { display: grid; grid-template-columns: 1fr; gap: 2px; max-height: 200px; overflow-y: auto; }
.prac-item {
  display: flex; align-items: center; gap: 6px; padding: 4px 8px;
  font-size: 0.8rem; color: var(--text-secondary); cursor: pointer; border-radius: 4px;
}
.prac-item:hover { background: rgba(124,58,237,0.1); }
.prac-item input { accent-color: var(--accent-purple); }

/* Add form */
.add-form { max-width: 500px; }
.add-form h3 { color: var(--text-primary); margin: 0 0 16px; }
.add-form label { display: block; font-size: 0.82rem; color: var(--text-secondary); margin: 10px 0 4px; }
.add-form input, .add-form textarea {
  width: 100%; padding: 8px 12px; border-radius: 8px; border: 1px solid #334155;
  background: var(--bg-secondary); color: var(--text-primary); font-size: 0.9rem; font-family: inherit;
}

/* Practices overview */
.practices-overview h3 { color: var(--text-primary); margin: 0 0 16px; }
.levels-grid { display: grid; gap: 16px; }
.level-card { background: var(--bg-card); border-radius: var(--radius); padding: 16px; border-left: 3px solid; }
.level-head { font-weight: 600; font-size: 0.95rem; display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
.level-dot { width: 10px; height: 10px; border-radius: 50%; }
.level-count { font-size: 0.75rem; background: rgba(255,255,255,0.1); padding: 1px 8px; border-radius: 10px; }
.level-items { display: flex; flex-wrap: wrap; gap: 6px; }
.prac-pill {
  padding: 3px 10px; background: rgba(255,255,255,0.05); border-radius: 12px;
  font-size: 0.75rem; color: var(--text-secondary); border: 1px solid #334155;
}

/* ── Tablet (≤1024px) ── */
@media (max-width: 1024px) {
  .students-layout { grid-template-columns: 1fr 340px; }
}

/* ── Small tablet (≤900px) ── */
@media (max-width: 900px) {
  .dash-row { grid-template-columns: repeat(2, 1fr); }
  .charts-row { grid-template-columns: 1fr; }
  .students-layout { grid-template-columns: 1fr; }
  .student-card { max-height: none; }
  .students-list { max-height: 40vh; }
}

/* ── Mobile (≤768px) ── */
@media (max-width: 768px) {
  .crm { padding: 0; padding-top: 48px; }
  .crm-header { padding-left: 56px; }
  .crm-header h2 { font-size: 1.15rem; }
  .crm-tabs { gap: 4px; }
  .crm-tab { padding: 6px 12px; font-size: 0.78rem; }

  .dash-row { grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 10px; }
  .dash-card { padding: 12px; }
  .stat-num { font-size: 1.4rem; }
  .stat-lbl { font-size: 0.72rem; }

  .filters-row { flex-direction: column; align-items: stretch; gap: 8px; }
  .crm-search { min-width: 0; width: 100%; }
  .seg-filters { flex-wrap: wrap; }
  .seg-btn { padding: 5px 8px; font-size: 0.72rem; }

  .students-list { max-height: 35vh; }
  .card-placeholder { padding: 20px; min-height: 100px; }

  .card-head { flex-wrap: wrap; }
  .card-stats { grid-template-columns: repeat(4, 1fr); gap: 4px; }
  .mini-stat span { font-size: 1rem; }
  .mini-stat small { font-size: 0.65rem; }

  .prac-tabs { gap: 3px; }
  .prac-tab { font-size: 0.65rem; padding: 3px 7px; }

  .add-form { max-width: 100%; }
}

/* ── Small phone (≤480px) ── */
@media (max-width: 480px) {
  .crm-header h2 { font-size: 1rem; }
  .crm-tab { padding: 5px 10px; font-size: 0.72rem; }

  .dash-row { grid-template-columns: 1fr 1fr; gap: 6px; }
  .stat-num { font-size: 1.2rem; }

  .chart-wrap { flex-direction: column; gap: 10px; }
  .legend { flex-direction: row; flex-wrap: wrap; gap: 4px 12px; }
  .legend-item { font-size: 0.72rem; }

  .crm-tbl th { font-size: 0.7rem; padding: 6px 4px; }
  .crm-tbl td { font-size: 0.76rem; padding: 6px 4px; }

  .card-stats { grid-template-columns: repeat(2, 1fr); }
  .card-section textarea { font-size: 0.8rem; }
  .prac-tab { font-size: 0.6rem; padding: 2px 6px; }
  .prac-item { font-size: 0.74rem; }
  .seg-pill { font-size: 0.65rem; padding: 2px 6px; }
}
</style>`;
