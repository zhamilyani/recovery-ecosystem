import{g as a,s as n}from"./store--ZapXBVv.js";import{i as D,a as m,g as k}from"./index-7-FAF4VG.js";const r=[{name:"Стабилизация",min:0,max:99,color:"#94a3b8",glow:"#94a3b866"},{name:"Очищение",min:100,max:299,color:"#38bdf8",glow:"#38bdf866"},{name:"Наполнение",min:300,max:599,color:"#a78bfa",glow:"#a78bfa66"},{name:"Сила",min:600,max:999,color:"#f59e0b",glow:"#f59e0b66"},{name:"Проводник",min:1e3,max:1/0,color:"#ec4899",glow:"#ec489966"}],$=[{id:"first_step",icon:"✨",title:"Первый шаг",desc:"Завершить первую практику",condition:e=>e.tasksCompleted>=1},{id:"week_aware",icon:"🔥",title:"Неделя осознанности",desc:"Серия 7 дней",condition:e=>e.streak>=7},{id:"meditation_master",icon:"🧘",title:"Мастер медитации",desc:"50 медитаций",condition:e=>e.meditations>=50},{id:"early_bird",icon:"🌅",title:"Ранняя птица",desc:"10 утренних ритуалов",condition:e=>e.morningRituals>=10},{id:"artifact_collector",icon:"💎",title:"Собиратель артефактов",desc:"Завершить 10 ритуалов",condition:e=>e.rituals>=10},{id:"aura_keeper",icon:"🔮",title:"Хранитель ауры",desc:"Аура > 80",condition:e=>e.aura>80},{id:"energy_warrior",icon:"⚡",title:"Энергетический воин",desc:"Энергия > 90",condition:e=>e.energy>90},{id:"light_guide",icon:"🌟",title:"Проводник света",desc:"Достичь 5 уровня",condition:e=>e.level>=5},{id:"breath_master",icon:"🌬️",title:"Мастер дыхания",desc:"30 дыхательных практик",condition:e=>e.breathingPractices>=30},{id:"journal_keeper",icon:"📖",title:"Хранитель дневника",desc:"20 записей в дневнике",condition:e=>e.diaryEntries>=20},{id:"night_owl",icon:"🌙",title:"Ночной страж",desc:"10 вечерних медитаций",condition:e=>e.eveningMeditations>=10},{id:"community_star",icon:"🌞",title:"Звезда сообщества",desc:"Получить 50 лайков",condition:e=>e.likesReceived>=50}],w=[{id:"ch1",title:"Очистить страх",xp:25,type:"breathing"},{id:"ch2",title:"Отпустить обиду",xp:30,type:"meditation"},{id:"ch3",title:"Принять тень",xp:35,type:"journal"},{id:"ch4",title:"Растворить гнев",xp:20,type:"body_scan"},{id:"ch5",title:"Освободить сердце",xp:40,type:"gratitude"}],f=[{id:"art1",name:"Кристалл спокойствия",icon:"💎"},{id:"art2",name:"Перо лёгкости",icon:"🪶"},{id:"art3",name:"Ключ осознанности",icon:"🔑"},{id:"art4",name:"Щит защиты",icon:"🛡️"},{id:"art5",name:"Звезда силы",icon:"⭐"},{id:"art6",name:"Лунный камень",icon:"🌙"},{id:"art7",name:"Солнечный диск",icon:"☀️"},{id:"art8",name:"Корень жизни",icon:"🌿"}];function E(e){const d=r.findIndex(t=>e>=t.min&&e<=t.max);return d===-1?0:d}function C(){return{points:a("points")||0,energy:a("energy")||65,aura:a("aura")||50,streak:a("streak")||0,tasksCompleted:a("tasksCompleted")||0,meditations:a("meditations")||0,morningRituals:a("morningRituals")||0,rituals:a("rituals")||0,breathingPractices:a("breathingPractices")||0,diaryEntries:a("diary")?a("diary").length:0,eveningMeditations:a("eveningMeditations")||0,likesReceived:a("likesReceived")||0,level:0}}function x(e){if(!D()){window.location.hash="#/auth";return}const d=k(),t=C();t.level=E(t.points);const s=r[t.level],p=r[Math.min(t.level+1,r.length-1)],g=s.max===1/0?100:Math.round((t.points-s.min)/(s.max-s.min+1)*100),v=(d.name||"U").charAt(0).toUpperCase(),h=a("earnedAchievements")||[],y=a("completedChallenges")||[],b=a("collectedArtifacts")||[];e.innerHTML=`
    <div class="progress-page">
      <!-- Avatar Section -->
      <section class="avatar-section">
        <div class="avatar-frame" style="box-shadow: 0 0 20px ${s.glow}, 0 0 40px ${s.glow}; border-color: ${s.color}">
          <div class="avatar-circle" style="background: linear-gradient(135deg, ${s.color}, #7c3aed)">${v}</div>
        </div>
        <div class="avatar-info">
          <h2>${d.name||"Путник"}</h2>
          <span class="title-badge" style="border-color: ${s.color}; color: ${s.color}">${s.name}</span>
          <span class="xp-text">${t.points} XP</span>
        </div>
      </section>

      <!-- Level System -->
      <section class="level-system">
        <h3>Уровень развития</h3>
        <div class="levels-track">
          ${r.map((u,i)=>`
            <div class="level-node ${i<=t.level?"active":""} ${i===t.level?"current":""}" style="--clr: ${u.color}">
              <div class="level-dot">${i+1}</div>
              <span class="level-name">${u.name}</span>
              <span class="level-xp">${u.min}${u.max===1/0?"+":"-"+u.max} XP</span>
            </div>
            ${i<r.length-1?`<div class="level-line ${i<t.level?"filled":""}"></div>`:""}
          `).join("")}
        </div>
        <div class="current-progress">
          <div class="bar-label"><span>Прогресс к: ${p.name}</span><span>${g}%</span></div>
          <div class="progress-bar xl"><div class="progress-fill" style="width:${g}%; background: linear-gradient(90deg, ${s.color}, ${p.color})"></div></div>
        </div>
      </section>

      <!-- Energy & Aura -->
      <section class="bars-section">
        <div class="big-bar">
          <div class="bar-header">
            <span class="bar-icon">⚡</span>
            <span class="bar-title">Энергия</span>
            <span class="bar-value">${t.energy}/100</span>
          </div>
          <div class="progress-bar xl energy-bar"><div class="progress-fill animated" style="width:${t.energy}%"></div></div>
        </div>
        <div class="big-bar">
          <div class="bar-header">
            <span class="bar-icon">🔮</span>
            <span class="bar-title">Чистота ауры</span>
            <span class="bar-value">${t.aura}/100</span>
          </div>
          <div class="progress-bar xl aura-bar"><div class="progress-fill animated" style="width:${t.aura}%"></div></div>
        </div>
      </section>

      <!-- Points & Stats -->
      <section class="stats-grid">
        <div class="stat-card glow"><div class="stat-number">${t.points}</div><div class="stat-label">очков XP</div></div>
        <div class="stat-card glow"><div class="stat-number">${t.streak}</div><div class="stat-label">дней серии</div></div>
        <div class="stat-card glow"><div class="stat-number">${t.tasksCompleted}</div><div class="stat-label">практик</div></div>
        <div class="stat-card glow"><div class="stat-number">${t.meditations}</div><div class="stat-label">медитаций</div></div>
      </section>

      <!-- Achievements Grid -->
      <section class="achievements-section">
        <h3>Достижения</h3>
        <div class="achievements-grid">
          ${$.map(u=>`
              <div class="ach-card ${h.includes(u.id)||u.condition(t)?"earned":"locked"}">
                <span class="ach-icon">${u.icon}</span>
                <strong>${u.title}</strong>
                <p>${u.desc}</p>
              </div>
            `).join("")}
        </div>
      </section>

      <!-- Game Mechanics -->
      <section class="game-section">
        <h3>Игровые механики</h3>

        <div class="game-block">
          <h4>💥 Очищение блоков</h4>
          <div class="challenges-list">
            ${w.map(u=>{const i=y.includes(u.id);return`
                <div class="challenge-item ${i?"done":""}">
                  <div class="challenge-info">
                    <span>${i?"✅":"⬜"} ${u.title}</span>
                    <span class="challenge-xp">+${u.xp} XP</span>
                  </div>
                  ${i?"":`<button class="btn-small complete-challenge" data-id="${u.id}" data-xp="${u.xp}">Выполнить</button>`}
                </div>
              `}).join("")}
          </div>
        </div>

        <div class="game-block">
          <h4>💎 Сбор артефактов (${b.length}/${f.length})</h4>
          <div class="artifacts-grid">
            ${f.map(u=>{const i=b.includes(u.id);return`<div class="artifact ${i?"collected":"hidden-artifact"}" title="${u.name}">
                <span>${i?u.icon:"❓"}</span>
                <small>${i?u.name:"???"}</small>
              </div>`}).join("")}
          </div>
        </div>

        <div class="game-block">
          <h4>⚡ Быстрые практики</h4>
          <div class="quick-practices">
            <button class="practice-action" data-type="meditation" data-xp="15">🧘 Медитация (+15 XP)</button>
            <button class="practice-action" data-type="breathing" data-xp="10">🌬️ Дыхание (+10 XP)</button>
            <button class="practice-action" data-type="gratitude" data-xp="10">🙏 Благодарность (+10 XP)</button>
            <button class="practice-action" data-type="body_scan" data-xp="20">🫀 Скан тела (+20 XP)</button>
          </div>
        </div>
      </section>
    </div>

    <style>
      .progress-page { max-width: 850px; margin: 0 auto; padding: 20px; }

      .avatar-section { display: flex; align-items: center; gap: 24px; margin-bottom: 32px; }
      .avatar-frame {
        width: 90px; height: 90px; border-radius: 50%; border: 3px solid;
        display: flex; align-items: center; justify-content: center;
        animation: pulseGlow 2s ease-in-out infinite;
      }
      .avatar-circle {
        width: 80px; height: 80px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        color: #fff; font-size: 36px; font-weight: bold;
      }
      .avatar-info h2 { margin: 0 0 6px; color: #e2e8f0; }
      .title-badge {
        display: inline-block; padding: 2px 14px; border-radius: 12px;
        border: 1px solid; font-size: 0.85rem; margin-right: 8px;
        background: rgba(255,255,255,0.05);
      }
      .xp-text { color: #fbbf24; font-weight: bold; font-size: 0.9rem; }

      @keyframes pulseGlow {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(1.2); }
      }

      .level-system { margin-bottom: 28px; }
      .level-system h3, .achievements-section h3, .game-section h3 { color: #e2e8f0; margin-bottom: 16px; }
      .levels-track { display: flex; align-items: center; gap: 0; margin-bottom: 20px; overflow-x: auto; padding: 10px 0; }
      .level-node { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 80px; opacity: 0.4; transition: all 0.3s; }
      .level-node.active { opacity: 1; }
      .level-node.current { transform: scale(1.1); }
      .level-dot {
        width: 36px; height: 36px; border-radius: 50%;
        background: var(--clr); color: #fff; display: flex; align-items: center; justify-content: center;
        font-weight: bold; font-size: 1rem;
      }
      .level-name { font-size: 0.75rem; color: #cbd5e1; text-align: center; }
      .level-xp { font-size: 0.65rem; color: #64748b; }
      .level-line { flex: 1; height: 3px; background: #334155; min-width: 20px; }
      .level-line.filled { background: linear-gradient(90deg, #7c3aed, #a78bfa); }

      .current-progress { margin-top: 8px; }
      .bar-label { display: flex; justify-content: space-between; font-size: 0.85rem; color: #94a3b8; margin-bottom: 4px; }
      .progress-bar { height: 10px; border-radius: 5px; background: #1e293b; overflow: hidden; }
      .progress-bar.xl { height: 16px; border-radius: 8px; }
      .progress-fill { height: 100%; border-radius: inherit; transition: width 0.8s ease; }
      .progress-fill.animated { animation: shimmer 2s infinite; }

      @keyframes shimmer {
        0% { filter: brightness(1); }
        50% { filter: brightness(1.3); }
        100% { filter: brightness(1); }
      }

      .bars-section { display: grid; gap: 16px; margin-bottom: 28px; }
      .big-bar { background: #1e293b; padding: 16px; border-radius: 12px; border: 1px solid #334155; }
      .bar-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
      .bar-icon { font-size: 1.4rem; }
      .bar-title { flex: 1; color: #e2e8f0; font-weight: 600; }
      .bar-value { color: #94a3b8; font-size: 0.9rem; }
      .energy-bar .progress-fill { background: linear-gradient(90deg, #10b981, #06b6d4); }
      .aura-bar .progress-fill { background: linear-gradient(90deg, #8b5cf6, #ec4899); }

      .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 28px; }
      .stat-card.glow {
        background: #1e293b; border-radius: 12px; padding: 16px; text-align: center;
        border: 1px solid #334155; transition: box-shadow 0.3s;
      }
      .stat-card.glow:hover { box-shadow: 0 0 20px rgba(124,58,237,0.3); }
      .stat-number { font-size: 1.8rem; font-weight: bold; color: #7c3aed; }
      .stat-label { font-size: 0.75rem; color: #94a3b8; margin-top: 4px; }

      .achievements-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; margin-bottom: 28px; }
      .ach-card {
        background: #1e293b; border-radius: 12px; padding: 14px; text-align: center;
        border: 1px solid #334155; transition: all 0.3s;
      }
      .ach-card.locked { opacity: 0.35; filter: grayscale(1); }
      .ach-card.earned {
        border-color: #fbbf24; box-shadow: 0 0 15px rgba(251,191,36,0.25);
        animation: goldPulse 3s ease-in-out infinite;
      }
      @keyframes goldPulse {
        0%, 100% { box-shadow: 0 0 10px rgba(251,191,36,0.2); }
        50% { box-shadow: 0 0 25px rgba(251,191,36,0.4); }
      }
      .ach-icon { font-size: 2rem; display: block; margin-bottom: 6px; }
      .ach-card strong { color: #e2e8f0; font-size: 0.8rem; display: block; }
      .ach-card p { margin: 4px 0 0; font-size: 0.7rem; color: #94a3b8; }

      .game-section { margin-bottom: 28px; }
      .game-block { background: #1e293b; border-radius: 12px; padding: 20px; border: 1px solid #334155; margin-bottom: 16px; }
      .game-block h4 { color: #e2e8f0; margin: 0 0 12px; font-size: 1rem; }

      .challenges-list { display: flex; flex-direction: column; gap: 8px; }
      .challenge-item {
        display: flex; align-items: center; justify-content: space-between;
        padding: 10px 14px; background: #0f172a; border-radius: 8px;
      }
      .challenge-item.done { opacity: 0.5; }
      .challenge-info { display: flex; align-items: center; gap: 8px; color: #cbd5e1; font-size: 0.9rem; }
      .challenge-xp { color: #fbbf24; font-size: 0.8rem; font-weight: bold; }
      .btn-small {
        padding: 6px 14px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff; font-size: 0.8rem;
        transition: transform 0.15s;
      }
      .btn-small:hover { transform: scale(1.05); }

      .artifacts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; }
      .artifact {
        display: flex; flex-direction: column; align-items: center; gap: 4px;
        padding: 12px 8px; background: #0f172a; border-radius: 10px; text-align: center;
      }
      .artifact span { font-size: 1.8rem; }
      .artifact small { font-size: 0.65rem; color: #94a3b8; }
      .artifact.collected { border: 1px solid #fbbf24; box-shadow: 0 0 10px rgba(251,191,36,0.2); }
      .artifact.hidden-artifact { opacity: 0.3; }

      .quick-practices { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
      .practice-action {
        padding: 14px 12px; border: none; border-radius: 12px; cursor: pointer;
        background: linear-gradient(135deg, #1e293b, #334155); color: #e2e8f0;
        font-size: 0.9rem; font-weight: 600; border: 1px solid #475569;
        transition: all 0.2s;
      }
      .practice-action:hover { transform: translateY(-2px); border-color: #7c3aed; box-shadow: 0 4px 15px rgba(124,58,237,0.3); }

      @media (max-width: 600px) {
        .stats-grid { grid-template-columns: repeat(2, 1fr); }
        .achievements-grid { grid-template-columns: repeat(2, 1fr); }
        .quick-practices { grid-template-columns: 1fr; }
        .levels-track { justify-content: flex-start; }
        .avatar-section { flex-direction: column; text-align: center; }
      }
    </style>
  `,e.querySelectorAll(".complete-challenge").forEach(u=>{u.addEventListener("click",()=>{const i=u.dataset.id,o=parseInt(u.dataset.xp),l=a("completedChallenges")||[];if(!l.includes(i)){l.push(i),n("completedChallenges",l);const c=(a("points")||0)+o;n("points",c),m(o),x(e)}})}),e.querySelectorAll(".practice-action").forEach(u=>{u.addEventListener("click",()=>{const i=u.dataset.type,o=parseInt(u.dataset.xp),l=(a("points")||0)+o;n("points",l),m(o);const c=(a("tasksCompleted")||0)+1;n("tasksCompleted",c),i==="meditation"&&n("meditations",(a("meditations")||0)+1),i==="breathing"&&n("breathingPractices",(a("breathingPractices")||0)+1),u.textContent="✅ Выполнено!",u.disabled=!0,u.style.opacity="0.5",setTimeout(()=>x(e),1e3)})})}export{x as render};
