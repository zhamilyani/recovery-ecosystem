import{g as s,s as u}from"./store--ZapXBVv.js";import{i as x,g as f}from"./index-7-FAF4VG.js";const r=[{name:"Новичок",min:0,max:99},{name:"Практикующий",min:100,max:299},{name:"Осознанный",min:300,max:599},{name:"Проводник",min:600,max:999},{name:"Наставник",min:1e3,max:1/0}];function g(a){const t=r.findIndex(e=>a>=e.min&&a<=e.max);return t===-1?0:t}function h(a){const t=r[g(a)];if(t.max===1/0)return 100;const e=t.max-t.min;return Math.round((a-t.min)/e*100)}function y(){return{points:s("points")||0,energy:s("energy")||65,aura:s("aura")||50,practiceDays:s("practiceDays")||0,tasksCompleted:s("tasksCompleted")||0,meditations:s("meditations")||0}}function z(a){if(!x()){window.location.hash="#/auth";return}const t=f(),e=y(),o=g(e.points),d=h(e.points),l=r[o].name,c=s("todayPlan")||[{text:"Утренняя медитация (15 мин)",done:!1},{text:"Дыхательная практика",done:!1},{text:"Вечерний дневник состояния",done:!1}],m=s("achievements")||[{icon:"✨",title:"Первый шаг",desc:"Начали свой путь"},{icon:"🌙",title:"Ранняя пташка",desc:"Практика до 7 утра"},{icon:"🔥",title:"Серия 3 дня",desc:"3 дня подряд практик"}],b=(t.name||"U").charAt(0).toUpperCase();a.innerHTML=`
    <div class="home-page">
      <header class="home-header">
        <div class="user-welcome">
          <div class="avatar">${b}</div>
          <div class="welcome-text">
            <h2>Добро пожаловать, ${t.name||"Путник"}</h2>
            <span class="level-badge">${l}</span>
          </div>
        </div>
      </header>

      <section class="status-bars">
        <div class="level-section">
          <div class="bar-label">
            <span>Уровень ${o+1}: ${l}</span>
            <span>${d}%</span>
          </div>
          <div class="progress-bar level-bar">
            <div class="progress-fill" style="width:${d}%"></div>
          </div>
        </div>

        <div class="bar-row">
          <div class="bar-item">
            <div class="bar-label">
              <span>Энергия</span>
              <span>${e.energy}/100</span>
            </div>
            <div class="progress-bar energy-bar">
              <div class="progress-fill" style="width:${e.energy}%"></div>
            </div>
          </div>
          <div class="bar-item">
            <div class="bar-label">
              <span>Чистота ауры</span>
              <span>${e.aura}/100</span>
            </div>
            <div class="progress-bar aura-bar">
              <div class="progress-fill" style="width:${e.aura}%"></div>
            </div>
          </div>
        </div>

        <div class="points-counter">
          <span class="points-icon">⭐</span>
          <span class="points-value">${e.points} очков</span>
        </div>
      </section>

      <section class="quick-stats">
        <div class="stat-card">
          <div class="stat-number">${e.practiceDays}</div>
          <div class="stat-label">дней практики</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${e.tasksCompleted}</div>
          <div class="stat-label">выполнено заданий</div>
        </div>
        <div class="stat-card">
          <div class="stat-number">${e.meditations}</div>
          <div class="stat-label">медитаций</div>
        </div>
      </section>

      <section class="today-plan">
        <h3>План на сегодня</h3>
        <ul class="plan-list">
          ${c.map((n,i)=>`
            <li class="plan-item ${n.done?"done":""}" data-index="${i}">
              <label>
                <input type="checkbox" ${n.done?"checked":""} data-plan-idx="${i}">
                <span>${n.text}</span>
              </label>
            </li>
          `).join("")}
        </ul>
      </section>

      <section class="recent-achievements">
        <h3>Последние достижения</h3>
        <div class="achievements-list">
          ${m.slice(0,3).map(n=>`
            <div class="achievement-card">
              <span class="achievement-icon">${n.icon}</span>
              <div>
                <strong>${n.title}</strong>
                <p>${n.desc}</p>
              </div>
            </div>
          `).join("")}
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
  `,a.querySelectorAll("[data-plan-idx]").forEach(n=>{n.addEventListener("change",i=>{const v=parseInt(i.target.dataset.planIdx),p=s("todayPlan")||c;p[v].done=i.target.checked,u("todayPlan",p),i.target.closest(".plan-item").classList.toggle("done",i.target.checked)})}),a.querySelector('[data-action="practice"]').addEventListener("click",()=>{window.location.hash="#/practices"}),a.querySelector('[data-action="state"]').addEventListener("click",()=>{window.location.hash="#/cabinet"}),a.querySelector('[data-action="planner"]').addEventListener("click",()=>{window.location.hash="#/planner"})}export{z as render};
