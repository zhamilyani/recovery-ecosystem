import{g as p,s as v}from"./store--ZapXBVv.js";import{i as S}from"./index-7-FAF4VG.js";const E=[{id:"diary",label:"Дневник состояния"},{id:"sleep",label:"Трекер сна"},{id:"reminders",label:"Напоминания"},{id:"calendar",label:"Календарь ритуалов"}],k=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],F=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];function D(){return new Date().toISOString().slice(0,10)}function x(a){return a<=3?"#ef4444":a<=5?"#f59e0b":a<=7?"#10b981":"#06b6d4"}function L(a){return`<nav class="cab-tabs">${E.map(t=>`<button class="cab-tab ${t.id===a?"active":""}" data-tab="${t.id}">${t.label}</button>`).join("")}</nav>`}function z(){const a=p("diaryEntries")||[];return`
    <div class="diary-tab">
      <form class="diary-form" id="diaryForm">
        <div class="form-row">
          <label>Дата<input type="date" name="date" value="${D()}" required></label>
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
        ${a.length===0?'<p class="empty">Записей пока нет</p>':a.slice().reverse().map(t=>`
          <div class="diary-card">
            <div class="diary-date">${t.date}</div>
            <div class="diary-indicators">
              <span style="color:${x(t.emotion)}">Эмоции: ${t.emotion}</span>
              <span style="color:${x(t.energy)}">Энергия: ${t.energy}</span>
              <span>Сон: ${t.sleep}ч</span>
              <span style="color:${x(t.food)}">Питание: ${t.food}</span>
            </div>
            ${t.notes?`<p class="diary-notes">${t.notes}</p>`:""}
          </div>
        `).join("")}
      </div>
    </div>
  `}function j(){const a=p("sleepLogs")||[],t=a.slice(-7),l=12;return`
    <div class="sleep-tab">
      <form class="sleep-form" id="sleepForm">
        <div class="form-row">
          <label>Дата<input type="date" name="date" value="${D()}" required></label>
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
        ${t.length===0?'<p class="empty">Нет данных</p>':`
          <div class="chart-bars">
            ${t.map(o=>{const s=o.hours||7,d=Math.min(s/l*100,100);return`
                <div class="chart-col">
                  <div class="chart-value">${s}ч</div>
                  <div class="chart-bar-wrap">
                    <div class="chart-bar" style="height:${d}%;background:${x(o.quality)}"></div>
                  </div>
                  <div class="chart-label">${o.date.slice(5)}</div>
                </div>
              `}).join("")}
          </div>
        `}
      </div>

      <div class="sleep-history">
        <h4>Журнал</h4>
        ${a.slice().reverse().slice(0,10).map(o=>`
          <div class="sleep-entry">
            <span>${o.date}</span>
            <span>${o.bedtime} - ${o.waketime}</span>
            <span>${o.hours||"?"}ч</span>
            <span style="color:${x(o.quality)}">Качество: ${o.quality}/10</span>
          </div>
        `).join("")}
      </div>
    </div>
  `}function T(){return`
    <div class="reminders-tab">
      <form class="reminder-form" id="reminderForm">
        <div class="form-row-inline">
          <input type="text" name="text" placeholder="Название напоминания" required>
          <input type="time" name="time" value="12:00" required>
          <button type="submit" class="btn-primary btn-sm">Добавить</button>
        </div>
      </form>

      <div class="reminders-list">
        ${(p("reminders")||[{id:1,text:"Витамины",time:"09:00",active:!0},{id:2,text:"Травяной чай",time:"15:00",active:!0},{id:3,text:"Вечерняя медитация",time:"21:00",active:!0}]).map(t=>`
          <div class="reminder-card ${t.active?"":"inactive"}">
            <div class="reminder-info">
              <span class="reminder-time">${t.time}</span>
              <span class="reminder-text">${t.text}</span>
            </div>
            <label class="toggle">
              <input type="checkbox" ${t.active?"checked":""} data-reminder-id="${t.id}">
              <span class="toggle-slider"></span>
            </label>
          </div>
        `).join("")}
      </div>
    </div>
  `}function V(){const a=new Date,t=a.getFullYear(),l=a.getMonth(),o=a.getDate();let d=new Date(t,l,1).getDay()-1;d<0&&(d=6);const g=new Date(t,l+1,0).getDate(),m=p("rituals")||{},f=`${t}-${String(l+1).padStart(2,"0")}`,i=[1,7,11,15,21,28];let r="";for(let e=0;e<d;e++)r+='<div class="cal-cell empty"></div>';for(let e=1;e<=g;e++){const n=`${f}-${String(e).padStart(2,"0")}`,c=m[n]&&m[n].length>0,u=e===o,b=i.includes(e);r+=`
      <div class="cal-cell ${u?"today":""} ${c?"has-ritual":""} ${b?"favorable":""}" data-day="${e}" data-key="${n}">
        <span class="cal-day">${e}</span>
        ${c?'<span class="cal-dot completed"></span>':""}
        ${b?'<span class="cal-dot favorable-dot"></span>':""}
      </div>
    `}return`
    <div class="calendar-tab">
      <h4>${k[l]} ${t}</h4>
      <div class="cal-legend">
        <span><span class="dot-sample completed"></span> Выполнено</span>
        <span><span class="dot-sample favorable-sample"></span> Благоприятный день</span>
        <span><span class="dot-sample today-sample"></span> Сегодня</span>
      </div>
      <div class="cal-grid">
        ${F.map(e=>`<div class="cal-header">${e}</div>`).join("")}
        ${r}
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
  `}function A(a){if(!S()){window.location.hash="#/auth";return}let t="diary";function l(){let s="";switch(t){case"diary":s=z();break;case"sleep":s=j();break;case"reminders":s=T();break;case"calendar":s=V();break}a.innerHTML=`
      <div class="cabinet-page">
        <h2>Личный кабинет здоровья</h2>
        ${L(t)}
        <div class="tab-content">${s}</div>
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
    `,o()}function o(){a.querySelectorAll(".cab-tab").forEach(i=>{i.addEventListener("click",()=>{t=i.dataset.tab,l()})});const s=a.querySelector("#diaryForm");s&&(s.querySelectorAll('input[type="range"]').forEach(i=>{i.addEventListener("input",r=>{const e={emotion:"emotionVal",energy:"energyVal",food:"foodVal"},n=a.querySelector(`#${e[r.target.name]}`);n&&(n.textContent=r.target.value)})}),s.addEventListener("submit",i=>{i.preventDefault();const r=new FormData(s),e={date:r.get("date"),emotion:parseInt(r.get("emotion")),energy:parseInt(r.get("energy")),sleep:parseFloat(r.get("sleep")),food:parseInt(r.get("food")),notes:r.get("notes")},n=p("diaryEntries")||[];n.push(e),v("diaryEntries",n),l()}));const d=a.querySelector("#sleepForm");if(d){const i=d.querySelector('input[name="quality"]');i&&i.addEventListener("input",r=>{const e=a.querySelector("#sleepQualVal");e&&(e.textContent=r.target.value)}),d.addEventListener("submit",r=>{r.preventDefault();const e=new FormData(d),n=e.get("bedtime"),c=e.get("waketime"),[u,b]=n.split(":").map(Number),[h,w]=c.split(":").map(Number);let y=h+w/60-(u+b/60);y<0&&(y+=24),y=Math.round(y*10)/10;const q={date:e.get("date"),bedtime:n,waketime:c,quality:parseInt(e.get("quality")),hours:y},$=p("sleepLogs")||[];$.push(q),v("sleepLogs",$),l()})}const g=a.querySelector("#reminderForm");g&&g.addEventListener("submit",i=>{i.preventDefault();const r=new FormData(g),e=p("reminders")||[{id:1,text:"Витамины",time:"09:00",active:!0},{id:2,text:"Травяной чай",time:"15:00",active:!0},{id:3,text:"Вечерняя медитация",time:"21:00",active:!0}];e.push({id:Date.now(),text:r.get("text"),time:r.get("time"),active:!0}),v("reminders",e),l()}),a.querySelectorAll("[data-reminder-id]").forEach(i=>{i.addEventListener("change",r=>{const e=parseInt(r.target.dataset.reminderId),n=p("reminders")||[],c=n.find(b=>b.id===e);c&&(c.active=r.target.checked),v("reminders",n),r.target.closest(".reminder-card").classList.toggle("inactive",!r.target.checked)})});let m=null;a.querySelectorAll(".cal-cell[data-day]").forEach(i=>{i.addEventListener("click",()=>{const r=i.dataset.key;m=r;const e=i.dataset.day,n=a.querySelector("#calDetail"),c=a.querySelector("#calDetailTitle"),u=a.querySelector("#calDetailEvents");n.style.display="block",c.textContent=`${e} ${k[new Date().getMonth()]}`;const h=(p("rituals")||{})[r]||[];u.innerHTML=h.length===0?'<p class="empty">Нет ритуалов</p>':h.map(w=>`<div class="cal-event">${w}</div>`).join("")})});const f=a.querySelector("#calEventForm");f&&f.addEventListener("submit",i=>{if(i.preventDefault(),!m)return;const r=new FormData(f),e=p("rituals")||{};e[m]||(e[m]=[]),e[m].push(r.get("event")),v("rituals",e),l()})}l()}export{A as render};
