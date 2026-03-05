import{g as l,s as n}from"./store--ZapXBVv.js";import{i as v}from"./index-7-FAF4VG.js";const r=[{id:1,name:"Анна Козлова",email:"anna@mail.ru",level:3,points:450,sub:"Расширенный",regDate:"2025-09-15"},{id:2,name:"Дмитрий Морозов",email:"dmitry@gmail.com",level:4,points:870,sub:"Премиум",regDate:"2025-06-20"},{id:3,name:"Елена Соколова",email:"elena@yandex.ru",level:2,points:210,sub:"Базовый",regDate:"2025-12-01"},{id:4,name:"Алексей Волков",email:"alexey@mail.ru",level:5,points:1250,sub:"Премиум",regDate:"2025-03-10"},{id:5,name:"Мария Петрова",email:"maria@gmail.com",level:4,points:980,sub:"Расширенный",regDate:"2025-05-22"},{id:6,name:"Сергей Белов",email:"sergey@yandex.ru",level:3,points:540,sub:"Расширенный",regDate:"2025-08-14"},{id:7,name:"Ирина Григорьева",email:"irina@mail.ru",level:2,points:430,sub:"Базовый",regDate:"2025-11-05"},{id:8,name:"Павел Романов",email:"pavel@gmail.com",level:2,points:320,sub:"Базовый",regDate:"2025-10-30"},{id:9,name:"Наталья Фёдорова",email:"natalia@yandex.ru",level:2,points:210,sub:"Расширенный",regDate:"2026-01-12"},{id:10,name:"Виктор Лебедев",email:"victor@mail.ru",level:1,points:150,sub:"Базовый",regDate:"2026-02-18"}],b=[{id:1001,user:"Анна К.",product:"Коробка восстановления",sum:4900,status:"Доставлен",date:"2026-03-01"},{id:1002,user:"Дмитрий М.",product:"Подписка Премиум",sum:5990,status:"Активен",date:"2026-03-02"},{id:1003,user:"Елена С.",product:"Чай «Баланс»",sum:890,status:"В пути",date:"2026-03-03"},{id:1004,user:"Алексей В.",product:"Набор масел",sum:2400,status:"Доставлен",date:"2026-03-04"},{id:1005,user:"Мария П.",product:"Подписка Расширенная",sum:2990,status:"Активен",date:"2026-03-05"}];function x(d){if(!v()){window.location.hash="#/auth";return}const p=r.length,m=7,h=b.reduce((u,e)=>u+e.sum,0),f=3,i={Базовый:0,Расширенный:0,Премиум:0};r.forEach(u=>{i[u.sub]!==void 0&&i[u.sub]++});let a=l("crmSort")||"id",t=l("crmSortDir")||"asc";const g=[...r].sort((u,e)=>{const s=u[a],o=e[a],c=typeof s=="string"?s.localeCompare(o):s-o;return t==="asc"?c:-c});d.innerHTML=`
    <div class="crm-page">
      <h2>CRM Панель управления</h2>

      <!-- Dashboard Stats -->
      <section class="dashboard-stats">
        <div class="dash-card"><div class="dash-number">${p}</div><div class="dash-label">Всего пользователей</div></div>
        <div class="dash-card"><div class="dash-number">${m}</div><div class="dash-label">Активны сегодня</div></div>
        <div class="dash-card"><div class="dash-number">${h.toLocaleString()}₸</div><div class="dash-label">Выручка</div></div>
        <div class="dash-card"><div class="dash-number">+${f}</div><div class="dash-label">Новых за неделю</div></div>
      </section>

      <!-- Users Table -->
      <section class="users-section">
        <h3>Пользователи</h3>
        <div class="table-wrap">
          <table class="crm-table">
            <thead>
              <tr>
                <th data-sort="id">ID ${a==="id"?t==="asc"?"▲":"▼":""}</th>
                <th data-sort="name">Имя ${a==="name"?t==="asc"?"▲":"▼":""}</th>
                <th data-sort="email">Email ${a==="email"?t==="asc"?"▲":"▼":""}</th>
                <th data-sort="level">Уровень ${a==="level"?t==="asc"?"▲":"▼":""}</th>
                <th data-sort="points">Баллы ${a==="points"?t==="asc"?"▲":"▼":""}</th>
                <th data-sort="sub">Подписка ${a==="sub"?t==="asc"?"▲":"▼":""}</th>
                <th data-sort="regDate">Дата рег. ${a==="regDate"?t==="asc"?"▲":"▼":""}</th>
                <th>Действия</th>
              </tr>
            </thead>
            <tbody>
              ${g.map(u=>`
                <tr>
                  <td>${u.id}</td>
                  <td>${u.name}</td>
                  <td>${u.email}</td>
                  <td><span class="level-pill">${u.level}</span></td>
                  <td>${u.points}</td>
                  <td><span class="sub-badge sub-${u.sub==="Премиум"?"premium":u.sub==="Расширенный"?"extended":"basic"}">${u.sub}</span></td>
                  <td>${u.regDate}</td>
                  <td><button class="action-sm" data-user="${u.id}">Просмотр</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Orders -->
      <section class="orders-section">
        <h3>Последние заказы</h3>
        <div class="table-wrap">
          <table class="crm-table">
            <thead>
              <tr><th>ID</th><th>Клиент</th><th>Товар</th><th>Сумма</th><th>Статус</th><th>Дата</th></tr>
            </thead>
            <tbody>
              ${b.map(u=>`
                <tr>
                  <td>#${u.id}</td>
                  <td>${u.user}</td>
                  <td>${u.product}</td>
                  <td>${u.sum.toLocaleString()}₸</td>
                  <td><span class="status-badge status-${u.status==="Доставлен"?"delivered":u.status==="Активен"?"active":"transit"}">${u.status}</span></td>
                  <td>${u.date}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>

      <!-- Subscriptions -->
      <section class="subs-section">
        <h3>Подписки</h3>
        <div class="subs-grid">
          ${Object.entries(i).map(([u,e])=>`
            <div class="sub-stat-card">
              <div class="sub-stat-count">${e}</div>
              <div class="sub-stat-name">${u}</div>
            </div>
          `).join("")}
          <div class="sub-stat-card">
            <div class="sub-stat-count">92%</div>
            <div class="sub-stat-name">Продление</div>
          </div>
        </div>
      </section>

      <!-- Content Management -->
      <section class="content-mgmt">
        <h3>Управление контентом</h3>
        <div class="content-links">
          <a href="#" class="content-link">🧘 Практики (24)</a>
          <a href="#" class="content-link">🎵 Медитации (18)</a>
          <a href="#" class="content-link">📚 Лекции (12)</a>
          <a href="#" class="content-link">📹 Видео (8)</a>
          <a href="#" class="content-link">🌟 Достижения (12)</a>
        </div>
      </section>

      <!-- Analytics -->
      <section class="analytics-section">
        <h3>Аналитика</h3>
        <div class="analytics-placeholder">
          <div class="chart-placeholder">
            <span>📊</span>
            <p>Coming soon</p>
            <small>Графики активности, доходов, роста пользователей</small>
          </div>
          <div class="chart-placeholder">
            <span>📈</span>
            <p>Coming soon</p>
            <small>Воронка конверсии, ретеншн, LTV</small>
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
  `,d.querySelectorAll(".crm-table th[data-sort]").forEach(u=>{u.addEventListener("click",()=>{const e=u.dataset.sort;a===e?t=t==="asc"?"desc":"asc":(a=e,t="asc"),n("crmSort",a),n("crmSortDir",t),x(d)})}),d.querySelectorAll(".action-sm").forEach(u=>{u.addEventListener("click",()=>{const e=r.find(s=>s.id===parseInt(u.dataset.user));e&&alert("Пользователь: "+e.name+`
Email: `+e.email+`
Уровень: `+e.level+`
Баллы: `+e.points+`
Подписка: `+e.sub+`
Регистрация: `+e.regDate)})})}export{x as render};
