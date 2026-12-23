import { get, set } from '../data/store.js';
import { getUser, isAuthenticated } from '../data/auth.js';

const TABS = [
  { id: 'diary', label: 'Дневник состояния' },
  { id: 'sleep', label: 'Трекер сна' },
  { id: 'reminders', label: 'Напоминания' },
  { id: 'calendar', label: 'Календарь ритуалов' }
];

const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const WEEKDAYS = ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];

function today() {
  return new Date().toISOString().slice(0, 10);
}

function colorForValue(val) {
  if (val <= 3) return '#ef4444';
  if (val <= 5) return '#f59e0b';
  if (val <= 7) return '#10b981';
  return '#06b6d4';
}

function renderTabs(activeTab) {
  return `<nav class="cab-tabs">${TABS.map(t =>
    `<button class="cab-tab ${t.id === activeTab ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`
  ).join('')}</nav>`;
}

function renderDiary() {
  const entries = get('diaryEntries') || [];
  return `
    <div class="diary-tab">
      <form class="diary-form" id="diaryForm">
        <div class="form-row">
          <label>Дата<input type="date" name="date" value="${today()}" required></label>
        </div>
        <div class="form-row slider-row">
          <label>Эмоции: <span id="emotionVal">5</span>/10
            <input type="range" name="emotion" min="1" max="10" value="5">
          </label>
        </div>
        <div class="form-row slider-row">
          <label>Энергия: <span id="energyVal">5</span>/10
            <input type="range" name="energy" min="1" max="10" value="5">
          </label>
        </div>
        <div class="form-row">
          <label>Сон (часы)<input type="number" name="sleep" min="0" max="24" step="0.5" value="7"></label>
        </div>
        <div class="form-row slider-row">
          <label>Питание: <span id="foodVal">5</span>/10
            <input type="range" name="food" min="1" max="10" value="5">
          </label>
        </div>
        <div class="form-row">
          <label>Заметки<textarea name="notes" rows="3" placeholder="Как прошёл день..."></textarea></label>
        </div>
        <button type="submit" class="btn-primary">Сохранить запись</button>
      </form>

      <div class="diary-entries">
        <h4>Прошлые записи</h4>
        ${entries.length === 0 ? '<p class="empty">Записей пока нет</p>' : entries.slice().reverse().map(e => `
          <div class="diary-card">
            <div class="diary-date">${e.date}</div>
            <div class="diary-indicators">
              <span style="color:${colorForValue(e.emotion)}">Эмоции: ${e.emotion}</span>
              <span style="color:${colorForValue(e.energy)}">Энергия: ${e.energy}</span>
              <span>Сон: ${e.sleep}ч</span>
              <span style="color:${colorForValue(e.food)}">Питание: ${e.food}</span>
            </div>
            ${e.notes ? `<p class="diary-notes">${e.notes}</p>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSleep() {
  const logs = get('sleepLogs') || [];
  const lastWeek = logs.slice(-7);
  const maxHours = 12;

  return `
    <div class="sleep-tab">
      <form class="sleep-form" id="sleepForm">
        <div class="form-row">
          <label>Дата<input type="date" name="date" value="${today()}" required></label>
        </div>
        <div class="form-row">
          <label>Лёг спать<input type="time" name="bedtime" value="23:00" required></label>
        </div>
        <div class="form-row">
          <label>Проснулся<input type="time" name="waketime" value="07:00" required></label>
        </div>
        <div class="form-row slider-row">
          <label>Качество: <span id="sleepQualVal">5</span>/10
            <input type="range" name="quality" min="1" max="10" value="5">
          </label>
        </div>
        <button type="submit" class="btn-primary">Сохранить</button>
      </form>

      <div class="sleep-chart">
        <h4>Сон за неделю</h4>
        ${lastWeek.length === 0 ? '<p class="empty">Нет данных</p>' : `
          <div class="chart-bars">
            ${lastWeek.map(l => {
              const hours = l.hours || 7;
              const pct = Math.min((hours / maxHours) * 100, 100);
              return `
                <div class="chart-col">
                  <div class="chart-value">${hours}ч</div>
                  <div class="chart-bar-wrap">
                    <div class="chart-bar" style="height:${pct}%;background:${colorForValue(l.quality)}"></div>
                  </div>
                  <div class="chart-label">${l.date.slice(5)}</div>
                </div>
              `;
            }).join('')}
          </div>
        `}
      </div>

      <div class="sleep-history">
        <h4>Журнал</h4>
        ${logs.slice().reverse().slice(0, 10).map(l => `
          <div class="sleep-entry">
            <span>${l.date}</span>
            <span>${l.bedtime} - ${l.waketime}</span>
            <span>${l.hours || '?'}ч</span>
            <span style="color:${colorForValue(l.quality)}">Качество: ${l.quality}/10</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderReminders() {
  const reminders = get('reminders') || [
    { id: 1, text: 'Витамины', time: '09:00', active: true },
    { id: 2, text: 'Травяной чай', time: '15:00', active: true },
    { id: 3, text: 'Вечерняя медитация', time: '21:00', active: true }
  ];

  return `
    <div class="reminders-tab">
      <form class="reminder-form" id="reminderForm">
        <div class="form-row-inline">
          <input type="text" name="text" placeholder="Название напоминания" required>
          <input type="time" name="time" value="12:00" required>
          <button type="submit" class="btn-primary btn-sm">Добавить</button>
        </div>
      </form>

      <div class="reminders-list">
        ${reminders.map(r => `
          <div class="reminder-card ${r.active ? '' : 'inactive'}">
            <div class="reminder-info">
              <span class="reminder-time">${r.time}</span>
              <span class="reminder-text">${r.text}</span>
            </div>
            <label class="toggle">
              <input type="checkbox" ${r.active ? 'checked' : ''} data-reminder-id="${r.id}">
              <span class="toggle-slider"></span>
            </label>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCalendar() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayDate = now.getDate();
  const firstDay = new Date(year, month, 1);
  let startDay = firstDay.getDay() - 1;
  if (startDay < 0) startDay = 6;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const rituals = get('rituals') || {};
  const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;

  const favorableDays = [1, 7, 11, 15, 21, 28];

  let cells = '';
  for (let i = 0; i < startDay; i++) {
    cells += '<div class="cal-cell empty"></div>';
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${monthKey}-${String(d).padStart(2, '0')}`;
    const hasRitual = rituals[key] && rituals[key].length > 0;
    const isToday = d === todayDate;
    const isFavorable = favorableDays.includes(d);
    cells += `
      <div class="cal-cell ${isToday ? 'today' : ''} ${hasRitual ? 'has-ritual' : ''} ${isFavorable ? 'favorable' : ''}" data-day="${d}" data-key="${key}">
        <span class="cal-day">${d}</span>
        ${hasRitual ? '<span class="cal-dot completed"></span>' : ''}
        ${isFavorable ? '<span class="cal-dot favorable-dot"></span>' : ''}
      </div>
    `;
  }

  return `
    <div class="calendar-tab">
      <h4>${MONTHS[month]} ${year}</h4>
      <div class="cal-legend">
        <span><span class="dot-sample completed"></span> Выполнено</span>
        <span><span class="dot-sample favorable-sample"></span> Благоприятный день</span>
        <span><span class="dot-sample today-sample"></span> Сегодня</span>
      </div>
      <div class="cal-grid">
        ${WEEKDAYS.map(w => `<div class="cal-header">${w}</div>`).join('')}
        ${cells}
      </div>
      <div class="cal-detail" id="calDetail" style="display:none">
        <h5 id="calDetailTitle"></h5>
        <div id="calDetailEvents"></div>
        <form id="calEventForm" class="form-row-inline" style="margin-top:8px">
          <input type="text" name="event" placeholder="Добавить ритуал..." required>
          <button type="submit" class="btn-primary btn-sm">+</button>
        </form>
      </div>
    </div>
  `;
}

export function render(app) {
  if (!isAuthenticated()) {
    window.location.hash = '#/auth';
    return;
  }

  let activeTab = 'diary';

  function draw() {
    let tabContent = '';
    switch (activeTab) {
      case 'diary': tabContent = renderDiary(); break;
      case 'sleep': tabContent = renderSleep(); break;
      case 'reminders': tabContent = renderReminders(); break;
      case 'calendar': tabContent = renderCalendar(); break;
    }

    app.innerHTML = `
      <div class="cabinet-page">
        <h2>Личный кабинет здоровья</h2>
        ${renderTabs(activeTab)}
        <div class="tab-content">${tabContent}</div>
      </div>

      <style>
        .cabinet-page { max-width: 800px; margin: 0 auto; padding: 20px; }
        .cabinet-page h2 { color: #e2e8f0; margin-bottom: 16px; }

        .cab-tabs { display: flex; gap: 4px; margin-bottom: 20px; flex-wrap: wrap; }
        .cab-tab {
          padding: 8px 16px; border: 1px solid #334155; border-radius: 8px;
          background: #1e293b; color: #94a3b8; cursor: pointer; font-size: 0.85rem;
          transition: all 0.2s;
        }
        .cab-tab.active { background: #7c3aed; color: #fff; border-color: #7c3aed; }
        .cab-tab:hover:not(.active) { background: #334155; }

        .form-row { margin-bottom: 12px; }
        .form-row label { display: flex; flex-direction: column; gap: 4px; color: #94a3b8; font-size: 0.85rem; }
        .form-row input, .form-row textarea, .form-row select {
          padding: 8px 12px; border-radius: 8px; border: 1px solid #334155;
          background: #0f172a; color: #e2e8f0; font-size: 0.9rem;
        }
        .form-row textarea { resize: vertical; }
        .form-row input[type="range"] { accent-color: #7c3aed; }
        .slider-row label { flex-direction: row; align-items: center; gap: 8px; flex-wrap: wrap; }
        .slider-row input[type="range"] { flex: 1; min-width: 120px; }

        .form-row-inline { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
        .form-row-inline input { padding: 8px 12px; border-radius: 8px; border: 1px solid #334155; background: #0f172a; color: #e2e8f0; }

        .btn-primary {
          padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer;
          background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff; font-weight: 600;
        }
        .btn-primary:hover { opacity: 0.9; }
        .btn-sm { padding: 8px 14px; font-size: 0.85rem; }
        .empty { color: #64748b; font-style: italic; }

        /* Diary */
        .diary-entries { margin-top: 24px; }
        .diary-entries h4 { color: #e2e8f0; margin-bottom: 12px; }
        .diary-card {
          background: #1e293b; border: 1px solid #334155; border-radius: 10px;
          padding: 14px; margin-bottom: 10px;
        }
        .diary-date { color: #7c3aed; font-weight: 600; margin-bottom: 6px; }
        .diary-indicators { display: flex; gap: 12px; flex-wrap: wrap; font-size: 0.85rem; }
        .diary-notes { color: #94a3b8; font-size: 0.85rem; margin-top: 6px; }

        /* Sleep chart */
        .sleep-chart { margin-top: 24px; }
        .sleep-chart h4 { color: #e2e8f0; margin-bottom: 12px; }
        .chart-bars { display: flex; gap: 8px; align-items: flex-end; height: 160px; }
        .chart-col { display: flex; flex-direction: column; align-items: center; flex: 1; }
        .chart-value { font-size: 0.75rem; color: #94a3b8; margin-bottom: 4px; }
        .chart-bar-wrap { width: 100%; height: 120px; display: flex; align-items: flex-end; }
        .chart-bar { width: 100%; border-radius: 4px 4px 0 0; min-height: 4px; transition: height 0.3s; }
        .chart-label { font-size: 0.7rem; color: #64748b; margin-top: 4px; }
        .sleep-history { margin-top: 20px; }
        .sleep-history h4 { color: #e2e8f0; margin-bottom: 8px; }
        .sleep-entry {
          display: flex; gap: 16px; padding: 8px 12px; background: #1e293b;
          border-radius: 8px; margin-bottom: 6px; font-size: 0.85rem; color: #cbd5e1;
        }

        /* Reminders */
        .reminders-list { margin-top: 16px; }
        .reminder-card {
          display: flex; justify-content: space-between; align-items: center;
          padding: 12px 16px; background: #1e293b; border-radius: 10px;
          border: 1px solid #334155; margin-bottom: 8px;
        }
        .reminder-card.inactive { opacity: 0.5; }
        .reminder-info { display: flex; gap: 12px; align-items: center; }
        .reminder-time { color: #7c3aed; font-weight: 600; }
        .reminder-text { color: #e2e8f0; }
        .toggle { position: relative; width: 44px; height: 24px; cursor: pointer; }
        .toggle input { display: none; }
        .toggle-slider {
          position: absolute; inset: 0; background: #334155; border-radius: 12px; transition: 0.3s;
        }
        .toggle-slider::after {
          content: ''; position: absolute; width: 18px; height: 18px;
          left: 3px; top: 3px; background: #fff; border-radius: 50%; transition: 0.3s;
        }
        .toggle input:checked + .toggle-slider { background: #7c3aed; }
        .toggle input:checked + .toggle-slider::after { transform: translateX(20px); }

        /* Calendar */
        .calendar-tab h4 { color: #e2e8f0; margin-bottom: 8px; }
        .cal-legend { display: flex; gap: 16px; margin-bottom: 12px; font-size: 0.75rem; color: #94a3b8; }
        .cal-legend span { display: flex; align-items: center; gap: 4px; }
        .dot-sample { width: 8px; height: 8px; border-radius: 50%; display: inline-block; }
        .dot-sample.completed { background: #10b981; }
        .dot-sample.favorable-sample { background: #f59e0b; }
        .dot-sample.today-sample { background: #7c3aed; }
        .cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; }
        .cal-header { text-align: center; font-size: 0.75rem; color: #64748b; padding: 4px; }
        .cal-cell {
          aspect-ratio: 1; display: flex; flex-direction: column; align-items: center;
          justify-content: center; background: #1e293b; border-radius: 8px; cursor: pointer;
          position: relative; border: 1px solid transparent; transition: all 0.2s;
        }
        .cal-cell.empty { background: transparent; cursor: default; }
        .cal-cell.today { border-color: #7c3aed; background: #7c3aed22; }
        .cal-cell.has-ritual { background: #10b98122; }
        .cal-cell.favorable { border-color: #f59e0b44; }
        .cal-cell:hover:not(.empty) { border-color: #7c3aed; }
        .cal-day { font-size: 0.85rem; color: #e2e8f0; }
        .cal-dot { width: 5px; height: 5px; border-radius: 50%; position: absolute; bottom: 3px; }
        .cal-dot.completed { background: #10b981; left: calc(50% - 5px); }
        .cal-dot.favorable-dot { background: #f59e0b; left: calc(50% + 2px); }
        .cal-detail {
          margin-top: 16px; padding: 16px; background: #1e293b; border-radius: 10px;
          border: 1px solid #334155;
        }
        .cal-detail h5 { color: #e2e8f0; margin: 0 0 8px; }
        .cal-event { padding: 4px 0; color: #cbd5e1; font-size: 0.85rem; }

        @media (max-width: 600px) {
          .cab-tabs { flex-direction: column; }
          .sleep-entry { flex-direction: column; gap: 4px; }
        }
      </style>
    `;

    attachListeners();
  }

  function attachListeners() {
    // Tab switching
    app.querySelectorAll('.cab-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        draw();
      });
    });

    // Diary form
    const diaryForm = app.querySelector('#diaryForm');
    if (diaryForm) {
      diaryForm.querySelectorAll('input[type="range"]').forEach(slider => {
        slider.addEventListener('input', (e) => {
          const map = { emotion: 'emotionVal', energy: 'energyVal', food: 'foodVal' };
          const span = app.querySelector(`#${map[e.target.name]}`);
          if (span) span.textContent = e.target.value;
        });
      });

      diaryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(diaryForm);
        const entry = {
          date: fd.get('date'),
          emotion: parseInt(fd.get('emotion')),
          energy: parseInt(fd.get('energy')),
          sleep: parseFloat(fd.get('sleep')),
          food: parseInt(fd.get('food')),
          notes: fd.get('notes')
        };
        const entries = get('diaryEntries') || [];
        entries.push(entry);
        set('diaryEntries', entries);
        draw();
      });
    }

    // Sleep form
    const sleepForm = app.querySelector('#sleepForm');
    if (sleepForm) {
      const qualSlider = sleepForm.querySelector('input[name="quality"]');
      if (qualSlider) {
        qualSlider.addEventListener('input', (e) => {
          const span = app.querySelector('#sleepQualVal');
          if (span) span.textContent = e.target.value;
        });
      }

      sleepForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(sleepForm);
        const bedtime = fd.get('bedtime');
        const waketime = fd.get('waketime');
        const [bh, bm] = bedtime.split(':').map(Number);
        const [wh, wm] = waketime.split(':').map(Number);
        let hours = (wh + wm / 60) - (bh + bm / 60);
        if (hours < 0) hours += 24;
        hours = Math.round(hours * 10) / 10;

        const entry = {
          date: fd.get('date'),
          bedtime,
          waketime,
          quality: parseInt(fd.get('quality')),
          hours
        };
        const logs = get('sleepLogs') || [];
        logs.push(entry);
        set('sleepLogs', logs);
        draw();
      });
    }

    // Reminder form
    const reminderForm = app.querySelector('#reminderForm');
    if (reminderForm) {
      reminderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(reminderForm);
        const reminders = get('reminders') || [
          { id: 1, text: 'Витамины', time: '09:00', active: true },
          { id: 2, text: 'Травяной чай', time: '15:00', active: true },
          { id: 3, text: 'Вечерняя медитация', time: '21:00', active: true }
        ];
        reminders.push({
          id: Date.now(),
          text: fd.get('text'),
          time: fd.get('time'),
          active: true
        });
        set('reminders', reminders);
        draw();
      });
    }

    // Reminder toggles
    app.querySelectorAll('[data-reminder-id]').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const id = parseInt(e.target.dataset.reminderId);
        const reminders = get('reminders') || [];
        const r = reminders.find(rem => rem.id === id);
        if (r) r.active = e.target.checked;
        set('reminders', reminders);
        const card = e.target.closest('.reminder-card');
        card.classList.toggle('inactive', !e.target.checked);
      });
    });

    // Calendar day click
    let selectedKey = null;
    app.querySelectorAll('.cal-cell[data-day]').forEach(cell => {
      cell.addEventListener('click', () => {
        const key = cell.dataset.key;
        selectedKey = key;
        const day = cell.dataset.day;
        const detail = app.querySelector('#calDetail');
        const title = app.querySelector('#calDetailTitle');
        const events = app.querySelector('#calDetailEvents');
        detail.style.display = 'block';
        title.textContent = `${day} ${MONTHS[new Date().getMonth()]}`;

        const rituals = get('rituals') || {};
        const dayRituals = rituals[key] || [];
        events.innerHTML = dayRituals.length === 0
          ? '<p class="empty">Нет ритуалов</p>'
          : dayRituals.map(r => `<div class="cal-event">${r}</div>`).join('');
      });
    });

    const calForm = app.querySelector('#calEventForm');
    if (calForm) {
      calForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!selectedKey) return;
        const fd = new FormData(calForm);
        const all = get('rituals') || {};
        if (!all[selectedKey]) all[selectedKey] = [];
        all[selectedKey].push(fd.get('event'));
        set('rituals', all);
        draw();
      });
    }
  }

  draw();
}
