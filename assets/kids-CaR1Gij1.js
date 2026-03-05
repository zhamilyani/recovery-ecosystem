import{g as q,s as h}from"./store--ZapXBVv.js";import{i as A}from"./index-7-FAF4VG.js";const g=[{id:"young",label:"5–8 лет",icon:"🐣",desc:"Мягкий игровой формат"},{id:"middle",label:"9–12 лет",icon:"🌟",desc:"Приключения и квесты"},{id:"teen",label:"13–16 лет",icon:"🚀",desc:"Глубокие практики"}],f=[{id:"forest",name:"Мир леса",icon:"🌲",color:"#10b981",gradient:"linear-gradient(135deg, #064e3b, #10b981)",bgLight:"#ecfdf5"},{id:"space",name:"Космический мир",icon:"🌌",color:"#7c3aed",gradient:"linear-gradient(135deg, #1e1b4b, #7c3aed)",bgLight:"#ede9fe"},{id:"ocean",name:"Подводный мир",icon:"🌊",color:"#06b6d4",gradient:"linear-gradient(135deg, #164e63, #06b6d4)",bgLight:"#ecfeff"},{id:"light_city",name:"Город света",icon:"🏰",color:"#f59e0b",gradient:"linear-gradient(135deg, #78350f, #f59e0b)",bgLight:"#fffbeb"},{id:"elements",name:"Мир стихий",icon:"🔥",color:"#ec4899",gradient:"linear-gradient(135deg, #831843, #ec4899)",bgLight:"#fdf2f8"}],p=[{id:"a1",icon:"🦸",name:"Герой"},{id:"a2",icon:"🧙",name:"Волшебник"},{id:"a3",icon:"🧚",name:"Фея"},{id:"a4",icon:"🐉",name:"Дракончик"},{id:"a5",icon:"🦄",name:"Единорог"},{id:"a6",icon:"🐱‍🐉",name:"Котодракон"}],m=[{level:1,title:"Новичок",xpNeeded:0,aura:"rgba(136,136,170,0.3)",brightness:.6},{level:2,title:"Ученик",xpNeeded:20,aura:"rgba(16,185,129,0.3)",brightness:.7},{level:3,title:"Следопыт",xpNeeded:50,aura:"rgba(6,182,212,0.4)",brightness:.8},{level:4,title:"Хранитель",xpNeeded:100,aura:"rgba(124,58,237,0.4)",brightness:.9},{level:5,title:"Мастер света",xpNeeded:200,aura:"rgba(245,158,11,0.5)",brightness:1}],c=[{id:"ab1",name:"Световой щит",icon:"🛡️",desc:"Защита от негативных эмоций",unlockLevel:1},{id:"ab2",name:"Спокойное дыхание",icon:"🌬️",desc:"Умение успокаивать себя",unlockLevel:1},{id:"ab3",name:"Эмоциональный радар",icon:"📡",desc:"Понимание своих чувств",unlockLevel:2},{id:"ab4",name:"Внутренний огонь",icon:"🔥",desc:"Сила и уверенность",unlockLevel:3},{id:"ab5",name:"Телепатия добра",icon:"💜",desc:"Сочувствие и эмпатия",unlockLevel:3},{id:"ab6",name:"Космическое зрение",icon:"🔮",desc:"Глубокое понимание мира",unlockLevel:4},{id:"ab7",name:"Гармония стихий",icon:"✨",desc:"Баланс всех энергий",unlockLevel:5}],L=[{id:"calm",name:"Успокаивающая",icon:"🌿",color:"#10b981"},{id:"activate",name:"Активирующая",icon:"⚡",color:"#f59e0b"},{id:"sleep",name:"Для сна",icon:"🌙",color:"#6366f1"},{id:"focus",name:"Концентрация",icon:"🎯",color:"#06b6d4"},{id:"confidence",name:"Уверенность",icon:"💪",color:"#ec4899"}],b={young:[{id:"yq1",title:"Обними облачко",desc:"Сделай 3 глубоких вдоха, представь мягкое облачко",reward:3,icon:"☁️",type:"breathing"},{id:"yq2",title:"Добрый зверёк",desc:"Назови 3 животных, которых любишь",reward:2,icon:"🐻",type:"emotion"},{id:"yq3",title:"Радужный танец",desc:"Потанцуй 1 минутку как любимое животное",reward:3,icon:"🌈",type:"body"},{id:"yq4",title:"Сказка на ночь",desc:"Послушай медитацию перед сном",reward:5,icon:"💫",type:"meditation"}],middle:[{id:"mq1",title:"Очисти световой щит",desc:"Сделай 5 глубоких вдохов, представляя золотой щит",reward:4,icon:"🛡️",type:"breathing"},{id:"mq2",title:"Найди кристалл спокойствия",desc:"Посиди тихо 5 минут с закрытыми глазами",reward:5,icon:"💎",type:"meditation"},{id:"mq3",title:"Победи тёмное облачко",desc:"Назови эмоцию и отпусти её мысленно",reward:4,icon:"🌫️",type:"emotion"},{id:"mq4",title:"Секретная суперсила",desc:"Почувствуй каждую часть тела",reward:6,icon:"✨",type:"body_scan"},{id:"mq5",title:"Собери радужные камни",desc:"Выполни 3 любых задания сегодня",reward:10,icon:"🌈",type:"combo"}],teen:[{id:"tq1",title:"Медитация осознанности",desc:"10 минут медитации с фокусом на дыхании",reward:6,icon:"🧘",type:"meditation"},{id:"tq2",title:"Энергетический скан",desc:"Просканируй тело от макушки до пяток",reward:7,icon:"💠",type:"body_scan"},{id:"tq3",title:"Дневник эмоций",desc:"Запиши 3 эмоции дня и их причины",reward:5,icon:"📓",type:"emotion"},{id:"tq4",title:"Энергетическая практика",desc:"15 минут йоги или цигун",reward:8,icon:"🔥",type:"body"},{id:"tq5",title:"Комбо мастера",desc:"Выполни 4 задания за день",reward:15,icon:"👑",type:"combo"}]};function z(){const r=q("kids")||{};return{crystals:r.crystals||0,xp:r.xp||0,completedQuests:r.completedQuests||[],selectedAvatar:r.selectedAvatar||"a1",selectedWorld:r.selectedWorld||null,ageGroup:r.ageGroup||null,totalCompleted:r.totalCompleted||0,timeToday:r.timeToday||0,streak:r.streak||0,lastActiveDate:r.lastActiveDate||null,musicPlaying:r.musicPlaying||null,parentPin:r.parentPin||"0000",timeLimitMin:r.timeLimitMin||60,history:r.history||[]}}function t(r){h("kids",r)}function y(r){let u=m[0];for(const a of m)r>=a.xpNeeded&&(u=a);return u}function w(r){for(const u of m)if(r<u.xpNeeded)return u;return null}function S(r){const u=y(r),a=w(r);if(!a)return 100;const s=a.xpNeeded-u.xpNeeded,i=r-u.xpNeeded;return Math.round(i/s*100)}function n(r){if(!A()){window.location.hash="#/auth";return}const u=z();if(!u.ageGroup){P(r,u);return}if(!u.selectedWorld){j(r,u);return}C(r,u)}function P(r,u){r.innerHTML=`
    <div class="kids-onboard">
      <div class="kids-onboard__inner">
        <h2>🌟 Добро пожаловать!</h2>
        <p>Сколько тебе лет?</p>
        <div class="age-cards">
          ${g.map(a=>`
            <button class="age-card" data-age="${a.id}">
              <span class="age-icon">${a.icon}</span>
              <strong>${a.label}</strong>
              <small>${a.desc}</small>
            </button>
          `).join("")}
        </div>
      </div>
    </div>
    <style>
      .kids-onboard { display:flex; align-items:center; justify-content:center; min-height:80vh; padding:20px; }
      .kids-onboard__inner { text-align:center; max-width:600px; }
      .kids-onboard h2 { font-size:2rem; color:#e2e8f0; margin-bottom:8px; }
      .kids-onboard p { color:#94a3b8; margin-bottom:32px; font-size:1.1rem; }
      .age-cards { display:flex; gap:16px; justify-content:center; flex-wrap:wrap; }
      .age-card {
        display:flex; flex-direction:column; align-items:center; gap:8px;
        padding:28px 32px; background:#1e293b; border:2px solid #334155; border-radius:20px;
        cursor:pointer; transition:all 0.3s; color:#cbd5e1; min-width:150px;
      }
      .age-card:hover { border-color:#7c3aed; transform:translateY(-6px); box-shadow:0 12px 30px rgba(124,58,237,0.3); }
      .age-icon { font-size:3rem; }
      .age-card strong { font-size:1.1rem; color:#e2e8f0; }
      .age-card small { font-size:0.8rem; color:#64748b; }
    </style>
  `,r.querySelectorAll(".age-card").forEach(a=>{a.addEventListener("click",()=>{u.ageGroup=a.dataset.age,t(u),n(r)})})}function j(r,u){r.innerHTML=`
    <div class="kids-onboard">
      <div class="kids-onboard__inner">
        <h2>🗺️ Выбери свой мир</h2>
        <p>Это пространство создано лично для тебя</p>
        <div class="world-cards">
          ${f.map(a=>`
            <button class="world-card" data-world="${a.id}" style="--wc:${a.color}; --wg:${a.gradient}">
              <span class="world-card__icon">${a.icon}</span>
              <strong>${a.name}</strong>
            </button>
          `).join("")}
        </div>
      </div>
    </div>
    <style>
      .world-cards { display:flex; gap:14px; justify-content:center; flex-wrap:wrap; }
      .world-card {
        display:flex; flex-direction:column; align-items:center; gap:10px;
        padding:24px 20px; background:var(--wg); border:2px solid color-mix(in srgb, var(--wc) 50%, transparent);
        border-radius:20px; cursor:pointer; transition:all 0.3s; color:#fff; min-width:130px;
      }
      .world-card:hover { transform:translateY(-6px) scale(1.05); box-shadow:0 12px 35px color-mix(in srgb, var(--wc) 40%, transparent); }
      .world-card__icon { font-size:3rem; }
      .world-card strong { font-size:0.95rem; }
    </style>
  `,r.querySelectorAll(".world-card").forEach(a=>{a.addEventListener("click",()=>{u.selectedWorld=a.dataset.world,t(u),n(r)})})}function C(r,u){const a=p.find(e=>e.id===u.selectedAvatar)||p[0],s=f.find(e=>e.id===u.selectedWorld)||f[0],i=y(u.xp),k=w(u.xp),_=S(u.xp),$=b[u.ageGroup]||b.middle,l=c.filter(e=>e.unlockLevel<=i.level),F=c.filter(e=>e.unlockLevel>i.level);r.innerHTML=`
    <div class="kids-page" style="--world-color:${s.color}; --world-gradient:${s.gradient}; --brightness:${i.brightness}; --aura:${i.aura}">

      <!-- HEADER -->
      <header class="kp-header">
        <div class="kp-avatar" title="${a.name}">
          <div class="kp-avatar__glow"></div>
          <span class="kp-avatar__icon">${a.icon}</span>
          <span class="kp-avatar__level">${i.level}</span>
        </div>
        <div class="kp-header__info">
          <h2>${i.title} <small>• ${g.find(e=>e.id===u.ageGroup).label}</small></h2>
          <div class="kp-xp-bar">
            <div class="kp-xp-fill" style="width:${_}%"></div>
          </div>
          <div class="kp-xp-label">${k?`${u.xp}/${k.xpNeeded} XP`:"Максимальный уровень!"}</div>
        </div>
        <div class="kp-crystals">💎 ${u.crystals}</div>
        <button class="kp-parent-btn" id="parentBtn">🔒 Родитель</button>
      </header>

      <!-- WORLD BANNER -->
      <section class="kp-world-banner">
        <div class="kp-world-bg"></div>
        <div class="kp-world-content">
          <span class="kp-world-icon">${s.icon}</span>
          <div>
            <h3>${s.name}</h3>
            <p>Уровень света: ${Math.round(i.brightness*100)}%</p>
          </div>
          <button class="kp-world-change" id="changeWorld">Сменить мир</button>
        </div>
      </section>

      <!-- AVATAR PICKER -->
      <section class="kp-section">
        <h3>🎨 Твой герой</h3>
        <div class="kp-avatars">
          ${p.map(e=>`
            <button class="kp-av-btn ${e.id===u.selectedAvatar?"active":""}" data-av="${e.id}">
              <span>${e.icon}</span>
              <small>${e.name}</small>
            </button>
          `).join("")}
        </div>
      </section>

      <!-- MUSIC PLAYER -->
      <section class="kp-section">
        <h3>🎵 Музыка</h3>
        <div class="kp-music-grid">
          ${L.map(e=>`
            <button class="kp-music-btn ${u.musicPlaying===e.id?"playing":""}" data-music="${e.id}" style="--mc:${e.color}">
              <span class="kp-music-icon">${e.icon}</span>
              <span class="kp-music-name">${e.name}</span>
              ${u.musicPlaying===e.id?'<span class="kp-music-eq">🔊</span>':""}
            </button>
          `).join("")}
        </div>
      </section>

      <!-- QUESTS -->
      <section class="kp-section">
        <h3>📜 Квесты</h3>
        <div class="kp-quests">
          ${$.map(e=>{const o=u.completedQuests.includes(e.id);return`
              <div class="kp-quest ${o?"done":""}">
                <span class="kp-quest__icon">${e.icon}</span>
                <div class="kp-quest__body">
                  <strong>${e.title}</strong>
                  <p>${e.desc}</p>
                  <span class="kp-quest__reward">💎+${e.reward} • ⭐+${e.reward}</span>
                </div>
                ${o?'<span class="kp-quest__done">✅</span>':`<button class="kp-quest__btn" data-qid="${e.id}" data-reward="${e.reward}">Выполнить</button>`}
              </div>`}).join("")}
        </div>
      </section>

      <!-- ABILITIES -->
      <section class="kp-section">
        <h3>🔮 Способности</h3>
        <div class="kp-abilities">
          ${l.map(e=>`
            <div class="kp-ability unlocked">
              <span class="kp-ab-icon">${e.icon}</span>
              <strong>${e.name}</strong>
              <small>${e.desc}</small>
            </div>
          `).join("")}
          ${F.map(e=>`
            <div class="kp-ability locked">
              <span class="kp-ab-icon">🔒</span>
              <strong>${e.name}</strong>
              <small>Уровень ${e.unlockLevel}</small>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- ENERGY PASSPORT -->
      <section class="kp-section">
        <h3>📋 Энергетический паспорт</h3>
        <div class="kp-passport">
          <div class="kp-passport__avatar">
            <div class="kp-passport__glow" style="box-shadow:0 0 30px ${i.aura}"></div>
            <span>${a.icon}</span>
          </div>
          <div class="kp-passport__info">
            <div class="kp-passport__row"><span>Уровень</span><strong>${i.level} — ${i.title}</strong></div>
            <div class="kp-passport__row"><span>Мир</span><strong>${s.icon} ${s.name}</strong></div>
            <div class="kp-passport__row"><span>Кристаллы</span><strong>💎 ${u.crystals}</strong></div>
            <div class="kp-passport__row"><span>Опыт</span><strong>⭐ ${u.xp} XP</strong></div>
            <div class="kp-passport__row"><span>Квестов пройдено</span><strong>${u.totalCompleted}</strong></div>
            <div class="kp-passport__row"><span>Способностей</span><strong>${l.length}/${c.length}</strong></div>
            <div class="kp-passport__row"><span>Сильные стороны</span><strong>${l.slice(0,3).map(e=>e.icon).join(" ")||"—"}</strong></div>
          </div>
        </div>
      </section>

      <!-- PARENT PANEL (hidden) -->
      <div class="kp-parent-panel" id="parentPanel" style="display:none">
        <div class="kp-parent-overlay" id="parentOverlay"></div>
        <div class="kp-parent-modal">
          <div class="kp-parent-header">
            <h3>📊 Родительский контроль</h3>
            <button class="kp-parent-close" id="parentClose">✕</button>
          </div>
          <div class="kp-parent-body">
            <div class="kp-parent-stats">
              <div class="kp-ps"><strong>${u.totalCompleted}</strong><span>Заданий</span></div>
              <div class="kp-ps"><strong>${u.xp} XP</strong><span>Опыт</span></div>
              <div class="kp-ps"><strong>${u.crystals}</strong><span>Кристаллы</span></div>
              <div class="kp-ps"><strong>${u.timeToday} мин</strong><span>Сегодня</span></div>
              <div class="kp-ps"><strong>Ур. ${i.level}</strong><span>${i.title}</span></div>
              <div class="kp-ps"><strong>${l.length}</strong><span>Способности</span></div>
            </div>

            <h4>Последние активности</h4>
            <ul class="kp-parent-history">
              ${u.history.slice(-8).reverse().map(e=>`<li>✅ ${e}</li>`).join("")||"<li>Пока нет</li>"}
            </ul>

            <h4>💡 Рекомендации</h4>
            <ul class="kp-parent-tips">
              <li>Попробуйте вместе дыхательную практику перед сном</li>
              <li>Обсудите эмоции дня в игровой форме</li>
              <li>Похвалите за каждый квест</li>
              <li>Предложите сменить мир для разнообразия</li>
            </ul>

            <h4>⚙️ Настройки</h4>
            <div class="kp-parent-settings">
              <label>Лимит времени (мин)
                <input type="number" id="timeLimitInput" value="${u.timeLimitMin}" min="10" max="180" step="10">
              </label>
              <label>Возрастная группа
                <select id="ageGroupSelect">
                  ${g.map(e=>`<option value="${e.id}" ${e.id===u.ageGroup?"selected":""}>${e.label}</option>`).join("")}
                </select>
              </label>
              <button class="kp-reset-btn" id="resetProgress">Сбросить прогресс</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <style>
      /* ===== KIDS PAGE ===== */
      .kids-page {
        max-width:880px; margin:0 auto; padding:20px;
        filter:brightness(var(--brightness));
        transition: filter 0.5s;
      }

      /* Header */
      .kp-header {
        display:flex; align-items:center; gap:16px; padding:20px;
        background:var(--world-gradient); border-radius:20px;
        border:2px solid color-mix(in srgb, var(--world-color) 50%, transparent);
        margin-bottom:24px; position:relative; overflow:hidden;
      }
      .kp-header::after {
        content:''; position:absolute; top:-50%; right:-10%; width:200px; height:200px;
        background:radial-gradient(circle, rgba(255,255,255,0.08), transparent 70%);
        pointer-events:none;
      }
      .kp-avatar { position:relative; }
      .kp-avatar__glow {
        position:absolute; inset:-8px; border-radius:50%;
        background:var(--aura); filter:blur(12px); animation:glow-pulse 3s ease-in-out infinite;
      }
      .kp-avatar__icon { font-size:3.5rem; position:relative; z-index:1; }
      .kp-avatar__level {
        position:absolute; bottom:-4px; right:-4px; width:24px; height:24px;
        background:var(--world-color); border-radius:50%; display:flex;
        align-items:center; justify-content:center; font-size:0.7rem;
        font-weight:800; color:#fff; z-index:2; border:2px solid #0f172a;
      }
      .kp-header__info { flex:1; min-width:0; }
      .kp-header__info h2 { margin:0 0 8px; color:#fff; font-size:1.2rem; }
      .kp-header__info small { color:rgba(255,255,255,0.6); font-weight:400; font-size:0.8rem; }
      .kp-xp-bar {
        height:8px; background:rgba(0,0,0,0.3); border-radius:10px; overflow:hidden;
      }
      .kp-xp-fill {
        height:100%; border-radius:10px; transition:width 0.6s;
        background:linear-gradient(90deg, #fbbf24, #f59e0b);
      }
      .kp-xp-label { font-size:0.75rem; color:rgba(255,255,255,0.6); margin-top:4px; }
      .kp-crystals {
        font-size:1.2rem; font-weight:700; color:#fbbf24;
        padding:8px 16px; background:rgba(0,0,0,0.3); border-radius:12px;
        white-space:nowrap;
      }
      .kp-parent-btn {
        padding:8px 14px; border:1px solid rgba(255,255,255,0.2); border-radius:10px;
        background:rgba(0,0,0,0.3); color:rgba(255,255,255,0.7); cursor:pointer;
        font-size:0.8rem; transition:all 0.2s; white-space:nowrap;
      }
      .kp-parent-btn:hover { border-color:rgba(255,255,255,0.5); color:#fff; }

      /* World Banner */
      .kp-world-banner {
        position:relative; border-radius:16px; overflow:hidden;
        margin-bottom:24px; border:2px solid color-mix(in srgb, var(--world-color) 30%, transparent);
      }
      .kp-world-bg {
        position:absolute; inset:0;
        background:var(--world-gradient); opacity:0.3;
      }
      .kp-world-content {
        position:relative; display:flex; align-items:center; gap:16px; padding:20px;
      }
      .kp-world-icon { font-size:2.5rem; }
      .kp-world-content h3 { color:#e2e8f0; margin:0; font-size:1.1rem; }
      .kp-world-content p { color:#94a3b8; margin:4px 0 0; font-size:0.8rem; }
      .kp-world-change {
        margin-left:auto; padding:6px 14px; border:1px solid #475569; border-radius:8px;
        background:#1e293b; color:#94a3b8; cursor:pointer; font-size:0.8rem; transition:all 0.2s;
      }
      .kp-world-change:hover { border-color:var(--world-color); color:#e2e8f0; }

      /* Sections */
      .kp-section { margin-bottom:24px; }
      .kp-section h3 { color:#e2e8f0; margin-bottom:12px; font-size:1.05rem; }

      /* Avatars */
      .kp-avatars { display:flex; gap:10px; flex-wrap:wrap; }
      .kp-av-btn {
        display:flex; flex-direction:column; align-items:center; gap:4px;
        padding:12px 14px; background:#1e293b; border:2px solid #334155; border-radius:16px;
        cursor:pointer; transition:all 0.2s; color:#cbd5e1; font-size:0.75rem;
      }
      .kp-av-btn span { font-size:2.2rem; }
      .kp-av-btn:hover { border-color:var(--world-color); transform:scale(1.05); }
      .kp-av-btn.active { border-color:#fbbf24; box-shadow:0 0 15px rgba(251,191,36,0.3); }

      /* Music */
      .kp-music-grid { display:flex; gap:10px; flex-wrap:wrap; }
      .kp-music-btn {
        display:flex; align-items:center; gap:8px; padding:12px 18px;
        background:color-mix(in srgb, var(--mc) 12%, #1e293b);
        border:2px solid color-mix(in srgb, var(--mc) 30%, transparent);
        border-radius:14px; cursor:pointer; transition:all 0.2s; color:#cbd5e1;
      }
      .kp-music-btn:hover { border-color:var(--mc); transform:translateY(-2px); }
      .kp-music-btn.playing {
        border-color:var(--mc); box-shadow:0 0 20px color-mix(in srgb, var(--mc) 30%, transparent);
        background:color-mix(in srgb, var(--mc) 20%, #1e293b);
      }
      .kp-music-icon { font-size:1.3rem; }
      .kp-music-name { font-size:0.85rem; font-weight:500; }
      .kp-music-eq { font-size:0.9rem; animation:pulse-eq 1s ease-in-out infinite; }

      /* Quests */
      .kp-quests { display:flex; flex-direction:column; gap:10px; }
      .kp-quest {
        display:flex; align-items:center; gap:14px; padding:16px;
        background:#1e293b; border:2px solid #334155; border-radius:16px; transition:all 0.2s;
      }
      .kp-quest:hover { border-color:var(--world-color); }
      .kp-quest.done { opacity:0.5; }
      .kp-quest__icon { font-size:2rem; min-width:40px; text-align:center; }
      .kp-quest__body { flex:1; }
      .kp-quest__body strong { color:#e2e8f0; display:block; margin-bottom:2px; }
      .kp-quest__body p { margin:0 0 4px; font-size:0.8rem; color:#94a3b8; }
      .kp-quest__reward { font-size:0.75rem; color:#a78bfa; }
      .kp-quest__btn {
        padding:10px 18px; border:none; border-radius:12px; cursor:pointer;
        background:linear-gradient(135deg, var(--world-color), color-mix(in srgb, var(--world-color) 70%, #000));
        color:#fff; font-weight:bold; font-size:0.85rem; transition:transform 0.15s; white-space:nowrap;
      }
      .kp-quest__btn:hover { transform:scale(1.05); }
      .kp-quest__done { font-size:1.5rem; }

      /* Abilities */
      .kp-abilities { display:grid; grid-template-columns:repeat(auto-fill, minmax(140px, 1fr)); gap:10px; }
      .kp-ability {
        display:flex; flex-direction:column; align-items:center; gap:6px; padding:16px 10px;
        background:#1e293b; border:2px solid #334155; border-radius:16px; text-align:center;
        transition:all 0.3s;
      }
      .kp-ability.unlocked {
        border-color:color-mix(in srgb, var(--world-color) 50%, transparent);
        box-shadow:0 0 15px color-mix(in srgb, var(--world-color) 20%, transparent);
      }
      .kp-ability.locked { opacity:0.35; filter:grayscale(0.6); }
      .kp-ab-icon { font-size:1.8rem; }
      .kp-ability strong { color:#e2e8f0; font-size:0.8rem; }
      .kp-ability small { color:#64748b; font-size:0.7rem; }

      /* Passport */
      .kp-passport {
        display:flex; gap:24px; padding:24px; background:#1e293b;
        border:2px solid color-mix(in srgb, var(--world-color) 30%, transparent);
        border-radius:20px;
      }
      .kp-passport__avatar {
        position:relative; display:flex; align-items:center; justify-content:center;
        width:100px; height:100px; flex-shrink:0;
      }
      .kp-passport__glow {
        position:absolute; inset:0; border-radius:50%; filter:blur(15px);
      }
      .kp-passport__avatar span { font-size:4rem; position:relative; z-index:1; }
      .kp-passport__info { flex:1; }
      .kp-passport__row {
        display:flex; justify-content:space-between; padding:6px 0;
        border-bottom:1px solid #334155; font-size:0.85rem;
      }
      .kp-passport__row:last-child { border:none; }
      .kp-passport__row span { color:#94a3b8; }
      .kp-passport__row strong { color:#e2e8f0; }

      /* Parent Panel */
      .kp-parent-panel { position:fixed; inset:0; z-index:1000; }
      .kp-parent-overlay { position:absolute; inset:0; background:rgba(0,0,0,0.7); backdrop-filter:blur(4px); }
      .kp-parent-modal {
        position:absolute; top:50%; left:50%; transform:translate(-50%,-50%);
        background:#0f172a; border:2px solid #334155; border-radius:20px;
        width:90%; max-width:600px; max-height:85vh; overflow-y:auto;
      }
      .kp-parent-header {
        display:flex; align-items:center; justify-content:space-between;
        padding:20px 24px; border-bottom:1px solid #1e293b;
      }
      .kp-parent-header h3 { color:#e2e8f0; margin:0; }
      .kp-parent-close {
        background:none; border:none; color:#94a3b8; font-size:1.3rem; cursor:pointer;
        padding:4px 8px; border-radius:8px;
      }
      .kp-parent-close:hover { color:#e2e8f0; background:#1e293b; }
      .kp-parent-body { padding:24px; }
      .kp-parent-body h4 { color:#cbd5e1; margin:20px 0 10px; font-size:0.9rem; }
      .kp-parent-stats { display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; }
      .kp-ps {
        background:#1e293b; padding:14px; text-align:center; border-radius:12px;
      }
      .kp-ps strong { display:block; font-size:1.2rem; color:var(--world-color, #7c3aed); }
      .kp-ps span { font-size:0.7rem; color:#64748b; }
      .kp-parent-history, .kp-parent-tips { padding:0; list-style:none; }
      .kp-parent-history li, .kp-parent-tips li { padding:4px 0; color:#94a3b8; font-size:0.85rem; }
      .kp-parent-settings { display:flex; flex-direction:column; gap:12px; }
      .kp-parent-settings label {
        display:flex; justify-content:space-between; align-items:center;
        color:#94a3b8; font-size:0.85rem;
      }
      .kp-parent-settings input, .kp-parent-settings select {
        padding:6px 10px; background:#1e293b; border:1px solid #334155; border-radius:8px;
        color:#e2e8f0; font-size:0.85rem; width:120px;
      }
      .kp-reset-btn {
        padding:8px 16px; background:#7f1d1d; border:1px solid #991b1b; border-radius:8px;
        color:#fca5a5; cursor:pointer; font-size:0.8rem; align-self:flex-start; transition:all 0.2s;
      }
      .kp-reset-btn:hover { background:#991b1b; }

      /* Animations */
      @keyframes glow-pulse {
        0%, 100% { opacity:0.5; transform:scale(1); }
        50% { opacity:1; transform:scale(1.1); }
      }
      @keyframes pulse-eq {
        0%, 100% { opacity:1; }
        50% { opacity:0.4; }
      }

      /* Mobile */
      @media (max-width:640px) {
        .kp-header { flex-wrap:wrap; }
        .kp-crystals { order:3; }
        .kp-parent-btn { order:4; width:100%; text-align:center; }
        .kp-parent-stats { grid-template-columns:repeat(2, 1fr); }
        .kp-passport { flex-direction:column; align-items:center; text-align:center; }
        .kp-passport__row { flex-direction:column; gap:2px; text-align:center; }
        .kp-abilities { grid-template-columns:repeat(2, 1fr); }
      }
    </style>
  `,r.querySelectorAll(".kp-av-btn").forEach(e=>{e.addEventListener("click",()=>{u.selectedAvatar=e.dataset.av,t(u),n(r)})}),r.querySelector("#changeWorld").addEventListener("click",()=>{u.selectedWorld=null,t(u),n(r)}),r.querySelectorAll(".kp-music-btn").forEach(e=>{e.addEventListener("click",()=>{const o=e.dataset.music;u.musicPlaying=u.musicPlaying===o?null:o,t(u),n(r)})}),r.querySelectorAll(".kp-quest__btn").forEach(e=>{e.addEventListener("click",()=>{const o=e.dataset.qid,x=parseInt(e.dataset.reward);if(!u.completedQuests.includes(o)){u.completedQuests.push(o),u.crystals+=x,u.xp+=x,u.totalCompleted+=1,u.timeToday+=5;const v=(b[u.ageGroup]||[]).find(E=>E.id===o);v&&u.history.push(v.title),t(u),n(r)}})});const d=r.querySelector("#parentPanel");r.querySelector("#parentBtn").addEventListener("click",()=>{d.style.display="block"}),r.querySelector("#parentClose").addEventListener("click",()=>{d.style.display="none"}),r.querySelector("#parentOverlay").addEventListener("click",()=>{d.style.display="none"}),r.querySelector("#timeLimitInput").addEventListener("change",e=>{u.timeLimitMin=parseInt(e.target.value)||60,t(u)}),r.querySelector("#ageGroupSelect").addEventListener("change",e=>{u.ageGroup=e.target.value,u.completedQuests=[],t(u),d.style.display="none",n(r)}),r.querySelector("#resetProgress").addEventListener("click",()=>{confirm("Сбросить весь прогресс ребёнка?")&&(h("kids",{}),d.style.display="none",n(r))})}export{n as render};
