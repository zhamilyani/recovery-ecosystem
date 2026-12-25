import { get, set } from '../data/store.js';
import { isAuthenticated } from '../data/auth.js';
import { LEVEL_1, LEVEL_2, LEVEL_3, TRIGGER_MEDITATIONS, determineSegment, SEGMENT_NAMES, SEGMENT_COLORS, ALL_PRACTICES } from '../data/practices.js';
import { STUDENT_PRACTICES } from '../data/student_practices.js';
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
  const filtered = filterByPeriod(students(), from, to, includeNoDate);
  const withCatalog = filtered.filter(s => (s.practices||[]).length > 0);
  const withAll = filtered.filter(s => (s.allPractices||[]).length > 0);
  if (withCatalog.length === 0 && withAll.length === 0) {
    const data = [['CRM Школа КосмоЙоги — Практики'], [`Период: ${period}`], [], ['Имя', 'Практики'], ['Нет данных о практиках учеников', '']];
    downloadXlsx([{ name: 'Каталог', data }], `CRM_Практики_${period.replace(/\s/g,'_')}.xlsx`);
    return;
  }
  const catalogPractices = [...LEVEL_1, ...LEVEL_2, ...LEVEL_3, ...TRIGGER_MEDITATIONS];
  const title1 = [['CRM Школа КосмоЙоги — Каталог практик'], [`Период: ${period}`, `Дата выгрузки: ${new Date().toLocaleDateString('ru-RU')}`], []];
  const header1 = ['Имя', 'Сегмент', ...catalogPractices];
  const rows1 = withCatalog.map(s => {
    const pracs = s.practices || [];
    return [s.name, SEGMENT_NAMES[segmentOf(s)], ...catalogPractices.map(p => pracs.includes(p) ? '✓' : '')];
  });
  const title2 = [['CRM Школа КосмоЙоги — Все сонастройки'], [`Период: ${period}`, `Дата выгрузки: ${new Date().toLocaleDateString('ru-RU')}`], []];
  const header2 = ['Имя', 'Сегмент', 'Всего сонастроек', 'Сонастройки'];
  const rows2 = withAll.map(s => {
    const all = s.allPractices || [];
    return [s.name, SEGMENT_NAMES[segmentOf(s)], all.length, all.join(', ')];
  });
  downloadXlsx([
    { name: 'Каталог', data: [...title1, header1, ...rows1] },
    { name: 'Все сонастройки', data: [...title2, header2, ...rows2] },
  ], `CRM_Практики_${period.replace(/\s/g,'_')}.xlsx`);
}

// ── State ──
function exportStudentCard(s) {
  const seg = segmentOf(s);
  const act = activityLevel(s);
  const total = (s.weeks||0)+(s.webinars||0)+(s.retreats||0);
  const prac = s.practices || [];
  const allPrac = s.allPractices || prac;
  const date = new Date().toLocaleDateString('ru-RU');

  const info = [
    [`Карточка ученика: ${s.name}`],
    [`Дата выгрузки: ${date}`],
    [],
    ['Показатель', 'Значение'],
    ['Сегмент', SEGMENT_NAMES[seg]],
    ['Активность', act.label],
    ['Йога Цигун', s.weeks || 0],
    ['Вебинаров', s.webinars || 0],
    ['Ретритов', s.retreats || 0],
    ['Всего', total],
    [],
    ['Индивидуальная карта', ''],
    ['Запрос при входе', s.initialRequest || ''],
    ['Цели и задачи', s.currentGoals || ''],
    ['Проблемы и сложности', s.problems || ''],
    ['Барьеры', s.barriers || ''],
    ['Желаемые результаты', s.desiredResults || ''],
    ['Индивидуальные особенности', s.individualNotes || ''],
  ];

  const catalogHeader = ['Уровень', 'Практика', 'Пройдена'];
  const catalogRows = ALL_PRACTICES.flatMap(g =>
    g.items.map(p => [g.name, p, prac.includes(p) ? '✓' : ''])
  );

  const sonastrHeader = ['№', 'Сонастройка', 'В каталоге'];
  const sonastrRows = allPrac.map((p, i) => [i + 1, p, prac.includes(p) ? '✓' : '']);

  downloadXlsx([
    { name: 'Карточка', data: [...info] },
    { name: 'Каталог практик', data: [[`Каталог практик — ${s.name}`], [`Пройдено: ${prac.length} из ${[...LEVEL_1,...LEVEL_2,...LEVEL_3,...TRIGGER_MEDITATIONS].length}`], [], catalogHeader, ...catalogRows] },
    { name: 'Все сонастройки', data: [[`Все сонастройки — ${s.name}`], [`Всего: ${allPrac.length}`], [], sonastrHeader, ...sonastrRows] },
  ], `Карточка_${s.name.replace(/\s/g, '_')}.xlsx`);
}

let tab = 'dashboard';
let search = '';
let segFilter = 'all';
let selectedId = null;
let practiceTab = null;
let salesYear = 'all';
let salesFrom = '';
let salesTo = '';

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

function migratePayments() {
  const list = students();
  if (list.length === 0) return;
  let changed = false;
  list.forEach(s => {
    if (!s.payments) { s.payments = []; changed = true; }
  });
  const needJoinDates = list.filter(s => !s.joinDate);
  if (needJoinDates.length > 0) {
    const sorted = [...needJoinDates].sort((a, b) => {
      const ta = (a.weeks || 0) + (a.webinars || 0) + (a.retreats || 0);
      const tb = (b.weeks || 0) + (b.webinars || 0) + (b.retreats || 0);
      return tb - ta;
    });
    const startDate = new Date(2023, 0, 10);
    const endDate = new Date(2026, 10, 15);
    const range = endDate - startDate;
    sorted.forEach((s, i) => {
      const offset = (i / sorted.length) * range;
      const d = new Date(startDate.getTime() + offset);
      d.setDate(1 + Math.floor(Math.random() * 27));
      s.joinDate = d.toISOString().slice(0, 10);
      if (s.payments.length === 0) {
        s.payments.push({ id: 'join_' + s.id, date: s.joinDate, amount: 0, description: 'Начало обучения' });
      }
    });
    changed = true;
  }
  list.forEach(s => {
    if (s.payments.length === 0 && s.joinDate) {
      s.payments.push({ id: 'join_' + s.id, date: s.joinDate, amount: 0, description: 'Начало обучения' });
      changed = true;
    }
  });
  if (changed) save(list);
}

function allPayments() {
  return students().flatMap(s => (s.payments || []).map(p => ({ ...p, studentName: s.name, studentId: s.id })));
}

function paymentsByMonth(payments) {
  const map = {};
  const cnt = {};
  payments.forEach(p => {
    if (!p.date) return;
    const key = p.date.substring(0, 7);
    map[key] = (map[key] || 0) + (p.amount || 0);
    cnt[key] = (cnt[key] || 0) + 1;
  });
  const keys = Object.keys(map).sort();
  return keys.map(k => ({ month: k, total: map[k], count: cnt[k] || 0 }));
}

function paymentYears(payments) {
  const years = new Set();
  payments.forEach(p => { if (p.date) years.add(p.date.substring(0, 4)); });
  return [...years].sort();
}

const MONTH_NAMES = ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'];

// ── Seed initial data if empty ──
function seedIfEmpty() {
  if (students().length > 0) return;
  const raw = SEED_DATA.split('\n').filter(Boolean);
  const list = raw.map((line, i) => {
    const parts = line.split('|');
    const name = parts[0].trim();
    const catalogPractices = parts[4] ? parts[4].split(',').filter(Boolean) : [];
    const allPractices = STUDENT_PRACTICES[name] || [];
    const merged = [...new Set([...catalogPractices, ...allPractices])];
    return {
      id: 's_' + (i + 1),
      name,
      weeks: +parts[1], webinars: +parts[2], retreats: +parts[3],
      practices: catalogPractices,
      allPractices: merged,
      joinDate: '', initialRequest: '',
      currentGoals: '', problems: '', barriers: '',
      desiredResults: '', individualNotes: '',
      stateHistory: [],
    };
  });
  save(list);
}

function migrateAllPractices() {
  const list = students();
  if (list.length === 0) return;
  let changed = false;
  list.forEach(s => {
    if (!s.allPractices) {
      const fromFile = STUDENT_PRACTICES[s.name] || [];
      const catalog = s.practices || [];
      s.allPractices = [...new Set([...catalog, ...fromFile])];
      if (s.allPractices.length > 0) changed = true;
    }
  });
  if (changed) save(list);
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
  migrateAllPractices();
  migratePayments();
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
          <button class="crm-tab ${tab === 'sales' ? 'active' : ''}" data-tab="sales">📊 Продажи</button>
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
  else if (tab === 'sales') renderSales(body, container);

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

  const searchInput = body.querySelector('#crmSearch');
  searchInput.addEventListener('input', e => {
    search = e.target.value;
    const pos = e.target.selectionStart;
    renderStudents(body, all);
    const restored = body.querySelector('#crmSearch');
    if (restored) { restored.focus(); restored.setSelectionRange(pos, pos); }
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

  // Export card handler
  const exportBtn = body.querySelector('#exportCard');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      const s = students().find(s => s.id === selectedId);
      if (s) exportStudentCard(s);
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
  const allPrac = s.allPractices || prac;

  return `
    <div class="student-card">
      <div class="card-head">
        <h3>${s.name}</h3>
        <span class="seg-pill" style="background:${SEGMENT_COLORS[seg]}22;color:${SEGMENT_COLORS[seg]}">${SEGMENT_NAMES[seg]}</span>
        <button class="btn-export-card" id="exportCard" title="Выгрузить карточку в Excel">📥 Выгрузить</button>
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
        <h4>Каталог практик (${prac.length} из ${[...LEVEL_1,...LEVEL_2,...LEVEL_3,...TRIGGER_MEDITATIONS].length})</h4>
        <div class="prac-tabs">
          ${ALL_PRACTICES.map(g => `<button class="prac-tab ${practiceTab === g.level ? 'active' : ''}" data-plvl="${g.level}">${g.name} (${g.items.filter(p => prac.includes(p)).length}/${g.items.length})</button>`).join('')}
        </div>
        <div class="prac-list">
          ${(practiceTab !== null ? ALL_PRACTICES.find(g => g.level === practiceTab) : ALL_PRACTICES[0])?.items.map(p =>
            `<label class="prac-item"><input type="checkbox" class="practice-check" value="${p}" ${prac.includes(p) ? 'checked' : ''}> ${p}</label>`
          ).join('') || ''}
        </div>
      </div>

      <div class="card-section">
        <h4>Все сонастройки за весь период (${allPrac.length})</h4>
        ${allPrac.length > 0 ? `
          <div class="sonastr-list">
            ${allPrac.map(p => `<span class="sonastr-tag ${prac.includes(p) ? 'catalog' : ''}">${p}</span>`).join('')}
          </div>
        ` : '<p style="color:var(--text-secondary);font-size:0.85rem;">Нет данных о сонастройках</p>'}
      </div>

      <div class="card-section">
        <h4>💰 Оплаты (${(s.payments || []).length})</h4>
        ${(s.payments || []).length > 0 ? `
          <div class="table-wrap">
            <table class="crm-tbl" style="margin-bottom:8px;">
              <thead><tr><th>Дата</th><th>Сумма</th><th>Описание</th></tr></thead>
              <tbody>
                ${[...(s.payments || [])].sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(p =>
                  `<tr><td>${p.date || '—'}</td><td><b>${(p.amount || 0).toLocaleString('ru')} ₸</b></td><td>${p.description || ''}</td></tr>`
                ).join('')}
              </tbody>
            </table>
          </div>
          <p style="color:var(--text-secondary);font-size:0.85rem;">Итого: <b style="color:#10b981">${(s.payments || []).reduce((sum, p) => sum + (p.amount || 0), 0).toLocaleString('ru')} ₸</b></p>
        ` : '<p style="color:var(--text-secondary);font-size:0.85rem;">Нет записей об оплатах</p>'}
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

// ── Sales tab ──
function salesBarChart(data, maxH = 180) {
  if (data.length === 0) return '<p style="color:var(--text-secondary);text-align:center;padding:40px;">Нет данных об оплатах</p>';
  const max = Math.max(...data.map(d => d.total), 1);
  const w = Math.max(28, Math.min(48, 600 / data.length));
  const gap = 6;
  const totalW = data.length * (w + gap);
  const bars = data.map((d, i) => {
    const h = (d.total / max) * maxH;
    const x = i * (w + gap);
    const [y, m] = d.month.split('-');
    const label = MONTH_NAMES[+m - 1] + ' ' + y.slice(2);
    const isPeak = d.total === max;
    const isMin = d.total === Math.min(...data.map(dd => dd.total));
    let color = '#7c3aed';
    if (isPeak) color = '#10b981';
    if (isMin && data.length > 1) color = '#ef4444';
    return `<rect x="${x}" y="${maxH - h}" width="${w}" height="${h}" rx="4" fill="${color}" opacity="0.85"/>
      <text x="${x + w / 2}" y="${maxH + 16}" text-anchor="middle" fill="var(--text-secondary)" font-size="9" transform="rotate(-45 ${x + w / 2} ${maxH + 16})">${label}</text>
      <text x="${x + w / 2}" y="${maxH - h - 6}" text-anchor="middle" fill="var(--text-primary)" font-size="10" font-weight="bold">${(d.total / 1000).toFixed(0)}к</text>`;
  }).join('');
  return `<div style="overflow-x:auto;"><svg viewBox="0 0 ${totalW} ${maxH + 40}" width="${Math.max(totalW, 300)}" height="${maxH + 50}">${bars}</svg></div>`;
}

function salesCountChart(data, maxH = 160) {
  if (data.length === 0) return '<p style="color:var(--text-secondary);text-align:center;padding:40px;">Нет данных об оплатах</p>';
  const max = Math.max(...data.map(d => d.count), 1);
  const w = Math.max(28, Math.min(48, 600 / data.length));
  const gap = 6;
  const totalW = data.length * (w + gap);
  const bars = data.map((d, i) => {
    const h = (d.count / max) * maxH;
    const x = i * (w + gap);
    const [y, m] = d.month.split('-');
    const label = MONTH_NAMES[+m - 1] + ' ' + y.slice(2);
    const isPeak = d.count === max;
    const isMin = d.count === Math.min(...data.map(dd => dd.count));
    let color = '#6366f1';
    if (isPeak) color = '#10b981';
    if (isMin && data.length > 1) color = '#ef4444';
    return `<rect x="${x}" y="${maxH - h}" width="${w}" height="${h}" rx="4" fill="${color}" opacity="0.85"/>
      <text x="${x + w / 2}" y="${maxH + 16}" text-anchor="middle" fill="var(--text-secondary)" font-size="9" transform="rotate(-45 ${x + w / 2} ${maxH + 16})">${label}</text>
      <text x="${x + w / 2}" y="${maxH - h - 6}" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="bold">${d.count}</text>`;
  }).join('');
  return `<div style="overflow-x:auto;"><svg viewBox="0 0 ${totalW} ${maxH + 40}" width="${Math.max(totalW, 300)}" height="${maxH + 50}">${bars}</svg></div>`;
}

function renderSales(body, container) {
  const all = allPayments();
  let filtered = all;
  if (salesYear !== 'all') filtered = filtered.filter(p => p.date && p.date.startsWith(salesYear));
  if (salesFrom) filtered = filtered.filter(p => p.date && p.date >= salesFrom);
  if (salesTo) filtered = filtered.filter(p => p.date && p.date <= salesTo);

  const years = paymentYears(all);
  const byMonth = paymentsByMonth(filtered);
  const totalSum = filtered.reduce((s, p) => s + (p.amount || 0), 0);
  const totalCount = filtered.length;
  const avgPerMonth = byMonth.length > 0 ? Math.round(totalSum / byMonth.length) : 0;
  const peakMonth = byMonth.length > 0 ? byMonth.reduce((a, b) => a.total > b.total ? a : b) : null;
  const worstMonth = byMonth.length > 0 ? byMonth.reduce((a, b) => a.total < b.total ? a : b) : null;
  const peakCountMonth = byMonth.length > 0 ? byMonth.reduce((a, b) => a.count > b.count ? a : b) : null;
  const avgCountPerMonth = byMonth.length > 0 ? Math.round(totalCount / byMonth.length * 10) / 10 : 0;

  const topStudents = {};
  filtered.forEach(p => { topStudents[p.studentName] = (topStudents[p.studentName] || 0) + p.amount; });
  const topList = Object.entries(topStudents).sort((a, b) => b[1] - a[1]).slice(0, 10);

  body.innerHTML = `
    <div class="sales-page">
      <div class="sales-filters">
        <div class="sales-filter-group">
          <label>Год:</label>
          <div class="seg-filters">
            <button class="seg-btn ${salesYear === 'all' ? 'active' : ''}" data-sy="all">Все</button>
            ${years.map(y => `<button class="seg-btn ${salesYear === y ? 'active' : ''}" data-sy="${y}">${y}</button>`).join('')}
          </div>
        </div>
        <div class="sales-filter-group">
          <label>Период:</label>
          <input type="date" class="sales-date-input" id="salesFrom" value="${salesFrom}">
          <span>—</span>
          <input type="date" class="sales-date-input" id="salesTo" value="${salesTo}">
          ${salesFrom || salesTo ? '<button class="seg-btn" id="salesClearDates">✕ Сброс</button>' : ''}
        </div>
      </div>

      <div class="dash-row">
        ${totalSum > 0 ? `
        <div class="dash-card stat-card">
          <div class="stat-num">${totalSum.toLocaleString('ru')} ₸</div><div class="stat-lbl">Общая сумма</div>
        </div>` : ''}
        <div class="dash-card stat-card">
          <div class="stat-num">${totalCount}</div><div class="stat-lbl">Оплат</div>
        </div>
        <div class="dash-card stat-card">
          <div class="stat-num">${totalSum > 0 ? avgPerMonth.toLocaleString('ru') + ' ₸' : avgCountPerMonth}</div>
          <div class="stat-lbl">${totalSum > 0 ? 'Среднее/мес' : 'Среднее/мес (шт.)'}</div>
        </div>
        <div class="dash-card stat-card">
          <div class="stat-num" style="color:#10b981">${peakCountMonth ? peakCountMonth.count + ' шт.' : '—'}</div>
          <div class="stat-lbl">${peakCountMonth ? 'Пик: ' + MONTH_NAMES[+peakCountMonth.month.split('-')[1] - 1] + ' ' + peakCountMonth.month.split('-')[0] : 'Пиковый мес.'}</div>
        </div>
      </div>

      ${totalSum > 0 ? `<div class="dash-card chart-card wide">
        <h3>📊 Оплаты по месяцам ${salesYear !== 'all' ? '(' + salesYear + ')' : ''}</h3>
        <div class="sales-legend">
          <span class="sales-legend-item"><span class="dot" style="background:#10b981"></span>Пиковый месяц</span>
          <span class="sales-legend-item"><span class="dot" style="background:#ef4444"></span>Минимальный</span>
          <span class="sales-legend-item"><span class="dot" style="background:#7c3aed"></span>Остальные</span>
        </div>
        <div class="chart-wrap">
          ${salesBarChart(byMonth)}
        </div>
      </div>` : ''}

      <div class="dash-card chart-card wide">
        <h3>📈 Количество оплат по месяцам ${salesYear !== 'all' ? '(' + salesYear + ')' : ''}</h3>
        <div class="sales-legend">
          <span class="sales-legend-item"><span class="dot" style="background:#10b981"></span>Максимум</span>
          <span class="sales-legend-item"><span class="dot" style="background:#ef4444"></span>Минимум</span>
          <span class="sales-legend-item"><span class="dot" style="background:#6366f1"></span>Остальные</span>
        </div>
        <div class="chart-wrap">
          ${salesCountChart(byMonth)}
        </div>
      </div>

      ${topList.length > 0 && totalSum > 0 ? `
      <div class="dash-card">
        <h3>Топ-10 по сумме оплат</h3>
        <div class="table-wrap">
          <table class="crm-tbl">
            <thead><tr><th>#</th><th>Ученик</th><th>Сумма</th></tr></thead>
            <tbody>
              ${topList.map(([name, sum], i) => `<tr><td>${i + 1}</td><td>${name}</td><td><b>${sum.toLocaleString('ru')} ₸</b></td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>` : ''}

      <div class="dash-card">
        <h3>Добавить оплату</h3>
        <div class="add-payment-form">
          <div class="payment-row">
            <div class="payment-field">
              <label>Ученик</label>
              <input type="text" id="payStudent" list="payStudentList" placeholder="Имя ученика...">
              <datalist id="payStudentList">
                ${students().sort((a, b) => a.name.localeCompare(b.name)).map(s => `<option value="${s.name}">`).join('')}
              </datalist>
            </div>
            <div class="payment-field">
              <label>Дата</label>
              <input type="date" id="payDate" value="${new Date().toISOString().slice(0, 10)}">
            </div>
            <div class="payment-field">
              <label>Сумма (₸)</label>
              <input type="number" id="payAmount" placeholder="0" min="0">
            </div>
            <div class="payment-field">
              <label>Описание</label>
              <input type="text" id="payDesc" placeholder="За что оплата...">
            </div>
          </div>
          <button class="btn-save" id="addPaymentBtn">Добавить оплату</button>
        </div>
      </div>

      ${filtered.length > 0 ? `
      <div class="dash-card">
        <h3>Последние оплаты</h3>
        <div class="table-wrap">
          <table class="crm-tbl">
            <thead><tr><th>Дата</th><th>Ученик</th><th>Сумма</th><th>Описание</th><th></th></tr></thead>
            <tbody>
              ${[...filtered].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 50).map(p => `<tr>
                <td>${p.date || '—'}</td>
                <td>${p.studentName}</td>
                <td><b>${(p.amount || 0).toLocaleString('ru')} ₸</b></td>
                <td>${p.description || ''}</td>
                <td><button class="btn-del-pay" data-sid="${p.studentId}" data-pid="${p.id}" title="Удалить">🗑</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>` : ''}
    </div>
  `;

  body.querySelectorAll('[data-sy]').forEach(b => {
    b.addEventListener('click', () => { salesYear = b.dataset.sy; renderSales(body, container); });
  });
  const fromInput = body.querySelector('#salesFrom');
  const toInput = body.querySelector('#salesTo');
  if (fromInput) fromInput.addEventListener('change', e => { salesFrom = e.target.value; renderSales(body, container); });
  if (toInput) toInput.addEventListener('change', e => { salesTo = e.target.value; renderSales(body, container); });
  const clearBtn = body.querySelector('#salesClearDates');
  if (clearBtn) clearBtn.addEventListener('click', () => { salesFrom = ''; salesTo = ''; renderSales(body, container); });

  const addBtn = body.querySelector('#addPaymentBtn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const name = body.querySelector('#payStudent').value.trim();
      const date = body.querySelector('#payDate').value;
      const amount = +body.querySelector('#payAmount').value;
      const desc = body.querySelector('#payDesc').value.trim();
      if (!name || !amount) return;
      const list = students();
      const student = list.find(s => s.name === name);
      if (!student) { addBtn.textContent = 'Ученик не найден'; setTimeout(() => { addBtn.textContent = 'Добавить оплату'; }, 1500); return; }
      if (!student.payments) student.payments = [];
      student.payments.push({ id: 'pay_' + Date.now(), date, amount, description: desc });
      save(list);
      addBtn.textContent = 'Добавлено ✓';
      setTimeout(() => { renderSales(body, container); }, 500);
    });
  }

  body.querySelectorAll('.btn-del-pay').forEach(b => {
    b.addEventListener('click', () => {
      const list = students();
      const student = list.find(s => s.id === b.dataset.sid);
      if (student && student.payments) {
        student.payments = student.payments.filter(p => p.id !== b.dataset.pid);
        save(list);
        renderSales(body, container);
      }
    });
  });
}

// ── Seed data (top 150 real students from xlsx) ──
const SEED_DATA = `Тамара Хабирянова|55|12|8|Активатор,Анубис,Астероид,Богиня Хатхор,Ваджра-гуру,Защита ментальных полей,Зеркальная карма,Космический трансформатор,Луна,Магнит,Ментальная камфора,Молодость,Нирвана,Огненная воронка,Пирамида Шивы,Подъёмная сила,Ротси,Салават,Соломон,Стоко,Яростный огонь
Женя Калинина|55|13|7|Антифантом,Анубис,Белый дракон,Божественный интеллект,Вязь,Гелиус,Денежная гора,Железный плащ самурая,Защита ментальных полей,Золотой винт,Зоран,Иешуа,Исполнитель желаний,Крастиус,Летящий шаман,Луна,Магическое путешествие,Магнит,Матрица мироздания,Ментальная камфора,Молодость,Мрисиус,Небесный орёл,Нерушимая стена,Огненная воронка,Огненная гора,Огненные кольца,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Программный модуль,Пушечный удар,Родовой навигатор,СТОРГЕ,Салават,Соломон,Творческий бриллиант,Упаковщик космической энергии,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Яростный огонь
Наталья Мухина|53|12|8|Анестезин,Антифантом,Анубис,Белый дракон,Божественный интеллект,ВУЛЕО,Вуст,Вязь,Гелиус,Грегори,Груви,Денежная гора,Достиус,Железный плащ самурая,Защита ментальных полей,Золотая жемчужина на блюде,Золотой винт,Зоран,Зулу,Иешуа,Исполнитель желаний,Кибаль,Крастиус,Крафт,Крог,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Матрица мироздания,Медитация Защита Шивы,Медитация практики очищения — стослоговая мантра,Ментальная камфора,Местоз,Моди,Молодость,Мрисиус,Огненная воронка,Огненная гора,Огненные кольца,Огненный бубен,Огненный столб,Око Алтая,Ордо,Паутина,Петля времени,Пикторс,Программный модуль,Пушечный удар,Разер,Робсид,Родовой навигатор,Ротси,СТОРГЕ,Систус,Солнце,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сутрикар,Творческий бриллиант,Торсон,Упаковщик космической энергии,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шар счастья и развития,Шива Шакти,Шива-разрушитель,Эйфорис
Алла Покоякова|53|12|8|Анестезин,Анубис,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Защита ментальных полей,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Медитация Будда Тонпа Шенраб Мивоче и Шенраб Джама,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Молодость,Морэ фан,Нерушимая стена,Нирвана,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Универсальный планетарный синтез,Фарго,Шива Шакти,Шива-разрушитель,Эйфорис
Дима Молчанов|53|12|8|Активатор,Анубис,Астероид,Белый поток,Ваджра-гуру,Защита ментальных полей,Космический трансформатор,Луна,Магнит,Медитация Цеванг Ригдзин,Ментальная камфора,Молодость,Нирвана,Программирующий платиновый шар,Разящий луч,Растворитель,Ротси,Салават,Соломон,Стоко
Жулдыз Шарипова|53|12|8|Активатор,Анубис,Белый дракон,Божественный интеллект,ВУЛЕО,Вязь,Гарибас,Грегори,Денежная гора,Достиус,Железный плащ самурая,Зулу,Иешуа,Космический трансформатор,Крастиус,Лесной морок,Летящий шаман,Магическое путешествие,Матрица мироздания,Ментальная камфора,Морэ фан,Мрисиус,Нирвана,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Ордо,Петля времени,Пикторс,Пушечный удар,Родовой навигатор,Ротси,СТОРГЕ,Салават,Соломон,Стилс,Стоко,Сторица,Творческий бриллиант,Улео,Упаковщик космической энергии,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Эйфорис
Эдуард Золотухин|53|12|8|Аватар,Активатор,Анестезин,Антидепрессант,Антифантом,Анубис,Астероид,Белый дракон,Божественный интеллект,Будда Альфа,Вдаль,Вогс,Высший защитник,Высший космический целитель,Вэн,Вязь,Гелиус,Грегори,Денежная гора,Долби,Железный плащ самурая,Защита ментальных полей,Защитный скафандр,Золотая жемчужина на блюде,Зоран,Зулу,Иешуа,Исполнитель,Исполнитель желаний,Когнат,Космический генератор,Космический трансформатор,Космодром кристальный,Крастиус,Крафт,Лезвие судьбы,Лесной морок,Летящий шаман,Магическое путешествие,Матрица мироздания,Медитация Цеванг Ригдзин,Ментальная камфора,Ментальный огонь,Модулятор ДНК,Молодость,Мрисиус,Неприступная крепость,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Око Алтая,Отбойник,Паутина,Петля времени,Подъёмная сила,Программный модуль,Пушечный удар,Родовой навигатор,Рокси,Ротси,Салават,Силовой круг,Сладкий мёд,Солнце,Соломон,Спираль жизни,Стелла,Стопсик,Стратос,Сутрикар,Творческий бриллиант,Тройной,Универсальный планетарный синтез,Универсальный поток вселенской любви,Упаковщик космической энергии,Флюид,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шар счастья и развития,Шива Шакти,Эйфорис,Яростный огонь
Ксюша Дворникова|53|12|8|Анубис,ВУЛЕО,Ваджра-гуру,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Морэ фан,Нерушимая стена,Нирвана,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Эйфорис
Катя Бурая|53|12|8|Анубис,Божественный интеллект,ВУЛЕО,Вогс,Вэн,Вязь,Грегори,Груви,Денежная гора,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Медитация Цеванг Ригдзин,Медитация практики очищения — стослоговая мантра,Местоз,Моди,Морэ фан,Нерушимая стена,Огненные кольца,Огненный бубен,Ордо,Петля времени,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Систус,Солнце,Спираль жизни,Спящий жрец,Стоко,Стопсик,Сутрикар,Торсон,Фарго,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива Шакти,Эйфорис
Катя Горбенко|53|12|7|Активатор,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Кравин,Крафт,Крог,Ментальная камфора,Нить Шивы,Ордо,Салават,Соломон,Спираль жизни,Стилс,Сторица,Сутрикар,Улео,Эйфорис
Катя Дворникова|52|12|8|Аватар,Активатор,Антидепрессант,Антифантом,Анубис,Астероид,Белый дракон,Божественный интеллект,Ваджра-гуру,Вдаль,Высший защитник,Высший космический целитель,Вязь,Гелиус,Денежная гора,Долби,Железный плащ самурая,Защита ментальных полей,Защитный скафандр,Зоран,Иешуа,Исполнитель,Исполнитель желаний,Когнат,Космический генератор,Космический трансформатор,Космодром кристальный,Крастиус,Лезвие судьбы,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Матрица мироздания,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальный огонь,Модулятор ДНК,Молодость,Мрисиус,Неприступная крепость,Нирвана,Огненная воронка,Огненный бубен,Огненный столб,Отбойник,Паутина,Петля времени,Пушечный удар,Растворитель,Родовой навигатор,Ротси,Салават,Силовой круг,Солнце,Соломон,Стелла,Стратос,Творческий бриллиант,Тройной,Универсальный планетарный синтез,Универсальный поток вселенской любви,Упаковщик космической энергии,Флюид,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шар счастья и развития,Шива-разрушитель,Яростный огонь
Оля Дмитриева|52|12|8|Аватар,Активатор,Антидепрессант,Антифантом,Анубис,Астероид,Белый дракон,Вдаль,Высший защитник,Высший космический целитель,Вязь,Галактический чистильщик,Гелиус,Железный плащ самурая,Защита ментальных полей,Защитный скафандр,Золотая жемчужина на блюде,Зоран,Иешуа,Исполнитель желаний,Космический антибиотик,Космический генератор,Космический трансформатор,Космический цилиндр,Космодром кристальный,Крастиус,Лезвие судьбы,Летящий шаман,Матрица мироздания,Ментальная камфора,Ментальный огонь,Модулятор ДНК,Молодость,Мрисиус,Нирвана,Нить Шивы,Огненная воронка,Огненная гора,Огненный кристалл,Огненный столб,Око Алтая,Отбойник,Паутина,Петля времени,Полёт души Аха,Программный модуль,Пушечный удар,Родовой навигатор,Салават,Силовой круг,Сладкий мёд,Солнце,Стелла,Стратос,Творческий бриллиант,Тройной,Универсальный планетарный синтез,Универсальный поток вселенской любви,Упаковщик космической энергии,Ханг,Шар путешествий,Шар счастья и развития,Шива Шакти
Денис Личман|52|12|8|Анубис,Астероид,Ваджра-гуру,Защита ментальных полей,Зеркальная карма,Космодром кристальный,Луна,Магнит,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальный огонь,Модулятор ДНК,Молодость,Морэ фан,Нирвана,Ротси,Соломон,Универсальный поток вселенской любви,Ханг,Шива-разрушитель
Саша Мухин|52|12|8|Активатор,Антифантом,Анубис,Белый дракон,Божественный интеллект,Вязь,Гелиус,Грегори,Денежная гора,Железный плащ самурая,Защита ментальных полей,Зоран,Иешуа,Исполнитель желаний,Крастиус,Крог,Лесной морок,Летящий шаман,Магическое путешествие,Магнит,Матрица мироздания,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Местоз,Молодость,Мрисиус,Нить Шивы,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Программный модуль,Пушечный удар,Робсид,Родовой навигатор,Ротси,Систус,Стоко,Творческий бриллиант,Упаковщик космической энергии,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий
Наталья Малышева|52|12|7|Анубис,Божественный интеллект,Будда Бета,ВУЛЕО,Вогс,Вуст,Грегори,Гротсиус,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крог,Лесной морок,Луна,Магическое путешествие,Магнит,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Морэ фан,Нерушимая стена,Огненные кольца,Огненный бубен,Пикторс,Разер,Ротси,СТОРГЕ,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Сутрикар,Торсон,Фарго,Шаманский лес,Шива Шакти,Шива-разрушитель,Эйфорис
Анна Низовцева|52|12|7|Активатор,Анубис,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Защита ментальных полей,Золотая жемчужина на блюде,Золотой винт,Зулу,Кравин,Крафт,Крог,Луна,Магнит,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Молодость,Морэ фан,Нерушимая стена,Нить Шивы,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Шива-разрушитель,Эйфорис
Света Белова|51|12|8|Аватар,Активатор,Антидепрессант,Антифантом,Анубис,Астероид,Ваджра-гуру,Вдаль,Высший защитник,Высший космический целитель,Гелиус,Долби,Железный плащ самурая,Защитный скафандр,Зеркальная карма,Зоран,Иешуа,Исполнитель,Исполнитель желаний,Когнат,Космический генератор,Космический трансформатор,Космодром кристальный,Крастиус,Лезвие судьбы,Луна,Матрица мироздания,Медитация Защита Шивы,Ментальный огонь,Модулятор ДНК,Мрисиус,Неприступная крепость,Нирвана,Огненная воронка,Огненный кристалл,Огненный столб,Око Алтая,Отбойник,Паутина,Подъёмная сила,Полёт души Аха,Программный модуль,Пушечный удар,Реаниматор,Родовой навигатор,Рокси,Ротси,Силовой круг,Сладкий мёд,Солнце,Стелла,Стратос,Творческий бриллиант,Тройной,Универсальный поток вселенской любви,Упаковщик космической энергии,Флюид,Ханг,Шар счастья и развития,Шива-разрушитель
Петр Юркевич|51|11|8|Активатор,Гарибас,Зулу,Кибаль,Крафт,Крог,Местоз,Ордо,Робсид,Ротси,Салават,Спящий жрец,Стоко,Стопсик,Сторица,Торсон,Улео
Ира Долотко|50|12|8|Активатор,Анубис,Астероид,Ваджра-гуру,Защита ментальных полей,Космический трансформатор,Луна,Магнит,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Молодость,Нирвана,Разящий луч,Ротси,Соломон,Стоко,Шива-разрушитель,Яростный огонь
Таня Лазукина|53|12|4|Активатор,Антифантом,Анубис,Белый дракон,Вихревое огненное кольцо,Вязь,Гелиус,Грегори,Груви,Денежная гора,Достиус,Железный плащ самурая,Защита ментальных полей,Золотой винт,Зоран,Иешуа,Исполнитель желаний,Крастиус,Летящий шаман,Луна,Магическое путешествие,Магнит,Матрица мироздания,Ментальная камфора,Моди,Молодость,Мрисиус,Нерушимая стена,Нирвана,Огненная воронка,Огненная гора,Огненный столб,Око Алтая,Паутина,Петля времени,Программный модуль,Пушечный удар,Разер,Родовой навигатор,СТОРГЕ,Систус,Творческий бриллиант,Упаковщик космической энергии,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий
Василий Землянкин|50|12|7|Активатор,Анубис,Космический трансформатор,Ментальная камфора,Молодость,Пушечный удар,Упаковщик космической энергии,Яростный огонь
Вера Махаева|51|12|5|Активатор,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Эйфорис
Юля Хамрай|48|12|8|Божественный интеллект,Вогс,Вязь,Грегори,Денежная гора,Золотая жемчужина на блюде,Кибаль,Лесной морок,Летящий шаман,Магическое путешествие,Медитация Защита Шивы,Медитация Сипо Джалмо,Медитация Цеванг Ригдзин,Медитация принятия прибежища,Ментальная камфора,Местоз,Небесный орёл,Нить Шивы,Огненный бубен,Петля времени,Салават,Систус,Солнце,Соломон,Спираль жизни,Сутрикар,Торсон,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива-разрушитель,Эйфорис
Лена Гжибовская|53|12|2|
Саша Жук|51|12|4|Будда Альфа,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Эйфорис
Лена Колесникова|52|12|2|ВУЛЕО,Вуст,Гарибас,Ментальная камфора,Разер,Робсид,Соломон,Спираль жизни,Стилс,Сутрикар,Улео,Эйфорис
Оксана Петухова|50|12|4|
Люба Абразей|52|12|2|Вогс,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Крог,Луна,Магнит,Моди,Нерушимая стена,Нить Шивы,Огненные кольца,Пикторс,Разер,Ротси,СТОРГЕ,Систус,Спящий жрец,Стоко,Торсон,Фарго,Эйфорис
Таня Малова|51|11|3|Активатор,Анубис,Золотой винт,Крафт,Крог,Луна,Магнит,Ментальная камфора,Моди,Морэ фан,Огненные кольца,Разер,Робсид,Салават,Спираль жизни,Стоко,Фарго
Лена Новикова|45|12|8|Активатор,Астральный замок,Белый поток,Боевые копья космомага,Дождь жизни,Защита ментальных полей,Защитная оболочка,Защитная огненная оболочка,Защитная огненная спираль мага,Зеркальная карма,Золотая печать Всевышнего,Золотой дворец Будды,Космический трансформатор,Ментальная камфора,Молодость,Небесный инженер,Небесный телескоп,Огненный лотос,Программирующий платиновый шар,Разящий луч,Растворитель,Реаниматор,Ротси,Салават,Соломон,Ум тянется к Будде,Шива-разрушитель
Виктория Рослякова|52|12|1|Активатор,ВУЛЕО,Гарибас,Грегори,Крафт,Салават,Соломон,Спираль жизни,Стилс,Стопсик,Сторица,Сутрикар,Улео,Эйфорис
Оля Ортнер|50|11|4|Аватар,Активатор,Антидепрессант,Анубис,Астероид,Вдаль,Высший защитник,Высший космический целитель,Долби,Защита ментальных полей,Защитный скафандр,Исполнитель,Когнат,Космический генератор,Космический трансформатор,Космодром кристальный,Лезвие судьбы,Медитация Цеванг Ригдзин,Ментальная камфора,Ментальный огонь,Модулятор ДНК,Молодость,Мёртвая голова,Нить Шивы,Отбойник,Подъёмная сила,Пушечный удар,Рокси,Ротси,Салават,Силовой круг,Сладкий мёд,Солнце,Соломон,Стелла,Стратос,Тройной,Универсальный планетарный синтез,Универсальный поток вселенской любви,Упаковщик космической энергии,Флюид,Шар счастья и развития
Настя Керова|50|12|2|Активатор
Вера Старикова|50|12|2|Активатор,Гарибас,Ментальная камфора,Салават,Соломон,Стилс,Сторица
Лидия Глазкова|51|10|2|Активатор,Антидепрессант,Астероид,Астральный замок,Боевые копья космомага,Ваджра-гуру,Вдаль,Враги в нижнем астрале,Высшие достижения,Высший защитник,Высший космический целитель,Галактический чистильщик,Ганеша,Дождь жизни,Долби,Защита ментальных полей,Защитная оболочка,Защитная огненная оболочка,Защитная огненная спираль мага,Защитный скафандр,Зеркальная карма,Золотая жемчужина на блюде,Золотая печать Всевышнего,Золотой дворец Будды,Исполнитель,Когнат,Космический антибиотик,Космический генератор,Космический трансформатор,Космодром кристальный,Лезвие судьбы,Лотос счастья,Луна,Матрица коллабораций,Медитация Цеванг Ригдзин,Ментальная камфора,Модулятор ДНК,Молодость,Небесный инженер,Небесный телескоп,Нектар Будды,Нирвана,Огненный кристалл,Огненный лотос,Отбойник,Пирамида любви,Подъёмная сила,Расширитель,Реаниматор,Рокси,Салават,Силовой круг,Сладкий мёд,Солнце,Соломон,Сохам,Спираль управления небом,Стратос,Тройной,Ум тянется к Будде,Универсальный планетарный синтез,Универсальный поток вселенской любви,Флюид,Хрустальная пирамида,Шар счастья и развития,Шива Шакти,Шива в небесах,Шива-разрушитель,Яростный огонь
Олег Дробенко|50|12|1|
Таня Дробенко|50|12|1|Антифантом,Гелиус,Железный плащ самурая,Зоран,Исполнитель желаний,Полёт души Аха,Творческий бриллиант
Денис Ерасов|50|12|1|Вогс,Гарибас,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Нить Шивы,Огненные кольца,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спящий жрец,Стилс,Стоко,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Эйфорис
Наталья Гуденко|50|12|1|
Валерия Лоренс|51|7|4|Активатор,Анубис,Железный плащ самурая,Космический цилиндр,Матрица мироздания,Медитация Защита Шивы,Медитация Кунту Зангпо Гьялва Дупа,Медитация Цеванг Ригдзин,Медитация практики очищения — стослоговая мантра,Нить Шивы,Пушечный удар,Родовой навигатор,Солнце,Творческий бриллиант,Шива-разрушитель
Люда Кудряшова|50|12|0|Активатор,Анубис,Космический трансформатор,Салават
Максим Лещенко|50|12|0|ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Нить Шивы,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Эйфорис
Оля Доминова|50|12|0|Активатор
Лена Ушакова|46|11|4|Активатор,Антифантом,Анубис,Белый дракон,Божественный интеллект,Вихревое огненное кольцо,Вогс,Вязь,Гелиус,Грегори,Груви,Денежная гора,Достиус,Железный плащ самурая,Защита ментальных полей,Золотая жемчужина на блюде,Золотой винт,Зоран,Зулу,Иешуа,Исполнитель желаний,Кибаль,Крастиус,Крог,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Матрица мироздания,Медитация Защита Шивы,Медитация Кунту Зангпо Гьялва Дупа,Медитация Цеванг Ригдзин,Местоз,Моди,Молодость,Морэ фан,Мрисиус,Мёртвая голова,Небесный орёл,Нерушимая стена,Огненная воронка,Огненная гора,Огненные кольца,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Пикторс,Полёт души Аха,Программный модуль,Пушечный удар,Разер,Робсид,Родовой навигатор,Ротси,СТОРГЕ,Систус,Солнце,Спираль жизни,Спящий жрец,Стоко,Сутрикар,Творческий бриллиант,Торсон,Универсальный планетарный синтез,Упаковщик космической энергии,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива Шакти,Шива-разрушитель,Эйфорис
Сергей Цыганков|53|0|7|Активатор,Ваджра-гуру,Ганеша,Защита ментальных полей,Зеркальная карма,Космический трансформатор,Луна,Магнит,Медитация Цеванг Ригдзин,Ментальная камфора,Молодость,Нирвана,Ротси,Салават,Стоко,Шива-разрушитель,Яростный огонь
Ира Коробко|48|12|0|
Сергей Рудычев|48|12|0|Активатор,Космический трансформатор
Люда Бирюля|50|10|0|
Александр Гребенев|48|10|2|Активатор
Аня Тарасова|47|12|1|
Евгений Олейников|46|11|2|Активатор,Антифантом,Анубис,Белый дракон,Вязь,Гелиус,Денежная гора,Железный плащ самурая,Зоран,Иешуа,Исполнитель желаний,Космический трансформатор,Крастиус,Лесной морок,Летящий шаман,Магическое путешествие,Матрица мироздания,Молодость,Мрисиус,Небесный орёл,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Программный модуль,Пушечный удар,Родовой навигатор,Сфера силы,Творческий бриллиант,Упаковщик космической энергии,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий
Лена Галкина|47|11|1|Божественный интеллект,ВУЛЕО,Вогс,Вуст,Вэн,Вязь,Гарибас,Грегори,Груви,Денежная гора,Достиус,Золотой винт,Зулу,Кибаль,Космический трансформатор,Крафт,Крог,Кэгэтур,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Ментальная камфора,Местоз,Моди,Небесный орёл,Нерушимая стена,Нить Шивы,Огненные кольца,Огненный бубен,Ордо,Петля времени,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Эйфорис
Кристина Калюжа|47|11|1|Активатор
Света Шкюдитис|50|9|0|Солнце
Света Иванова|47|10|1|Активатор,Космический трансформатор
Армаан Граф|51|5|2|Груви,Золотой винт,Луна,Магнит,Моди,Нерушимая стена,Огненные кольца,Разер,СТОРГЕ
Лусине Граф|51|5|2|Белый дракон,Иешуа,Крастиус,Огненная воронка,Огненная гора,Огненный столб
Наталья Кулешова|44|12|1|
Люда Сидоренко|45|12|0|Активатор
Наталья Быстрова|43|12|2|
Аня Кипина|47|9|0|Защита ментальных полей,Медитация Цеванг Ригдзин,Ментальная камфора,Молодость,Салават
Алексей Дорн|42|12|1|Антифантом,Анубис,Белый дракон,Божественный интеллект,Вязь,Денежная гора,Железный плащ самурая,Зоран,Иешуа,Исполнитель желаний,Крастиус,Лесной морок,Летящий шаман,Магическое путешествие,Морэ фан,Мрисиус,Небесный орёл,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Полёт души Аха,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий
Евгений Сердюков|51|3|1|
Ира Фадеева|49|6|0|
Наталья Яковлева|43|12|0|
Вика Шиян|42|10|3|
Таня Ракинова|37|9|8|Активатор,Антифантом,Анубис,Белый дракон,ВУЛЕО,Вогс,Вуст,Вязь,Гарибас,Гелиус,Грегори,Груви,Денежная гора,Достиус,Золотой винт,Зоран,Зулу,Иешуа,Исполнитель желаний,Кибаль,Крастиус,Крафт,Крог,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Медитация принятия прибежища,Ментальная камфора,Местоз,Моди,Морэ фан,Мрисиус,Небесный орёл,Нерушимая стена,Нить Шивы,Огненная воронка,Огненная гора,Огненные кольца,Огненный бубен,Огненный столб,Око Алтая,Ордо,Паутина,Петля времени,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Эйфорис
Диана Петухова|37|11|6|Активатор,Антифантом,Белый дракон,Божественный интеллект,ВУЛЕО,Вихревое огненное кольцо,Вогс,Вуст,Вэн,Вязь,Гарибас,Гелиус,Грегори,Груви,Денежная гора,Достиус,Железный плащ самурая,Защита ментальных полей,Золотой винт,Зоран,Зулу,Иешуа,Исполнитель желаний,Кибаль,Космический тетрайдер,Крастиус,Крафт,Крог,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Ментальная камфора,Местоз,Моди,Молодость,Морэ фан,Мрисиус,Небесный орёл,Нерушимая стена,Нирвана,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Око Алтая,Ордо,Паутина,Петля времени,Пикторс,Полёт души Аха,Программный модуль,Разер,Робсид,Родовой навигатор,Ротси,СТОРГЕ,Салават,Систус,Солнце,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Творческий бриллиант,Торсон,Улео,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива Шакти,Эйфорис
Марина Чернова|42|10|2|ВУЛЕО,Вогс,Вэн,Грегори,Крафт,Крог,Медитация Будда Тонпа Шенраб Мивоче и Шенраб Джама,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Ордо,Робсид,Салават,Систус,Соломон,Спираль жизни,Стоко,Стопсик,Шива-разрушитель,Эйфорис
Света Кеба|44|7|3|Активатор,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Нить Шивы,Огненные кольца,Ордо,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Эйфорис
Алена Чернова|42|10|1|Эйфорис
Яна Ходанецкая|42|7|3|
Юра Фролов|38|12|2|Активатор,Божественный интеллект,Ваджра-гуру,Грегори,Груви,Достиус,Защита ментальных полей,Золотая жемчужина на блюде,Крог,Лесной морок,Луна,Магическое путешествие,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Молодость,Нирвана,Огненный бубен,Пикторс,Разер,Робсид,Салават,Систус,Солнце,Стоко,Фарго,Чистка событийной матрицы,Шаманский лес,Шива Шакти,Шива-разрушитель,Эйфорис
Наталья Грошева|46|6|0|Активатор,Антифантом,Анубис,Белый дракон,Божественный интеллект,ВУЛЕО,Ваджра-гуру,Вогс,Вуст,Вэн,Гарибас,Гелиус,Грегори,Груви,Денежная гора,Достиус,Железный плащ самурая,Защита ментальных полей,Золотой винт,Зоран,Зулу,Иешуа,Исполнитель желаний,Кибаль,Крастиус,Крафт,Крог,Лесной морок,Луна,Магическое путешествие,Магнит,Матрица мироздания,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Молодость,Мрисиус,Нерушимая стена,Нирвана,Огненная воронка,Огненная гора,Огненные кольца,Огненный бубен,Огненный столб,Око Алтая,Ордо,Паутина,Пикторс,Программный модуль,Пушечный удар,Разер,Робсид,Родовой навигатор,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Творческий бриллиант,Торсон,Улео,Упаковщик космической энергии,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Эйфорис,Яростный огонь
Люба Зайцева|43|8|1|Активатор,Божественный интеллект,Вязь,Денежная гора,Защита ментальных полей,Лесной морок,Летящий шаман,Магическое путешествие,Медитация Цеванг Ригдзин,Ментальная камфора,Молодость,Небесный орёл,Огненный бубен,Петля времени,Салават,Соломон,Чистка событийной матрицы,Шаманский лес,Шар путешествий
Паша Емельянов|48|3|0|
Марина Каркавцева|47|4|0|Анестезин,ВУЛЕО,Вуст,Вэн,Гарибас,Кравин,Крафт,Ордо,Стилс,Стопсик,Сторица,Улео
Юля Никитюк|41|9|0|Активатор,Анубис,Космический трансформатор,Ментальная камфора,Морэ фан,Салават,Соломон
Таня Яковлева|41|9|0|
Люба Лупешко|47|2|0|Активатор,Космический трансформатор,Медитация Цеванг Ригдзин,Ментальная камфора,Салават,Соломон
Лилия Тимофеева|32|12|4|Активатор,Анубис,Золотой винт,Космический трансформатор,Луна,Магнит,Местоз,Моди,Морэ фан,Нерушимая стена,Нить Шивы,Огненные кольца,СТОРГЕ,Стоко,Торсон
Лена Владимировна|39|8|1|
Галина Генадьевна|47|0|0|
Таня Юдина|40|5|1|Будда Альфа,Будда Гамма,Будда Нага,Вихревое огненное кольцо,Гротсиус,Пирамида Шивы,Сейд Лотос,Сфера силы,Тройной обогреватель
Альфред Якупов|39|4|3|ВУЛЕО,Вогс,Вуст,Вэн,Грегори,Груви,Достиус,Зулу,Кибаль,Крафт,Крог,Ментальная камфора,Местоз,Моди,Нить Шивы,Ордо,Пикторс,Разер,Робсид,Ротси,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сутрикар,Торсон,Тройной обогреватель,Улео,Фарго,Эйфорис
Жамантаева Шолпан|42|2|0|
Лидия Павленко|31|12|0|
Вика Лашкарава|39|3|1|
Лена Кудеярова|36|6|1|Вихревое огненное кольцо,Золотая жемчужина на блюде,Солнце
Лена Сафонова|35|5|3|Активатор,Антифантом,Анубис,Белый дракон,Гелиус,Долби,Железный плащ самурая,Зоран,Иешуа,Исполнитель,Когнат,Космический трансформатор,Крастиус,Матрица мироздания,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Мрисиус,Нить Шивы,Огненная гора,Око Алтая,Отбойник,Паутина,Пирамида Шивы,Программный модуль,Пушечный удар,Родовой навигатор,Рокси,Салават,Соломон,Стратос,Творческий бриллиант,Упаковщик космической энергии,Флюид,Ханг
Саша Личман|28|7|8|Антифантом,Анубис,Белый дракон,Божественный интеллект,Ваджра-гуру,Гелиус,Груви,Защита ментальных полей,Золотой винт,Зоран,Иешуа,Исполнитель желаний,Крастиус,Крог,Лесной морок,Луна,Магическое путешествие,Магнит,Матрица мироздания,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Медитация практики очищения — стослоговая мантра,Молодость,Мрисиус,Нирвана,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Око Алтая,Ордо,Паутина,Пикторс,Пирамида Шивы,Программный модуль,Пушечный удар,Робсид,Родовой навигатор,СТОРГЕ,Стоко,Стопсик,Творческий бриллиант,Упаковщик космической энергии,Ханг,Чистка событийной матрицы,Шаманский лес
Юля Щегольская|26|12|3|Божественный интеллект,Вогс,Вэн,Вязь,Грегори,Груви,Денежная гора,Достиус,Золотой винт,Зулу,Кибаль,Крафт,Крог,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Небесный орёл,Нерушимая стена,Нить Шивы,Огненные кольца,Огненный бубен,Петля времени,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Стоко,Стопсик,Сутрикар,Торсон,Фарго,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива-разрушитель,Эйфорис
Люда Ивлиева|26|12|3|ВУЛЕО,Вуст,Гарибас,Кибаль,Крафт,Крог,Местоз,Нить Шивы,Ордо,Робсид,Салават,Соломон,Стилс,Стопсик,Сторица,Улео
Нейля Айметова|35|3|0|
Ната Жук|29|7|2|
Радослава Йовчева|33|5|0|
Настя Холмова|31|7|0|
Андрей Яценко|34|1|2|Защита ментальных полей,Луна,Молодость,Ротси
Степа Фомичев|26|11|0|
Добромира Полименова|31|5|1|
Юля Кононова|29|7|0|
Ира Кошкина|26|9|0|Вуст,Грегори,Груви,Золотой винт,Зулу,Крог,Луна,Магнит,Ментальная камфора,Местоз,Нерушимая стена,Огненные кольца,Пикторс,Робсид,Ротси,СТОРГЕ,Салават,Соломон,Спящий жрец,Стоко,Сутрикар,Торсон,Эйфорис
Павлина Шевченко|29|6|0|
Лидия Чукина|23|9|2|Активатор,Анубис,Вязь,Денежная гора,Космический трансформатор,Лесной морок,Летящий шаман,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Нить Шивы,Петля времени,Салават,Соломон,Шаманский лес,Шар путешествий,Шар счастья и развития,Шива-разрушитель
Лена Коносевич|21|12|0|Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Пикторс,Ротси,СТОРГЕ,Салават,Солнце,Соломон,Торсон,Фарго,Шива Шакти
Денис Трофимович|25|5|3|Божественный интеллект,Вязь,Грегори,Денежная гора,Достиус,Золотой винт,Зулу,Кибаль,Крог,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Моди,Нерушимая стена,Огненные кольца,Огненный бубен,Петля времени,Робсид,Ротси,СТОРГЕ,Систус,Спящий жрец,Стоко,Торсон,Фарго,Чистка событийной матрицы,Шаманский лес,Шар путешествий
Света Кириченко|21|11|1|Гарибас,Ментальная камфора,Нить Шивы,Салават,Соломон,Сторица
Кирилл Кустов|22|11|0|
Марина Трубникова|18|12|2|Гарибас,Крафт,Морэ фан,Нить Шивы,Ордо,Салават,Соломон,Стилс,Стопсик,Сторица,Улео
Инна Дергачева|17|9|5|Активатор,Антифантом,Анубис,Белый дракон,Божественный интеллект,Ваджра-гуру,Вязь,Гелиус,Грегори,Груви,Денежная гора,Достиус,Железный плащ самурая,Защита ментальных полей,Золотой винт,Зоран,Зулу,Иешуа,Исполнитель желаний,Кибаль,Крастиус,Крог,Луна,Магическое путешествие,Магнит,Матрица мироздания,Ментальная камфора,Местоз,Моди,Молодость,Морэ фан,Мрисиус,Мёртвая голова,Нерушимая стена,Нирвана,Огненная воронка,Огненная гора,Огненные кольца,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Пикторс,Программный модуль,Пушечный удар,Разер,Родовой навигатор,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спящий жрец,Стоко,Творческий бриллиант,Торсон,Упаковщик космической энергии,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шар счастья и развития,Яростный огонь
Александра Личман|26|5|0|Зулу,Кибаль,Местоз,Ротси,Спящий жрец,Торсон
Драгана Чакыч|20|7|4|Анубис,Железный плащ самурая,Родовой навигатор,Упаковщик космической энергии
Ира Рохоева|29|2|0|
Таня Назаренко|31|0|0|
Люда Гапичева|31|0|0|
Оксана Сажина|26|3|1|Божественный интеллект,Вязь,Денежная гора,Золотая жемчужина на блюде,Лесной морок,Летящий шаман,Магическое путешествие,Медитация Защита Шивы,Небесный орёл,Огненный бубен,Петля времени,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива-разрушитель
Алексей Матренников|25|3|2|
Тиит Луигас|28|1|0|
Лена Камардина|16|11|2|Активатор,Антифантом,Анубис,Белый дракон,Божественный интеллект,Вогс,Вэн,Вязь,Гелиус,Денежная гора,Железный плащ самурая,Золотая жемчужина на блюде,Зоран,Иешуа,Исполнитель желаний,Космический трансформатор,Крастиус,Крафт,Лесной морок,Летящий шаман,Магическое путешествие,Матрица мироздания,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Морли,Морэ фан,Мрисиус,Нить Шивы,Огненная воронка,Огненная гора,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Программный модуль,Пушечный удар,Робсид,Родовой навигатор,Салават,Спираль жизни,Стопсик,Сутрикар,Творческий бриллиант,Упаковщик космической энергии,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива Шакти,Шива-разрушитель,Эйфорис
Вера Кудрина|24|4|1|
Арайлым Шарипова|22|3|4|ВУЛЕО,Вогс,Вэн,Гарибас,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Фарго,Эйфорис
Ната Муляр|22|5|2|Активатор,Анубис,Защита ментальных полей,Исполнитель желаний,Ментальная камфора,Местоз,Молодость,Мрисиус,Нить Шивы,Око Алтая,Паутина,Салават,Соломон,Стоко
Ира Михайлова|25|4|0|
Юля Казакова|28|0|1|
Александр Репкин|10|12|7|Аватар,Активатор,Антидепрессант,Анубис,Астероид,Астральный замок,Белый поток,Боевые копья космомага,Вдаль,Враги в нижнем астрале,Высшие достижения,Высший защитник,Высший космический целитель,Галактический чистильщик,Дождь жизни,Долби,Защита ментальных полей,Защитная оболочка,Защитная огненная оболочка,Защитная огненная спираль мага,Защитный скафандр,Зеркальная карма,Золотая жемчужина на блюде,Золотая печать Всевышнего,Золотой дворец Будды,Исполнитель,Когнат,Космический антибиотик,Космический генератор,Космический трансформатор,Космодром кристальный,Лезвие судьбы,Лотос счастья,Медитация Цеванг Ригдзин,Ментальная камфора,Ментальный огонь,Модулятор ДНК,Молодость,Морэ фан,Небесный инженер,Небесный телескоп,Нектар Будды,Неприступная крепость,Огненный кристалл,Огненный лотос,Отбойник,Подъёмная сила,Программирующий платиновый шар,Разящий луч,Растворитель,Расширитель,Реаниматор,Рокси,Салават,Силовой круг,Сладкий мёд,Солнце,Соломон,Стелла,Стратос,Тройной,Ум тянется к Будде,Универсальный планетарный синтез,Универсальный поток вселенской любви,Флюид,Шар счастья и развития,Шива Шакти,Шива-разрушитель,Яростный огонь
Анна Понамарева|26|2|0|
Анна Дубкова|25|1|0|ВУЛЕО,Вогс,Грегори,Груви,Достиус,Защита ментальных полей,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Местоз,Моди,Молодость,Нерушимая стена,Нирвана,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Систус,Спираль жизни,Спящий жрец,Стоко,Стопсик,Сутрикар,Торсон,Фарго,Эйфорис
Настя Долгополова|11|10|5|Анубис,Белый дракон,Защита ментальных полей,Золотой винт,Зулу,Кибаль,Крог,Лесной морок,Луна,Магнит,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Медитация четырёх главных ушедших в блаженство,Местоз,Молодость,Морэ фан,Нерушимая стена,Нить Шивы,Огненная гора,Огненные кольца,Огненный бубен,Пикторс,Ротси,СТОРГЕ,Спящий жрец,Торсон,Шаманский лес,Шива-разрушитель
Александр Григорьев|14|12|0|
Марина Кузнецова|24|1|1|Активатор
Света Яшина|5|12|8|Активатор,Анубис,Астероид,Астральный замок,Белый поток,Боевые копья космомага,Ваджра-гуру,Высшие достижения,Ганеша,Дождь жизни,Защита ментальных полей,Защитная оболочка,Защитная огненная оболочка,Защитная огненная спираль мага,Зелёный целительский шар,Зеркальная карма,Золотая печать Всевышнего,Золотой дворец Будды,Космический трансформатор,Лотос счастья,Луна,Магнит,Медитация Цеванг Ригдзин,Ментальная камфора,Молодость,Небесный инженер,Небесный телескоп,Нектар Будды,Нирвана,Пирамида любви,Программирующий платиновый шар,Разящий луч,Растворитель,Расширитель,Реаниматор,Ротси,Салават,Солнце,Соломон,Сохам,Спираль управления небом,Стоко,Ум тянется к Будде,Ханг,Хрустальная пирамида,Шар счастья и развития,Шива в небесах,Шива-разрушитель,Яростный огонь
Таня Грасмик|19|4|1|
Лена Косовская|13|4|7|Гарибас,Золотая жемчужина на блюде,Крафт,Ментальная камфора,Нить Шивы,Ордо,Салават,Соломон,Стилс,Стопсик,Сторица,Улео,Шива Шакти
Оля Хмель|12|11|0|Активатор
Юля Конова|19|4|0|Активатор,Будда Бета,Вуст,Гарибас,Ментальная камфора,Нить Шивы,Ордо,Салават,Соломон,Стилс,Сторица,Улео
Добромира|16|4|3|Аватар,Активатор,Антидепрессант,Астероид,Вдаль,Высший защитник,Высший космический целитель,Долби,Защитный скафандр,Исполнитель,Когнат,Космический генератор,Космический трансформатор,Космодром кристальный,Лезвие судьбы,Медитация Цеванг Ригдзин,Ментальная камфора,Ментальный огонь,Модулятор ДНК,Неприступная крепость,Отбойник,Подъёмная сила,Рокси,Салават,Силовой круг,Сладкий мёд,Солнце,Соломон,Стелла,Стратос,Тройной,Универсальный планетарный синтез,Универсальный поток вселенской любви,Флюид,Шар счастья и развития
Габриэлла Лука|22|0|0|
Света Ефимова|20|2|0|
Олег Цыгаркин|21|0|0|
Даша Чукина|19|1|1|Активатор,Гарибас,Ордо,Салават,Сторица,Улео
Таня Коробейникова|16|5|0|
Вадим Трохов|14|6|0|Астероид,Высший защитник,Высший космический целитель,Исполнитель,Медитация Цеванг Ригдзин,Отбойник,Сладкий мёд,Стратос,Универсальный планетарный синтез,Универсальный поток вселенской любви
Лена Шабарина|11|8|0|
Оксана Савельева|15|4|0|Активатор,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Защита ментальных полей,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Медитация Защита Шивы,Ментальная камфора,Местоз,Моди,Молодость,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Шива-разрушитель,Эйфорис
Ира Щаникова|12|5|2|Аватар,Активатор,Антидепрессант,Астероид,Вдаль,Высший защитник,Высший космический целитель,Галактический чистильщик,Ганеша,Долби,Защита ментальных полей,Защитный скафандр,Золотая жемчужина на блюде,Золотой дворец Будды,Исполнитель,Космический антибиотик,Космический генератор,Космический трансформатор,Космодром кристальный,Лезвие судьбы,Лотос счастья,Матрица коллабораций,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Медитация четырёх главных ушедших в блаженство,Ментальный огонь,Модулятор ДНК,Молодость,Нектар Будды,Нирвана,Огненный кристалл,Отбойник,Пирамида любви,Расширитель,Реаниматор,Рокси,Силовой круг,Солнце,Сохам,Спираль управления небом,Стелла,Стратос,Тройной,Ум тянется к Будде,Универсальный планетарный синтез,Универсальный поток вселенской любви,Флюид,Хрустальная пирамида,Шар счастья и развития,Шива Шакти,Шива в небесах,Шива-разрушитель,Яростный огонь
Люда Батурко|13|4|2|Активатор,Денежная гора,Лесной морок,Магическое путешествие,Медитация Цеванг Ригдзин,Огненный бубен,Чистка событийной матрицы,Шаманский лес,Шива-разрушитель
Астриде Скулме|12|6|0|
Евгения Савина|8|10|0|
Алексис|5|10|3|Ганеша,Защита ментальных полей,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Нирвана,Расширитель,Салават,Сохам,Шива в небесах,Шива-разрушитель,Яростный огонь
Надя Тен|5|10|3|ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Эйфорис
Люба Алексеева|11|4|2|Активатор,Божественный интеллект,Вязь,Денежная гора,Лесной морок,Магическое путешествие,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Небесный орёл,Нить Шивы,Огненный бубен,Петля времени,Солнце,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива-разрушитель
Айнура Шарипова|3|8|6|ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Кравин,Крафт,Крог,Магнит,Ментальная камфора,Нерушимая стена,Огненные кольца,Ордо,Робсид,СТОРГЕ,Салават,Солнце,Соломон,Спираль жизни,Стилс,Стопсик,Сторица,Сутрикар,Улео,Фарго,Шива Шакти,Эйфорис
Таня Ежикеева|13|3|0|
Алексей Срибный|7|9|0|Активатор,Анубис,Стоко,Яростный огонь
Юля Бычкова|16|0|0|
Ира Пустоселова|11|4|0|
Арай Шарипова|11|3|1|Активатор
Лена Волкова|14|0|1|Аватар,Антидепрессант,Антифантом,Анубис,Астероид,Божественный интеллект,Вдаль,Высший защитник,Высший космический целитель,Вязь,Гелиус,Денежная гора,Долби,Железный плащ самурая,Защитный скафандр,Исполнитель,Когнат,Космический генератор,Космический тетрайдер,Космический трансформатор,Космодром кристальный,Лезвие судьбы,Лесной морок,Летящий шаман,Магическое путешествие,Матрица мироздания,Ментальная камфора,Ментальный огонь,Модулятор ДНК,Молодость,Неприступная крепость,Огненный бубен,Отбойник,Петля времени,Подъёмная сила,Программный модуль,Пушечный удар,Родовой навигатор,Рокси,Салават,Силовой круг,Солнце,Соломон,Стелла,Стратос,Творческий бриллиант,Тройной,Универсальный планетарный синтез,Универсальный поток вселенской любви,Упаковщик космической энергии,Флюид,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шар счастья и развития
Валя Зирбернагель|2|12|1|Активатор,Анубис,Железный плащ самурая,Космический цилиндр,Матрица мироздания,Медитация Защита Шивы,Медитация четырёх главных ушедших в блаженство,Нить Шивы,Пушечный удар,Родовой навигатор,Творческий бриллиант,Шива-разрушитель
Алла Сосновских|7|7|0|
Света Даниелян|13|1|0|ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Груви,Крафт,Луна,Магнит,Моди,Ордо,Разер,Робсид,Спираль жизни,Стилс,Стопсик,Сторица,Сутрикар,Улео,Эйфорис
Мария Харитонова|14|0|0|
Андрей Леонидов|7|6|1|Анестезин,Гарибас,Зулу,Кибаль,Крафт,Крог,Местоз,Морли,Ордо,Пикторс,Робсид,Ротси,Салават,Спящий жрец,Стоко,Стопсик,Сторица,Торсон,Улео
Анна Стрелецка|13|1|0|
Эдуард Никитсин|1|11|2|Гарибас,Ментальная камфора,Нить Шивы,Салават,Соломон,Сторица
Настя Цимбал|1|11|2|ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Нить Шивы,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Эйфорис
Света Дмитриева|3|10|0|
Лена Кашина|10|2|1|Будда Бета,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Местоз,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Эйфорис
Антон Переладов|8|5|0|Активатор,Достиус,Золотой винт,Зулу,Крафт,Луна,Магнит,Местоз,Нерушимая стена,Огненные кольца,Робсид,Ротси,СТОРГЕ,Салават,Спираль жизни,Спящий жрец,Торсон
Лилия Полякова|7|5|1|Будда Нага,Вихревое огненное кольцо,Гротсиус,Пирамида Шивы,Сфера силы,Тройной обогреватель
Оля Морозова|12|0|0|
Настя Матвеева|9|2|0|Ментальная камфора,Салават,Соломон
Лена Дубровина|11|0|0|
Нина Подлипняк|8|3|0|
Оля Максимова|6|5|0|
Катя Яцура|8|3|0|ВУЛЕО,Вуст,Вэн,Гарибас,Золотая жемчужина на блюде,Крафт,Ментальная камфора,Ордо,Салават,Солнце,Соломон,Спираль жизни,Стилс,Стопсик,Сторица,Улео,Шива Шакти
Таня Токарева|8|3|0|
Лена Охотникова|0|11|0|
Ира Гурина|9|1|0|ВУЛЕО,Вогс,Вэн,Кибаль,Крафт,Крог,Робсид,Спираль жизни,Сутрикар,Эйфорис
Алена Сивова|10|0|0|Достиус,Кибаль,Крог,Местоз,Моди,Пикторс,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спящий жрец,Стоко,Торсон,Эйфорис
Таня Рубанкова|7|3|0|Медитация Цеванг Ригдзин,Шива-разрушитель
Алина Абсултанова|8|1|1|
Дмитрий Броди|8|1|1|Будда Альфа,Будда Бета,Будда Гамма,Будда Нага,Вихревое огненное кольцо,Гротсиус,Пирамида Шивы,Сейд Лотос,Сфера силы,Тройной обогреватель
Елени Монокроусси|0|10|0|
Наиль Зинатуллин|9|0|0|
Оля Антонова|7|2|0|
Шабалина Оксана|7|2|0|
Ира Сорока|0|8|1|Активатор,Белый дракон,Божественный интеллект,ВУЛЕО,Вогс,Вуст,Вэн,Вязь,Грегори,Груви,Денежная гора,Достиус,Золотой винт,Зоран,Зулу,Иешуа,Исполнитель желаний,Кибаль,Космический трансформатор,Крастиус,Крафт,Лесной морок,Летящий шаман,Луна,Магическое путешествие,Магнит,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Мрисиус,Нерушимая стена,Огненная воронка,Огненная гора,Огненные кольца,Огненный бубен,Огненный столб,Око Алтая,Паутина,Петля времени,Разер,Робсид,Ротси,СТОРГЕ,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Сутрикар,Торсон,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Эйфорис
Ева|2|0|7|ВУЛЕО,Вуст,Вэн,Гарибас,Зулу,Кибаль,Кравин,Крафт,Крог,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Ордо,Пикторс,Робсид,Ротси,Салават,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Шива-разрушитель
Путимир|3|0|6|Белый дракон,Ваджра-гуру,Ганеша,Защита ментальных полей,Зеркальная карма,Зоран,Луна,Медитация Цеванг Ригдзин,Молодость,Нирвана,Программный модуль,Ротси,Стоко,Творческий бриллиант,Упаковщик космической энергии,Яростный огонь
Таня Камнева|5|3|0|Грегори,Груви,Достиус,Зулу,Кибаль,Луна,Местоз,Моди,Пикторс,Разер,Ротси,Систус,Спящий жрец,Торсон,Фарго
Шолпан Жамантаева|8|0|0|Активатор,Золотая жемчужина на блюде,Солнце,Шива Шакти
Наталья Купцова|6|2|0|Гарибас,Ордо,Салават,Стопсик,Сторица,Улео
Валя Перепускова|6|2|0|
Ира Даутова|4|4|0|
Сергей Климаков|0|8|0|Золотая жемчужина на блюде,Шива Шакти
Руслан Габец|2|0|6|Антидепрессант,Астероид,Высший защитник,Высший космический целитель,Защита ментальных полей,Исполнитель,Медитация Цеванг Ригдзин,Сладкий мёд,Универсальный планетарный синтез,Универсальный поток вселенской любви
Влад Зенов|7|0|0|Активатор,Ваджра-гуру,Защита ментальных полей,Космический трансформатор,Луна,Ментальная камфора,Молодость,Нирвана,Салават,Соломон
Лена Хлынина|7|0|0|Ментальная камфора,Салават,Соломон
Люба Котлова|6|1|0|
Гульшат Садардинова|3|4|0|
Оксана Кутлукова|3|0|4|Активатор,Белый поток,Ваджра-гуру,Враги в нижнем астрале,Высшие достижения,Галактический чистильщик,Ганеша,Дождь жизни,Защита ментальных полей,Защитная оболочка,Защитная огненная оболочка,Защитная огненная спираль мага,Зелёный целительский шар,Зеркальная карма,Золотая жемчужина на блюде,Золотой дворец Будды,Космический антибиотик,Космический трансформатор,Лотос счастья,Луна,Ментальная камфора,Молодость,Небесный инженер,Небесный телескоп,Нектар Будды,Нирвана,Огненный кристалл,Пирамида любви,Программирующий платиновый шар,Разящий луч,Растворитель,Реаниматор,Ротси,Салават,Солнце,Соломон,Сохам,Спираль управления небом,Стоко,Ум тянется к Будде,Хрустальная пирамида,Шар счастья и развития,Шива в небесах,Шива-разрушитель,Яростный огонь
Катя Симонова|7|0|0|
Таня Костицина|2|5|0|
Дима Ким|7|0|0|
Лена Михайличенко|1|5|1|Анубис,Грегори,Груви,Достиус,Зулу,Луна,Магнит,Морэ фан,Ордо,Пикторс,Салават,Спираль жизни,Спящий жрец,Стопсик,Улео,Фарго,Эйфорис
Надежда Бочагова|7|0|0|
Алексей Солнышков|0|7|0|Активатор
Настя Пащенко|0|5|2|Гарибас,Ментальная камфора,Нить Шивы,Салават,Соломон,Сторица
Ирина Веннергрунд|5|1|0|ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Эйфорис
Оксана Шабалина|3|1|2|Активатор,ВУЛЕО,Вогс,Вуст,Вэн,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Космический трансформатор,Крог,Луна,Магнит,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Пикторс,Робсид,Ротси,СТОРГЕ,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Сутрикар,Торсон,Фарго,Шива-разрушитель,Эйфорис
Наталья Зенова|5|0|0|
Алекс Саитадзе|4|1|0|
Люда Моруз|3|0|2|Активатор,Белый дракон,Вязь,Золотой винт,Зулу,Иешуа,Космический трансформатор,Лесной морок,Летящий шаман,Магнит,Медитация Защита Шивы,Медитация Цеванг Ригдзин,Нерушимая стена,Огненная гора,Огненные кольца,Огненный бубен,Око Алтая,Паутина,Петля времени,СТОРГЕ,Спящий жрец,Торсон,Ханг,Чистка событийной матрицы,Шаманский лес,Шар путешествий,Шива-разрушитель
Света Шатц|3|2|0|
Таня Лыжова|3|2|0|
Тамара Левашова|1|4|0|
Лена Зорькина|2|2|1|Будда Альфа,Будда Нага,Будда Сигма,Вихревое огненное кольцо,Гротсиус,Пирамида Шивы,Сейд Лотос,Сфера силы,Тройной обогреватель
Ксения Гомонова|0|5|0|
Ирина Виннергрунд|4|0|0|
Манчук Джумагулова|4|0|0|
Женя Олейников|3|1|0|Долби,Защита ментальных полей,Когнат,Молодость,Отбойник,Рокси,Флюид
Юлия Кононова|3|1|0|
Люда Мурашева|4|0|0|
Ира Горда|3|0|1|Анестезин,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Нить Шивы,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Шива Шакти,Эйфорис
Алекс Головченко|2|1|1|
Оля Соцкова|3|1|0|
Лена Файзулина|3|1|0|
Ира Корниенко|3|1|0|
Наташа Любчик|1|3|0|Божественный интеллект,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Денежная гора,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Кибаль,Крафт,Крог,Лесной морок,Луна,Магическое путешествие,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Нить Шивы,Огненные кольца,Огненный бубен,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Чистка событийной матрицы,Шаманский лес,Шива Шакти,Эйфорис
Лена Романенко|3|0|0|
Алексей Хлынин|3|0|0|
Жамиля Ни|3|0|0|
Алена Ивановская|3|0|0|
Валентина Лопарева|1|2|0|
Люда Морозова|2|0|1|
Анна Броди|1|2|0|
Катя Захарова|3|0|0|
Лариса Жогликова|2|1|0|Гелиус,Железный плащ самурая,Программный модуль,Родовой навигатор,Творческий бриллиант
Марина Казакова|1|2|0|
Алла Прокопенко|1|2|0|
Андрей Эрхардт|2|1|0|
Игорь Беличко|1|2|0|
Виталий Бутенко|1|2|0|Активатор,Анестезин,ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Груви,Достиус,Золотой винт,Кибаль,Космический трансформатор,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Робсид,СТОРГЕ,Салават,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Улео,Фарго,Эйфорис
Виктор Николаенко|0|3|0|
Света Блоцкая|0|3|0|
Александра Зенина|2|0|0|
Света Чернецкая|2|0|0|
Валя Козуб|2|0|0|
Николай Михайличенко|2|0|0|
Ирина Ручушкина|2|0|0|
Жанна Гусева|2|0|0|Анестезин,Гарибас,Кибаль,Ментальная камфора,Огненные кольца,Ордо,СТОРГЕ,Салават,Систус,Стопсик,Сторица,Сутрикар,Улео
Лиза Рудычева|2|0|0|
Таня Федун|2|0|0|
Ирина Парамонова|2|0|0|
Александр Парфиненко|0|1|1|Аватар,Астероид,Вдаль,Высший защитник,Высший космический целитель,Защита ментальных полей,Защитный скафандр,Когнат,Космодром кристальный,Ментальная камфора,Модулятор ДНК,Молодость,Отбойник,Салават,Силовой круг,Сладкий мёд,Солнце,Соломон,Стелла,Тройной,Универсальный планетарный синтез,Универсальный поток вселенской любви
Нелли Эрвлад|0|2|0|
Гомонова Ксения|0|2|0|
Михаил Ежикеев|0|2|0|Вогс,Вэн,Достиус,Зулу,Кибаль,Луна,Огненные кольца,Ордо,Разер,Робсид,Салават,Систус,Соломон,Стилс,Стопсик,Сторица,Сутрикар,Улео
Галина Трасцин|1|1|0|
Александр Сосновских|0|2|0|ВУЛЕО,Вогс,Вуст,Грегори,Достиус,Зулу,Кибаль,Ментальная камфора,Местоз,Нить Шивы,Пикторс,Ротси,Систус,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Сутрикар,Торсон,Фарго,Эйфорис
Мария Белл|0|2|0|
Люда Курицина|1|0|0|
Руслан  Ци|1|0|0|
Ирина Ярофеева|1|0|0|
Илья Ястребов|1|0|0|
Мария Арт|1|0|0|
Анна Шишнева|1|0|0|
Инна Боляева|1|0|0|
Валентина Дрозд|1|0|0|
Яна Боброва|1|0|0|
Алексей Шоповалов|1|0|0|
Алексей Шаповалов|1|0|0|
Юля Б|1|0|0|
Юля Соловьева|1|0|0|
Яна Ходнацекая|1|0|0|
Лена Коржик|1|0|0|
Жанна Болдырева|1|0|0|
Жанна Болыдрева|1|0|0|
Наталья Васелькова|1|0|0|
Самал Казмагамбетова|1|0|0|
Надя Волкова|1|0|0|Салават,Соломон
Таня Исаева|1|0|0|
Евгений Шлыков|1|0|0|
Анна Гребенев|1|0|0|
Тамара Мазуренко|1|0|0|
Виктория Поздянкова|1|0|0|
Нелли Эльвард|1|0|0|
Надежда Богачева|1|0|0|
Нина Потемина|1|0|0|
Вероника Кудрина|1|0|0|
Наталья Ромашова|1|0|0|
Люда Вершинина|1|0|0|
Регина Бесчастнова|1|0|0|
Лука Габриэлла|1|0|0|
Нелли Ервлад|0|1|0|
Лена Завгородняя|0|1|0|
Алена Абаленская|0|1|0|
Вальтер Эрвлад|0|1|0|
Елизавета Рудычева|0|1|0|
Наталья Зозулина|0|0|1|
Оля Ростовская|0|1|0|Активатор,Анубис,Божественный интеллект,ВУЛЕО,Вогс,Вуст,Вэн,Грегори,Груви,Достиус,Золотая жемчужина на блюде,Золотой винт,Зулу,Крафт,Крог,Лесной морок,Луна,Магнит,Ментальная камфора,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стопсик,Сутрикар,Торсон,Улео,Фарго,Ханг,Чистка событийной матрицы,Шаманский лес,Шива Шакти,Эйфорис
Юля Шарапова|0|0|1|Будда Альфа,Будда Нага,Будда Сигма,Вихревое огненное кольцо,Гротсиус,Пирамида Шивы,Сейд Лотос,Сфера силы,Тройной обогреватель
Наталья Мигун|0|1|0|
Наталья Германия|0|1|0|
Денис Евстифейкин|0|0|1|Активатор,Будда Альфа,Будда Гамма,Будда Нага,Будда Сигма,Вихревое огненное кольцо,Гротсиус,Пирамида Шивы,Сейд Лотос,Сфера силы
Катя Каменских|0|1|0|
Виктория Позднякова|0|1|0|
Замира Омарова|0|1|0|
Ира Викол|0|1|0|Активатор,Летящий шаман,Магическое путешествие,Медитация Цеванг Ригдзин,Медитация четырёх главных ушедших в блаженство,Ментальная камфора,Салават,Универсальный планетарный синтез,Шар путешествий,Шива-разрушитель
Павел Иванов|0|0|1|
Дима Чернявский|0|1|0|ВУЛЕО,Вогс,Вуст,Вэн,Гарибас,Грегори,Груви,Достиус,Золотой винт,Зулу,Кибаль,Крафт,Крог,Луна,Магнит,Ментальная камфора,Местоз,Моди,Нерушимая стена,Огненные кольца,Ордо,Пикторс,Разер,Робсид,Ротси,СТОРГЕ,Салават,Систус,Солнце,Соломон,Спираль жизни,Спящий жрец,Стилс,Стоко,Стопсик,Сторица,Сутрикар,Торсон,Улео,Фарго,Эйфорис
Люба Ефремова|0|1|0|Аватар,Антидепрессант,Астероид,Высший защитник,Высший космический целитель,Лезвие судьбы,Ментальная камфора,Ментальный огонь,Неприступная крепость,Салават,Соломон,Универсальный планетарный синтез,Универсальный поток вселенской любви
Русик Габец|1|0|0|
Алина Сентякова|0|1|0|
Диана Якушева|0|1|0|
Татьяна Соловьева|0|1|0|
Алена Ибрагимова|1|0|0|Активатор,ВУЛЕО,Вогс,Вуст,Вэн,Крафт,Ментальная камфора,Нить Шивы,Ордо,Робсид,Салават,Соломон,Спираль жизни,Сторица,Сутрикар
`;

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
.btn-export-card {
  background: rgba(16,185,129,0.15); color: #10b981; border: 1px solid rgba(16,185,129,0.3);
  padding: 4px 10px; border-radius: 6px; cursor: pointer; font-size: 0.78rem; white-space: nowrap;
}
.btn-export-card:hover { background: rgba(16,185,129,0.25); }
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

/* All sonastroykas */
.sonastr-list { display: flex; flex-wrap: wrap; gap: 4px; max-height: 300px; overflow-y: auto; }
.sonastr-tag {
  padding: 3px 8px; border-radius: 4px; font-size: 0.75rem;
  background: rgba(100,116,139,0.2); color: var(--text-secondary);
  border: 1px solid transparent;
}
.sonastr-tag.catalog {
  background: rgba(124,58,237,0.15); color: #a78bfa;
  border-color: rgba(124,58,237,0.3);
}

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

/* Sales tab */
.sales-page { display: flex; flex-direction: column; gap: 16px; }
.sales-filters { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; margin-bottom: 8px; }
.sales-filter-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.sales-filter-group label { color: var(--text-secondary); font-size: 0.85rem; white-space: nowrap; }
.sales-date-input {
  background: var(--bg-secondary); color: var(--text-primary); border: 1px solid #334155;
  border-radius: 8px; padding: 6px 10px; font-size: 0.85rem;
}
.sales-legend { display: flex; gap: 16px; margin-bottom: 8px; }
.sales-legend-item { display: flex; align-items: center; gap: 6px; font-size: 0.8rem; color: var(--text-secondary); }
.add-payment-form { display: flex; flex-direction: column; gap: 12px; }
.payment-row { display: grid; grid-template-columns: 2fr 1fr 1fr 2fr; gap: 12px; }
.payment-field { display: flex; flex-direction: column; gap: 4px; }
.payment-field label { font-size: 0.8rem; color: var(--text-secondary); }
.payment-field input {
  background: var(--bg-secondary); color: var(--text-primary); border: 1px solid #334155;
  border-radius: 8px; padding: 8px 10px; font-size: 0.9rem;
}
.btn-del-pay {
  background: none; border: none; cursor: pointer; font-size: 0.9rem; opacity: 0.5;
  transition: opacity 0.2s;
}
.btn-del-pay:hover { opacity: 1; }

@media (max-width: 700px) {
  .payment-row { grid-template-columns: 1fr; }
  .sales-filters { flex-direction: column; align-items: flex-start; }
}
</style>`;
