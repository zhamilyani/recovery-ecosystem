import { get, set } from '../data/store.js';
import { getUser, isAuthenticated } from '../data/auth.js';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

const MORNING_TASKS = [
  'Стакан тёплой воды с лимоном',
  'Дыхательная практика (5 мин)',
  'Утренняя медитация (10-15 мин)',
  'Благодарственная молитва',
  'Растяжка / йога (15 мин)',
  'Холодный душ / обливание',
  'Запись намерений на день'
];

const DAY_TASKS = [
  'Прогулка на природе (30 мин)',
  'Осознанный приём пищи',
  'Дыхание 4-7-8 (при стрессе)',
  'Травяной чай / детокс-напиток',
  'Чтение духовной литературы (20 мин)',
  'Практика безоценочного наблюдения',
  'Цифровой детокс (1 час)'
];

const EVENING_TASKS = [
  'Вечерняя медитация (10 мин)',
  'Запись в дневник состояния',
  'Ароматерапия / масла',
  'Тёплая ванна с солью',
  'Благодарность за прожитый день',
  'Подготовка ко сну (без экранов)',
  'Визуализация исцеления'
];

const PROGRAMS = [
  {
    id: 'retreat',
    name: 'Подготовка к ретриту',
    days: 14,
    description: 'Подготовка тела и духа к глубокой практике',
    tasks: [
      'Исключение кофе и алкоголя', 'Лёгкое питание', 'Удлинение медитаций',
      'Практика молчания (1ч/день)', 'Работа с намерением', 'Очищающие практики',
      'Дневник инсайтов', 'Контакт с природой', 'Снижение информационного шума',
      'Благодарственные ритуалы', 'Практика прощения', 'Сканирование тела',
      'Полный цифровой детокс', 'Церемония открытия ретрита'
    ]
  },
  {
    id: 'crisis7',
    name: 'Выход из кризиса (7 дней)',
    days: 7,
    description: 'Интенсивная программа восстановления',
    tasks: [
      'Заземление + дыхание', 'Мягкое движение + поддержка',
      'Работа с эмоциями', 'Восстановление режима сна',
      'Мягкие практики благодарности', 'Социальные связи + разговор',
      'Планирование следующих шагов'
    ]
  },
  {
    id: 'crisis14',
    name: 'Выход из кризиса (14 дней)',
    days: 14,
    description: 'Глубокая программа восстановления баланса',
    tasks: [
      'Стабилизация', 'Режим дня', 'Дыхательные техники', 'Питание и вода',
      'Движение тела', 'Работа с мыслями', 'Эмоциональная разгрузка',
      'Природа и тишина', 'Творческое выражение', 'Духовные практики',
      'Социальные связи', 'Благодарность', 'Визуализация будущего', 'Интеграция'
    ]
  }
];

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function getWeekDates() {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7));
  const dates = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d.toISOString().slice(0, 10));
  }
  return dates;
}

function generateDailyTasks(energy) {
  const pick = (arr, n) => {
    const shuffled = [...arr].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, n);
  };
  const morningCount = energy < 40 ? 2 : energy < 70 ? 3 : 4;
  const dayCount = energy < 40 ? 2 : energy < 70 ? 3 : 4;
  const eveningCount = energy < 40 ? 2 : 3;

  return {
    morning: pick(MORNING_TASKS, morningCount).map(t => ({ text: t, done: false })),
    day: pick(DAY_TASKS, dayCount).map(t => ({ text: t, done: false })),
    evening: pick(EVENING_TASKS, eveningCount).map(t => ({ text: t, done: false }))
  };
}

function renderDailyPlan() {
  const key = `plan_${todayKey()}`;
  let plan = get(key);
  if (!plan) {
    const user = getUser();
    const energy = user ? user.energy : 65;
    plan = generateDailyTasks(energy);
    set(key, plan);
  }

  const renderSection = (title, icon, tasks, section) => `
    <div class="plan-section">
      <h4>${icon} ${title}</h4>
      ${tasks.map((t, i) => `
        <label class="task-item ${t.done ? 'done' : ''}">
          <input type="checkbox" ${t.done ? 'checked' : ''} data-section="${section}" data-idx="${i}">
          <span>${t.text}</span>
        </label>
      `).join('')}
    </div>
  `;

  const total = plan.morning.length + plan.day.length + plan.evening.length;
  const done = [...plan.morning, ...plan.day, ...plan.evening].filter(t => t.done).length;

  return `
    <div class="daily-plan">
      <div class="plan-progress">
        <span>Выполнено: ${done}/${total}</span>
        <div class="progress-bar plan-bar">
          <div class="progress-fill" style="width:${total ? Math.round(done / total * 100) : 0}%"></div>
        </div>
      </div>
      ${renderSection('Утренний ритуал', '\u2600\uFE0F', plan.morning, 'morning')}
      ${renderSection('Дневные практики', '\u2601\uFE0F', plan.day, 'day')}
      ${renderSection('Вечернее завершение', '\uD83C\uDF19', plan.evening, 'evening')}
      <button class="btn-secondary" id="regeneratePlan">Сгенерировать новый план</button>
    </div>
  `;
}

function renderWeeklyPlan() {
  const weekDates = getWeekDates();
  const weekData = weekDates.map(date => {
    const plan = get(`plan_${date}`);
    if (!plan) return { date, tasks: [], total: 0, done: 0 };
    const all = [...(plan.morning || []), ...(plan.day || []), ...(plan.evening || [])];
    return { date, tasks: all, total: all.length, done: all.filter(t => t.done).length };
  });

  const totalAll = weekData.reduce((s, d) => s + d.total, 0);
  const doneAll = weekData.reduce((s, d) => s + d.done, 0);

  return `
    <div class="weekly-plan">
      <div class="week-summary">
        <span>Неделя: ${doneAll}/${totalAll} выполнено</span>
        <div class="progress-bar plan-bar">
          <div class="progress-fill" style="width:${totalAll ? Math.round(doneAll / totalAll * 100) : 0}%"></div>
        </div>
      </div>
      <div class="week-grid">
        ${weekData.map((d, i) => {
          const isToday = d.date === todayKey();
          const pct = d.total ? Math.round(d.done / d.total * 100) : 0;
          return `
            <div class="week-day ${isToday ? 'today' : ''}">
              <div class="week-day-header">
                <strong>${WEEKDAYS[i]}</strong>
                <span class="week-date">${d.date.slice(5)}</span>
              </div>
              <div class="week-day-bar">
                <div class="progress-bar mini-bar">
                  <div class="progress-fill" style="width:${pct}%"></div>
                </div>
                <span class="week-count">${d.done}/${d.total}</span>
              </div>
              ${d.tasks.slice(0, 3).map(t => `
                <div class="week-task ${t.done ? 'done' : ''}">${t.text}</div>
              `).join('')}
              ${d.tasks.length > 3 ? `<div class="week-more">+${d.tasks.length - 3} ещё</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderMonthlyPlan() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const todayDate = now.getDate();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1);
  let startDay = firstDay.getDay() - 1;
  if (startDay < 0) startDay = 6;

  const milestones = get('milestones') || {
    7: 'Промежуточная оценка',
    14: 'Корректировка плана',
    21: 'Глубокая практика',
    [daysInMonth]: 'Итоги месяца'
  };

  let cells = '';
  for (let i = 0; i < startDay; i++) cells += '<div class="mcal-cell empty"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const plan = get(`plan_${dateKey}`);
    let status = '';
    if (plan) {
      const all = [...(plan.morning || []), ...(plan.day || []), ...(plan.evening || [])];
      const done = all.filter(t => t.done).length;
      if (done === all.length && all.length > 0) status = 'complete';
      else if (done > 0) status = 'partial';
    }
    const hasMilestone = milestones[d];
    const isToday = d === todayDate;

    cells += `
      <div class="mcal-cell ${isToday ? 'today' : ''} ${status}">
        <span class="mcal-day">${d}</span>
        ${hasMilestone ? `<span class="mcal-milestone" title="${hasMilestone}">\u2605</span>` : ''}
      </div>
    `;
  }

  return `
    <div class="monthly-plan">
      <h4>${MONTHS[month]} ${year}</h4>
      <div class="mcal-grid">
        ${WEEKDAYS.map(w => `<div class="mcal-header">${w}</div>`).join('')}
        ${cells}
      </div>
      <div class="milestones-list">
        <h4>Ключевые вехи</h4>
        ${Object.entries(milestones).map(([day, text]) => `
          <div class="milestone-item">
            <span class="milestone-day">${day} ${MONTHS[month].slice(0, 3)}</span>
            <span>${text}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderPrograms() {
  const userPrograms = get('activePrograms') || {};

  return `
    <div class="programs-section">
      <h3>Специальные программы</h3>
      <div class="programs-grid">
        ${PROGRAMS.map(p => {
          const prog = userPrograms[p.id];
          const active = prog && prog.startDate;
          const currentDay = active ? Math.min(
            Math.floor((Date.now() - new Date(prog.startDate).getTime()) / 86400000) + 1,
            p.days
          ) : 0;
          const pct = active ? Math.round(currentDay / p.days * 100) : 0;

          return `
            <div class="program-card ${active ? 'active' : ''}">
              <h4>${p.name}</h4>
              <p>${p.description}</p>
              <div class="program-duration">${p.days} дней</div>
              ${active ? `
                <div class="program-progress">
                  <span>День ${currentDay}/${p.days}</span>
                  <div class="progress-bar plan-bar">
                    <div class="progress-fill" style="width:${pct}%"></div>
                  </div>
                </div>
                <div class="program-today">
                  <strong>Сегодня:</strong> ${p.tasks[Math.min(currentDay - 1, p.tasks.length - 1)]}
                </div>
                <button class="btn-danger" data-stop-program="${p.id}">Завершить</button>
              ` : `
                <button class="btn-primary" data-start-program="${p.id}">Начать программу</button>
              `}
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

export function render(app) {
  if (!isAuthenticated()) {
    window.location.hash = '#/auth';
    return;
  }

  let activeView = 'daily';

  function draw() {
    let viewContent = '';
    switch (activeView) {
      case 'daily': viewContent = renderDailyPlan(); break;
      case 'weekly': viewContent = renderWeeklyPlan(); break;
      case 'monthly': viewContent = renderMonthlyPlan(); break;
    }

    app.innerHTML = `
      <div class="planner-page">
        <h2>Умный планировщик</h2>

        <div class="view-toggle">
          <button class="view-btn ${activeView === 'daily' ? 'active' : ''}" data-view="daily">План на день</button>
          <button class="view-btn ${activeView === 'weekly' ? 'active' : ''}" data-view="weekly">План на неделю</button>
          <button class="view-btn ${activeView === 'monthly' ? 'active' : ''}" data-view="monthly">План на месяц</button>
        </div>

        <div class="view-content">${viewContent}</div>

        ${renderPrograms()}
      </div>

      <style>
        .planner-page { max-width: 900px; margin: 0 auto; padding: 20px; }
        .planner-page h2 { color: #e2e8f0; margin-bottom: 16px; }

        .view-toggle { display: flex; gap: 4px; margin-bottom: 20px; flex-wrap: wrap; }
        .view-btn {
          padding: 8px 20px; border: 1px solid #334155; border-radius: 8px;
          background: #1e293b; color: #94a3b8; cursor: pointer; font-size: 0.9rem;
          transition: all 0.2s;
        }
        .view-btn.active { background: #7c3aed; color: #fff; border-color: #7c3aed; }
        .view-btn:hover:not(.active) { background: #334155; }

        .plan-progress, .week-summary { margin-bottom: 16px; color: #94a3b8; font-size: 0.9rem; }
        .progress-bar { height: 8px; border-radius: 4px; background: #1e293b; overflow: hidden; margin-top: 6px; }
        .progress-fill { height: 100%; border-radius: 4px; background: linear-gradient(90deg, #7c3aed, #06b6d4); transition: width 0.4s; }
        .plan-bar { height: 8px; }
        .mini-bar { height: 6px; }

        .plan-section { margin-bottom: 20px; }
        .plan-section h4 { color: #e2e8f0; margin-bottom: 8px; }
        .task-item {
          display: flex; align-items: center; gap: 10px; padding: 10px 14px;
          background: #1e293b; border-radius: 8px; margin-bottom: 6px;
          cursor: pointer; color: #cbd5e1; border: 1px solid #334155; transition: all 0.2s;
        }
        .task-item.done { opacity: 0.6; }
        .task-item.done span { text-decoration: line-through; }
        .task-item input[type="checkbox"] { accent-color: #7c3aed; width: 18px; height: 18px; }

        .btn-secondary {
          padding: 10px 20px; border: 1px solid #7c3aed; border-radius: 8px;
          background: transparent; color: #7c3aed; cursor: pointer; font-weight: 600;
        }
        .btn-secondary:hover { background: #7c3aed22; }
        .btn-primary {
          padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer;
          background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff; font-weight: 600;
        }
        .btn-danger {
          padding: 8px 16px; border: 1px solid #ef4444; border-radius: 8px;
          background: transparent; color: #ef4444; cursor: pointer; font-size: 0.85rem;
        }
        .btn-danger:hover { background: #ef444422; }

        /* Weekly */
        .week-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 8px; }
        .week-day {
          background: #1e293b; border-radius: 10px; padding: 12px; border: 1px solid #334155;
          min-height: 140px;
        }
        .week-day.today { border-color: #7c3aed; background: #7c3aed11; }
        .week-day-header { display: flex; justify-content: space-between; margin-bottom: 8px; }
        .week-day-header strong { color: #e2e8f0; }
        .week-date { color: #64748b; font-size: 0.75rem; }
        .week-day-bar { margin-bottom: 8px; }
        .week-count { font-size: 0.7rem; color: #64748b; }
        .week-task { font-size: 0.75rem; color: #94a3b8; padding: 2px 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .week-task.done { text-decoration: line-through; opacity: 0.5; }
        .week-more { font-size: 0.7rem; color: #7c3aed; margin-top: 4px; }

        /* Monthly */
        .monthly-plan h4 { color: #e2e8f0; margin-bottom: 8px; }
        .mcal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 4px; margin-bottom: 20px; }
        .mcal-header { text-align: center; font-size: 0.75rem; color: #64748b; padding: 4px; }
        .mcal-cell {
          aspect-ratio: 1; display: flex; flex-direction: column; align-items: center;
          justify-content: center; background: #1e293b; border-radius: 6px;
          position: relative; border: 1px solid transparent;
        }
        .mcal-cell.empty { background: transparent; }
        .mcal-cell.today { border-color: #7c3aed; }
        .mcal-cell.complete { background: #10b98133; }
        .mcal-cell.partial { background: #f59e0b22; }
        .mcal-day { font-size: 0.8rem; color: #e2e8f0; }
        .mcal-milestone { position: absolute; bottom: 2px; font-size: 0.6rem; color: #fbbf24; }
        .milestones-list h4 { margin-bottom: 8px; }
        .milestone-item {
          display: flex; gap: 12px; padding: 8px 12px; background: #1e293b;
          border-radius: 8px; margin-bottom: 6px; font-size: 0.85rem; color: #cbd5e1;
        }
        .milestone-day { color: #7c3aed; font-weight: 600; min-width: 60px; }

        /* Programs */
        .programs-section { margin-top: 32px; }
        .programs-section h3 { color: #e2e8f0; margin-bottom: 16px; }
        .programs-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; }
        .program-card {
          background: #1e293b; border: 1px solid #334155; border-radius: 12px; padding: 20px;
        }
        .program-card.active { border-color: #7c3aed; }
        .program-card h4 { color: #e2e8f0; margin: 0 0 8px; }
        .program-card p { color: #94a3b8; font-size: 0.85rem; margin: 0 0 8px; }
        .program-duration { color: #64748b; font-size: 0.8rem; margin-bottom: 12px; }
        .program-progress { margin-bottom: 10px; color: #94a3b8; font-size: 0.85rem; }
        .program-today { color: #06b6d4; font-size: 0.85rem; margin-bottom: 12px; }

        @media (max-width: 768px) {
          .week-grid { grid-template-columns: 1fr; }
          .programs-grid { grid-template-columns: 1fr; }
        }
      </style>
    `;

    attachListeners();
  }

  function attachListeners() {
    // View toggle
    app.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeView = btn.dataset.view;
        draw();
      });
    });

    // Daily task checkboxes
    app.querySelectorAll('.task-item input[type="checkbox"]').forEach(cb => {
      cb.addEventListener('change', (e) => {
        const section = e.target.dataset.section;
        const idx = parseInt(e.target.dataset.idx);
        const key = `plan_${todayKey()}`;
        const plan = get(key);
        if (plan && plan[section]) {
          plan[section][idx].done = e.target.checked;
          set(key, plan);
          const label = e.target.closest('.task-item');
          label.classList.toggle('done', e.target.checked);
          // Update progress bar
          const all = [...plan.morning, ...plan.day, ...plan.evening];
          const done = all.filter(t => t.done).length;
          const bar = app.querySelector('.plan-progress .progress-fill');
          const txt = app.querySelector('.plan-progress span');
          if (bar) bar.style.width = `${Math.round(done / all.length * 100)}%`;
          if (txt) txt.textContent = `Выполнено: ${done}/${all.length}`;
        }
      });
    });

    // Regenerate plan
    const regenBtn = app.querySelector('#regeneratePlan');
    if (regenBtn) {
      regenBtn.addEventListener('click', () => {
        const user = getUser();
        let avgEnergy = user ? user.energy : 65;
        const diaryEntries = get('diaryEntries') || [];
        if (diaryEntries.length > 0) {
          const recent = diaryEntries.slice(-3);
          avgEnergy = Math.round(recent.reduce((s, e) => s + e.energy * 10, 0) / recent.length);
        }
        const plan = generateDailyTasks(avgEnergy);
        set(`plan_${todayKey()}`, plan);
        draw();
      });
    }

    // Start program
    app.querySelectorAll('[data-start-program]').forEach(btn => {
      btn.addEventListener('click', () => {
        const progId = btn.dataset.startProgram;
        const programs = get('activePrograms') || {};
        programs[progId] = { startDate: todayKey() };
        set('activePrograms', programs);
        draw();
      });
    });

    // Stop program
    app.querySelectorAll('[data-stop-program]').forEach(btn => {
      btn.addEventListener('click', () => {
        const progId = btn.dataset.stopProgram;
        const programs = get('activePrograms') || {};
        delete programs[progId];
        set('activePrograms', programs);
        draw();
      });
    });
  }

  draw();
}
