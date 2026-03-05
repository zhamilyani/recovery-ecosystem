import{g as i,s as r}from"./store--ZapXBVv.js";import{i as y,u as w,l as D,g as S}from"./index-7-FAF4VG.js";const d=[{id:"av1",icon:"🧘",name:"Медитатор"},{id:"av2",icon:"🧙",name:"Мудрец"},{id:"av3",icon:"🧚",name:"Хранитель"},{id:"av4",icon:"🦸",name:"Герой"},{id:"av5",icon:"🌟",name:"Звезда"},{id:"av6",icon:"🔮",name:"Мистик"}],c=["Стабилизация","Очищение","Наполнение","Сила","Проводник"];function E(e){var n;if(!y()){window.location.hash="#/auth";return}const a=S(),p=a.avatar?((n=d.find(u=>u.id===a.avatar))==null?void 0:n.icon)||a.avatar:null,f=(a.name||"U").charAt(0).toUpperCase(),g=Math.min((a.level||1)-1,c.length-1),b=c[g],o={points:i("points")||a.points||0,practices:i("tasksCompleted")||0,daysActive:i("practiceDays")||0,streak:i("streak")||0},v=i("subscription")||"Базовый",m=i("renewalDate")||"2026-04-06",s=i("settings")||{notifications:!0,theme:"dark",language:"ru"},x=i("profileBio")||"",h=a.createdAt?new Date(a.createdAt).toLocaleDateString("ru-RU"):"—";e.innerHTML=`
    <div class="profile-page">
      <!-- Profile Header -->
      <section class="profile-header">
        <div class="profile-avatar-large">
          ${p||`<span class="avatar-letter">${f}</span>`}
        </div>
        <div class="profile-main-info">
          <h2>${a.name||"Путник"}</h2>
          <p class="profile-email">${a.email||""}</p>
          <span class="profile-level-badge">⭐ ${b} (ур. ${a.level||1})</span>
          <p class="member-since">Участник с: ${h}</p>
        </div>
      </section>

      <!-- Edit Profile -->
      <section class="profile-section">
        <h3>Редактировать профиль</h3>
        <div class="edit-form">
          <div class="form-row">
            <div class="form-group">
              <label>Имя</label>
              <input class="form-input" id="editName" value="${a.name||""}" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input class="form-input" id="editEmail" value="${a.email||""}" />
            </div>
          </div>
          <div class="form-group">
            <label>О себе</label>
            <textarea class="form-input" id="editBio" rows="3" placeholder="Расскажите о себе...">${x}</textarea>
          </div>
          <div class="form-group">
            <label>Аватар</label>
            <div class="avatar-picker">
              ${d.map(u=>`
                <button class="av-pick ${a.avatar===u.id?"selected":""}" data-avatar="${u.id}">
                  <span>${u.icon}</span>
                  <small>${u.name}</small>
                </button>
              `).join("")}
            </div>
          </div>
          <button class="save-btn" id="saveProfile">Сохранить</button>
        </div>
      </section>

      <!-- Statistics -->
      <section class="profile-section">
        <h3>Статистика</h3>
        <div class="profile-stats">
          <div class="p-stat"><div class="p-stat-num">${o.points}</div><div class="p-stat-label">очков</div></div>
          <div class="p-stat"><div class="p-stat-num">${o.practices}</div><div class="p-stat-label">практик</div></div>
          <div class="p-stat"><div class="p-stat-num">${o.daysActive}</div><div class="p-stat-label">дней активности</div></div>
          <div class="p-stat"><div class="p-stat-num">${o.streak}</div><div class="p-stat-label">серия</div></div>
        </div>
      </section>

      <!-- Subscription -->
      <section class="profile-section">
        <h3>Подписка</h3>
        <div class="subscription-info">
          <div class="sub-current">
            <strong>Текущий план:</strong> <span class="sub-plan-name">${v}</span>
          </div>
          <div class="sub-renewal">
            <strong>Продление:</strong> <span>${m}</span>
          </div>
          <button class="upgrade-btn" id="upgradePlan">Повысить план</button>
        </div>
      </section>

      <!-- Services -->
      <section class="profile-section">
        <h3>Услуги</h3>
        <div class="services-grid">
          <div class="service-card">
            <h4>📞 Консьерж-служба</h4>
            <p>Помощь с бронированием ретритов, жильём, любыми вопросами</p>
            <textarea class="form-input" id="conciergeRequest" rows="2" placeholder="Опишите ваш запрос..."></textarea>
            <button class="service-btn" id="sendConcierge">Отправить запрос</button>
          </div>
          <div class="service-card">
            <h4>🎥 Личный разбор</h4>
            <p>Запишитесь на видео/аудио сессию с наставником</p>
            <div class="session-options">
              <label><input type="radio" name="sessionType" value="video" checked> Видео</label>
              <label><input type="radio" name="sessionType" value="audio"> Аудио</label>
            </div>
            <button class="service-btn" id="bookSession">Записаться</button>
          </div>
        </div>
      </section>

      <!-- Settings -->
      <section class="profile-section">
        <h3>Настройки</h3>
        <div class="settings-list">
          <div class="setting-item">
            <span>Уведомления</span>
            <label class="toggle">
              <input type="checkbox" id="notifToggle" ${s.notifications?"checked":""}>
              <span class="toggle-slider"></span>
            </label>
          </div>
          <div class="setting-item">
            <span>Тема оформления</span>
            <select class="form-select" id="themeSelect">
              <option value="dark" ${s.theme==="dark"?"selected":""}>Тёмная</option>
              <option value="light" ${s.theme==="light"?"selected":""}>Светлая</option>
            </select>
          </div>
          <div class="setting-item">
            <span>Язык</span>
            <select class="form-select" id="langSelect">
              <option value="ru" ${s.language==="ru"?"selected":""}>Русский</option>
              <option value="en" ${s.language==="en"?"selected":""}>English</option>
            </select>
          </div>
        </div>
      </section>

      <!-- Legal -->
      <section class="profile-section legal-section">
        <a href="#" class="legal-link">Отказ от медицинской ответственности</a>
        <a href="#" class="legal-link">Пользовательское соглашение</a>
        <a href="#" class="legal-link">Политика конфиденциальности</a>
      </section>

      <!-- Logout -->
      <section class="profile-section">
        <button class="logout-btn" id="logoutBtn">Выйти из аккаунта</button>
      </section>
    </div>

    <style>
      .profile-page { max-width: 750px; margin: 0 auto; padding: 20px; }

      .profile-header {
        display: flex; align-items: center; gap: 24px; margin-bottom: 28px;
        background: linear-gradient(135deg, #7c3aed11, #ec489911);
        padding: 24px; border-radius: 16px; border: 1px solid #334155;
      }
      .profile-avatar-large {
        width: 90px; height: 90px; border-radius: 50%;
        background: linear-gradient(135deg, #7c3aed, #ec4899);
        display: flex; align-items: center; justify-content: center;
        font-size: 3rem; flex-shrink: 0;
      }
      .avatar-letter { color: #fff; font-size: 2.5rem; font-weight: bold; }
      .profile-main-info h2 { margin: 0 0 4px; color: #e2e8f0; }
      .profile-email { color: #94a3b8; font-size: 0.9rem; margin: 0 0 6px; }
      .profile-level-badge {
        display: inline-block; padding: 2px 14px; border-radius: 12px;
        background: #7c3aed22; color: #a78bfa; font-size: 0.85rem;
        border: 1px solid #7c3aed44;
      }
      .member-since { color: #64748b; font-size: 0.8rem; margin: 6px 0 0; }

      .profile-section {
        background: #1e293b; border-radius: 12px; padding: 20px;
        border: 1px solid #334155; margin-bottom: 16px;
      }
      .profile-section h3 { color: #e2e8f0; margin: 0 0 16px; font-size: 1rem; }

      .edit-form { display: flex; flex-direction: column; gap: 14px; }
      .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
      .form-group { display: flex; flex-direction: column; gap: 4px; }
      .form-group label { color: #94a3b8; font-size: 0.8rem; }
      .form-input {
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        color: #e2e8f0; padding: 10px; font-size: 0.9rem; font-family: inherit;
      }
      .form-input:focus { outline: none; border-color: #7c3aed; }

      .avatar-picker { display: flex; gap: 10px; flex-wrap: wrap; }
      .av-pick {
        display: flex; flex-direction: column; align-items: center; gap: 2px;
        padding: 10px 12px; background: #0f172a; border: 2px solid #334155; border-radius: 12px;
        cursor: pointer; transition: all 0.2s; color: #94a3b8; font-size: 0.7rem;
      }
      .av-pick:hover { border-color: #7c3aed; }
      .av-pick.selected { border-color: #fbbf24; box-shadow: 0 0 10px rgba(251,191,36,0.3); }
      .av-pick span { font-size: 2rem; }

      .save-btn {
        padding: 10px 24px; border: none; border-radius: 10px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.9rem; font-weight: 600; align-self: flex-start;
      }
      .save-btn:hover { opacity: 0.9; }

      .profile-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
      .p-stat {
        background: #0f172a; border-radius: 10px; padding: 14px; text-align: center;
      }
      .p-stat-num { font-size: 1.6rem; font-weight: bold; color: #7c3aed; }
      .p-stat-label { font-size: 0.75rem; color: #94a3b8; margin-top: 2px; }

      .subscription-info { display: flex; flex-direction: column; gap: 8px; }
      .sub-current, .sub-renewal { color: #cbd5e1; font-size: 0.9rem; }
      .sub-plan-name { color: #fbbf24; font-weight: bold; }
      .upgrade-btn {
        margin-top: 8px; padding: 10px 20px; border: none; border-radius: 10px;
        background: linear-gradient(135deg, #f59e0b, #ec4899); color: #fff;
        cursor: pointer; font-weight: 600; align-self: flex-start;
      }
      .upgrade-btn:hover { opacity: 0.9; }

      .services-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
      .service-card {
        background: #0f172a; border-radius: 12px; padding: 16px;
        border: 1px solid #334155;
      }
      .service-card h4 { color: #e2e8f0; margin: 0 0 6px; font-size: 0.95rem; }
      .service-card p { color: #94a3b8; font-size: 0.8rem; margin: 0 0 10px; }
      .session-options { display: flex; gap: 16px; margin-bottom: 10px; }
      .session-options label { color: #cbd5e1; font-size: 0.85rem; display: flex; align-items: center; gap: 4px; }
      .session-options input { accent-color: #7c3aed; }
      .service-btn {
        padding: 8px 16px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.8rem; margin-top: 6px;
      }
      .service-btn:hover { opacity: 0.9; }

      .settings-list { display: flex; flex-direction: column; gap: 12px; }
      .setting-item {
        display: flex; justify-content: space-between; align-items: center;
        padding: 10px 0; border-bottom: 1px solid #334155;
      }
      .setting-item:last-child { border-bottom: none; }
      .setting-item span { color: #cbd5e1; font-size: 0.9rem; }

      .toggle { position: relative; display: inline-block; width: 44px; height: 24px; }
      .toggle input { opacity: 0; width: 0; height: 0; }
      .toggle-slider {
        position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
        background: #334155; border-radius: 24px; transition: 0.3s;
      }
      .toggle-slider::before {
        content: ''; position: absolute; height: 18px; width: 18px; left: 3px; bottom: 3px;
        background: #fff; border-radius: 50%; transition: 0.3s;
      }
      .toggle input:checked + .toggle-slider { background: #7c3aed; }
      .toggle input:checked + .toggle-slider::before { transform: translateX(20px); }

      .form-select {
        background: #0f172a; border: 1px solid #334155; border-radius: 8px;
        color: #e2e8f0; padding: 6px 12px; font-size: 0.85rem;
      }
      .form-select:focus { outline: none; border-color: #7c3aed; }

      .legal-section { display: flex; gap: 16px; flex-wrap: wrap; background: transparent; border: none; padding: 0; }
      .legal-link {
        color: #64748b; font-size: 0.8rem; text-decoration: underline;
        transition: color 0.2s;
      }
      .legal-link:hover { color: #94a3b8; }

      .logout-btn {
        width: 100%; padding: 12px; border: 1px solid #ef4444; border-radius: 10px;
        background: transparent; color: #ef4444; cursor: pointer; font-size: 0.9rem;
        transition: all 0.2s;
      }
      .logout-btn:hover { background: #ef444422; }

      @media (max-width: 600px) {
        .profile-header { flex-direction: column; text-align: center; }
        .form-row { grid-template-columns: 1fr; }
        .profile-stats { grid-template-columns: repeat(2, 1fr); }
        .services-grid { grid-template-columns: 1fr; }
      }
    </style>
  `;let l=a.avatar;e.querySelectorAll(".av-pick").forEach(u=>{u.addEventListener("click",()=>{e.querySelectorAll(".av-pick").forEach(t=>t.classList.remove("selected")),u.classList.add("selected"),l=u.dataset.avatar})}),e.querySelector("#saveProfile").addEventListener("click",()=>{const u=e.querySelector("#editName").value.trim(),t=e.querySelector("#editEmail").value.trim(),k=e.querySelector("#editBio").value.trim();u&&w({name:u,email:t,avatar:l}),r("profileBio",k),alert("Профиль сохранён!"),E(e)}),e.querySelector("#upgradePlan").addEventListener("click",()=>{window.location.hash="#/shop"}),e.querySelector("#sendConcierge").addEventListener("click",()=>{if(!e.querySelector("#conciergeRequest").value.trim())return alert("Опишите ваш запрос");alert("Запрос отправлен в консьерж-службу!"),e.querySelector("#conciergeRequest").value=""}),e.querySelector("#bookSession").addEventListener("click",()=>{const u=e.querySelector('input[name="sessionType"]:checked').value;alert("Заявка на "+(u==="video"?"видео":"аудио")+"-сессию отправлена!")}),e.querySelector("#notifToggle").addEventListener("change",u=>{const t=i("settings")||{};t.notifications=u.target.checked,r("settings",t)}),e.querySelector("#themeSelect").addEventListener("change",u=>{const t=i("settings")||{};t.theme=u.target.value,r("settings",t)}),e.querySelector("#langSelect").addEventListener("change",u=>{const t=i("settings")||{};t.language=u.target.value,r("settings",t)}),e.querySelector("#logoutBtn").addEventListener("click",()=>{D()})}export{E as render};
