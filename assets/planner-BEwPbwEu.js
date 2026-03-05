import{g as p,s as v}from"./store--ZapXBVv.js";import{i as S,g as k}from"./index-7-FAF4VG.js";const w=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],x=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],M=["Стакан тёплой воды с лимоном","Дыхательная практика (5 мин)","Утренняя медитация (10-15 мин)","Благодарственная молитва","Растяжка / йога (15 мин)","Холодный душ / обливание","Запись намерений на день"],E=["Прогулка на природе (30 мин)","Осознанный приём пищи","Дыхание 4-7-8 (при стрессе)","Травяной чай / детокс-напиток","Чтение духовной литературы (20 мин)","Практика безоценочного наблюдения","Цифровой детокс (1 час)"],P=["Вечерняя медитация (10 мин)","Запись в дневник состояния","Ароматерапия / масла","Тёплая ванна с солью","Благодарность за прожитый день","Подготовка ко сну (без экранов)","Визуализация исцеления"],z=[{id:"retreat",name:"Подготовка к ретриту",days:14,description:"Подготовка тела и духа к глубокой практике",tasks:["Исключение кофе и алкоголя","Лёгкое питание","Удлинение медитаций","Практика молчания (1ч/день)","Работа с намерением","Очищающие практики","Дневник инсайтов","Контакт с природой","Снижение информационного шума","Благодарственные ритуалы","Практика прощения","Сканирование тела","Полный цифровой детокс","Церемония открытия ретрита"]},{id:"crisis7",name:"Выход из кризиса (7 дней)",days:7,description:"Интенсивная программа восстановления",tasks:["Заземление + дыхание","Мягкое движение + поддержка","Работа с эмоциями","Восстановление режима сна","Мягкие практики благодарности","Социальные связи + разговор","Планирование следующих шагов"]},{id:"crisis14",name:"Выход из кризиса (14 дней)",days:14,description:"Глубокая программа восстановления баланса",tasks:["Стабилизация","Режим дня","Дыхательные техники","Питание и вода","Движение тела","Работа с мыслями","Эмоциональная разгрузка","Природа и тишина","Творческое выражение","Духовные практики","Социальные связи","Благодарность","Визуализация будущего","Интеграция"]}];function h(){return new Date().toISOString().slice(0,10)}function A(){const o=new Date,e=o.getDay(),n=new Date(o);n.setDate(o.getDate()-(e+6)%7);const d=[];for(let a=0;a<7;a++){const t=new Date(n);t.setDate(n.getDate()+a),d.push(t.toISOString().slice(0,10))}return d}function $(o){const e=(t,r)=>[...t].sort(()=>Math.random()-.5).slice(0,r),n=o<40?2:o<70?3:4,d=o<40?2:o<70?3:4,a=o<40?2:3;return{morning:e(M,n).map(t=>({text:t,done:!1})),day:e(E,d).map(t=>({text:t,done:!1})),evening:e(P,a).map(t=>({text:t,done:!1}))}}function T(){const o=`plan_${h()}`;let e=p(o);if(!e){const t=k(),r=t?t.energy:65;e=$(r),v(o,e)}const n=(t,r,i,c)=>`
    <div class="plan-section">
      <h4>${r} ${t}</h4>
      ${i.map((s,l)=>`
        <label class="task-item ${s.done?"done":""}">
          <input type="checkbox" ${s.done?"checked":""} data-section="${c}" data-idx="${l}">
          <span>${s.text}</span>
        </label>
      `).join("")}
    </div>
  `,d=e.morning.length+e.day.length+e.evening.length,a=[...e.morning,...e.day,...e.evening].filter(t=>t.done).length;return`
    <div class="daily-plan">
      <div class="plan-progress">
        <span>Выполнено: ${a}/${d}</span>
        <div class="progress-bar plan-bar">
          <div class="progress-fill" style="width:${d?Math.round(a/d*100):0}%"></div>
        </div>
      </div>
      ${n("Утренний ритуал","☀️",e.morning,"morning")}
      ${n("Дневные практики","☁️",e.day,"day")}
      ${n("Вечернее завершение","🌙",e.evening,"evening")}
      <button class="btn-secondary" id="regeneratePlan">Сгенерировать новый план</button>
    </div>
  `}function j(){const e=A().map(a=>{const t=p(`plan_${a}`);if(!t)return{date:a,tasks:[],total:0,done:0};const r=[...t.morning||[],...t.day||[],...t.evening||[]];return{date:a,tasks:r,total:r.length,done:r.filter(i=>i.done).length}}),n=e.reduce((a,t)=>a+t.total,0),d=e.reduce((a,t)=>a+t.done,0);return`
    <div class="weekly-plan">
      <div class="week-summary">
        <span>Неделя: ${d}/${n} выполнено</span>
        <div class="progress-bar plan-bar">
          <div class="progress-fill" style="width:${n?Math.round(d/n*100):0}%"></div>
        </div>
      </div>
      <div class="week-grid">
        ${e.map((a,t)=>{const r=a.date===h(),i=a.total?Math.round(a.done/a.total*100):0;return`
            <div class="week-day ${r?"today":""}">
              <div class="week-day-header">
                <strong>${w[t]}</strong>
                <span class="week-date">${a.date.slice(5)}</span>
              </div>
              <div class="week-day-bar">
                <div class="progress-bar mini-bar">
                  <div class="progress-fill" style="width:${i}%"></div>
                </div>
                <span class="week-count">${a.done}/${a.total}</span>
              </div>
              ${a.tasks.slice(0,3).map(c=>`
                <div class="week-task ${c.done?"done":""}">${c.text}</div>
              `).join("")}
              ${a.tasks.length>3?`<div class="week-more">+${a.tasks.length-3} ещё</div>`:""}
            </div>
          `}).join("")}
      </div>
    </div>
  `}function I(){const o=new Date,e=o.getFullYear(),n=o.getMonth(),d=o.getDate(),a=new Date(e,n+1,0).getDate();let r=new Date(e,n,1).getDay()-1;r<0&&(r=6);const i=p("milestones")||{7:"Промежуточная оценка",14:"Корректировка плана",21:"Глубокая практика",[a]:"Итоги месяца"};let c="";for(let s=0;s<r;s++)c+='<div class="mcal-cell empty"></div>';for(let s=1;s<=a;s++){const l=`${e}-${String(n+1).padStart(2,"0")}-${String(s).padStart(2,"0")}`,g=p(`plan_${l}`);let m="";if(g){const b=[...g.morning||[],...g.day||[],...g.evening||[]],y=b.filter(D=>D.done).length;y===b.length&&b.length>0?m="complete":y>0&&(m="partial")}const u=i[s];c+=`
      <div class="mcal-cell ${s===d?"today":""} ${m}">
        <span class="mcal-day">${s}</span>
        ${u?`<span class="mcal-milestone" title="${u}">★</span>`:""}
      </div>
    `}return`
    <div class="monthly-plan">
      <h4>${x[n]} ${e}</h4>
      <div class="mcal-grid">
        ${w.map(s=>`<div class="mcal-header">${s}</div>`).join("")}
        ${c}
      </div>
      <div class="milestones-list">
        <h4>Ключевые вехи</h4>
        ${Object.entries(i).map(([s,l])=>`
          <div class="milestone-item">
            <span class="milestone-day">${s} ${x[n].slice(0,3)}</span>
            <span>${l}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `}function L(){const o=p("activePrograms")||{};return`
    <div class="programs-section">
      <h3>Специальные программы</h3>
      <div class="programs-grid">
        ${z.map(e=>{const n=o[e.id],d=n&&n.startDate,a=d?Math.min(Math.floor((Date.now()-new Date(n.startDate).getTime())/864e5)+1,e.days):0,t=d?Math.round(a/e.days*100):0;return`
            <div class="program-card ${d?"active":""}">
              <h4>${e.name}</h4>
              <p>${e.description}</p>
              <div class="program-duration">${e.days} дней</div>
              ${d?`
                <div class="program-progress">
                  <span>День ${a}/${e.days}</span>
                  <div class="progress-bar plan-bar">
                    <div class="progress-fill" style="width:${t}%"></div>
                  </div>
                </div>
                <div class="program-today">
                  <strong>Сегодня:</strong> ${e.tasks[Math.min(a-1,e.tasks.length-1)]}
                </div>
                <button class="btn-danger" data-stop-program="${e.id}">Завершить</button>
              `:`
                <button class="btn-primary" data-start-program="${e.id}">Начать программу</button>
              `}
            </div>
          `}).join("")}
      </div>
    </div>
  `}function O(o){if(!S()){window.location.hash="#/auth";return}let e="daily";function n(){let a="";switch(e){case"daily":a=T();break;case"weekly":a=j();break;case"monthly":a=I();break}o.innerHTML=`
      <div class="planner-page">
        <h2>Умный планировщик</h2>

        <div class="view-toggle">
          <button class="view-btn ${e==="daily"?"active":""}" data-view="daily">План на день</button>
          <button class="view-btn ${e==="weekly"?"active":""}" data-view="weekly">План на неделю</button>
          <button class="view-btn ${e==="monthly"?"active":""}" data-view="monthly">План на месяц</button>
        </div>

        <div class="view-content">${a}</div>

        ${L()}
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
    `,d()}function d(){o.querySelectorAll(".view-btn").forEach(t=>{t.addEventListener("click",()=>{e=t.dataset.view,n()})}),o.querySelectorAll('.task-item input[type="checkbox"]').forEach(t=>{t.addEventListener("change",r=>{const i=r.target.dataset.section,c=parseInt(r.target.dataset.idx),s=`plan_${h()}`,l=p(s);if(l&&l[i]){l[i][c].done=r.target.checked,v(s,l),r.target.closest(".task-item").classList.toggle("done",r.target.checked);const m=[...l.morning,...l.day,...l.evening],u=m.filter(y=>y.done).length,f=o.querySelector(".plan-progress .progress-fill"),b=o.querySelector(".plan-progress span");f&&(f.style.width=`${Math.round(u/m.length*100)}%`),b&&(b.textContent=`Выполнено: ${u}/${m.length}`)}})});const a=o.querySelector("#regeneratePlan");a&&a.addEventListener("click",()=>{const t=k();let r=t?t.energy:65;const i=p("diaryEntries")||[];if(i.length>0){const s=i.slice(-3);r=Math.round(s.reduce((l,g)=>l+g.energy*10,0)/s.length)}const c=$(r);v(`plan_${h()}`,c),n()}),o.querySelectorAll("[data-start-program]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.startProgram,i=p("activePrograms")||{};i[r]={startDate:h()},v("activePrograms",i),n()})}),o.querySelectorAll("[data-stop-program]").forEach(t=>{t.addEventListener("click",()=>{const r=t.dataset.stopProgram,i=p("activePrograms")||{};delete i[r],v("activePrograms",i),n()})})}n()}export{O as render};
