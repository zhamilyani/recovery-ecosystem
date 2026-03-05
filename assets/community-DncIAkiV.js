import{g as r,s as c}from"./store--ZapXBVv.js";import{i as l,g as p}from"./index-7-FAF4VG.js";const d=[{id:"fp1",author:"Анна К.",avatar:"🧘‍♀️",level:3,levelName:"Наполнение",text:"Сегодня первый раз смогла медитировать 30 минут без отвлечений. Чувствую невероятное спокойствие!",likes:24,comments:8,date:"2 часа назад"},{id:"fp2",author:"Дмитрий М.",avatar:"🧔",level:4,levelName:"Сила",text:"Делюсь опытом: дыхательная практика 4-7-8 помогла мне справиться с бессонницей. Рекомендую всем!",likes:31,comments:12,date:"5 часов назад"},{id:"fp3",author:"Елена С.",avatar:"👩‍🌾",level:2,levelName:"Очищение",text:"Начала практику благодарности. Каждое утро записываю 3 вещи, за которые благодарна. Это меняет всё!",likes:18,comments:5,date:"вчера"},{id:"fp4",author:"Алексей В.",avatar:"🧑‍🚀",level:5,levelName:"Проводник",text:"Прошёл ретрит на Бали. Это был переворот в моём понимании себя. Готов делиться опытом.",likes:45,comments:20,date:"2 дня назад"}],b=[{name:"Алексей В.",points:1250,level:5},{name:"Мария П.",points:980,level:4},{name:"Дмитрий М.",points:870,level:4},{name:"Ольга Н.",points:720,level:3},{name:"Анна К.",points:650,level:3},{name:"Сергей Б.",points:540,level:3},{name:"Ирина Г.",points:430,level:2},{name:"Павел Р.",points:320,level:2},{name:"Наталья Ф.",points:210,level:2},{name:"Виктор Л.",points:150,level:1}],m=[{id:"e1",title:"Ретрит «Перезагрузка»",date:"15-22 апреля",desc:"7 дней полного погружения в практики, Бали",type:"retreat"},{id:"e2",title:"Вебинар: Осознанное дыхание",date:"10 марта, 19:00",desc:"Онлайн-практикум с мастером дыхательных техник",type:"webinar"},{id:"e3",title:"Групповой разбор: Работа с тенью",date:"12 марта, 20:00",desc:"Глубинная работа с подсознанием в группе",type:"webinar"},{id:"e4",title:"Ретрит «Пробуждение»",date:"1-5 мая",desc:"Интенсив в горах Кавказа, медитации и йога",type:"retreat"}],s=[{id:"m1",name:"Евгений Костин",avatar:"🧑‍🎓",spec:"Медитация, осознанность",rating:4.9},{id:"m2",name:"Марина Светова",avatar:"🧑‍🎓",spec:"Телесные практики, йога",rating:4.8},{id:"m3",name:"Андрей Волков",avatar:"🧑‍🎓",spec:"Энергетика, дыхание",rating:4.7},{id:"m4",name:"Ольга Мирная",avatar:"🧑‍🎓",spec:"Детская психология, семья",rating:4.9}];function f(t){if(!l()){window.location.hash="#/auth";return}const o=p(),i=[...((r("community")||{posts:[]}).posts||[]).map(u=>({...u,author:o.name||"Вы",avatar:"🙂",level:o.level||1,levelName:"Новичок",likes:u.likes||0,comments:u.comments||0,date:"только что"})),...d];t.innerHTML=`
    <div class="community-page">
      <div class="community-layout">
        <div class="community-main">
          <!-- Create Post -->
          <section class="create-post">
            <div class="post-compose">
              <div class="compose-avatar">${(o.name||"U").charAt(0).toUpperCase()}</div>
              <textarea id="postText" placeholder="Поделитесь своим опытом..." rows="3"></textarea>
            </div>
            <button class="post-submit" id="postSubmit">Опубликовать</button>
          </section>

          <!-- Feed -->
          <section class="feed">
            ${i.map(u=>`
              <div class="post-card">
                <div class="post-header">
                  <span class="post-avatar">${u.avatar}</span>
                  <div class="post-author-info">
                    <strong>${u.author}</strong>
                    <span class="post-level-badge">⭐ ${u.levelName||"Ур. "+u.level}</span>
                  </div>
                  <span class="post-date">${u.date}</span>
                </div>
                <div class="post-body">${u.text}</div>
                <div class="post-actions">
                  <button class="post-action like-btn" data-id="${u.id}">❤️ ${u.likes}</button>
                  <button class="post-action comment-btn">💬 ${u.comments}</button>
                </div>
              </div>
            `).join("")}
          </section>

          <!-- Events -->
          <section class="events-section">
            <h3>Мероприятия</h3>
            <div class="events-grid">
              ${m.map(u=>`
                <div class="event-card">
                  <div class="event-type ${u.type}">${u.type==="retreat"?"🏕️ Ретрит":"🌐 Вебинар"}</div>
                  <div class="event-date">${u.date}</div>
                  <h4>${u.title}</h4>
                  <p>${u.desc}</p>
                  <button class="event-btn" data-event="${u.id}">Записаться</button>
                </div>
              `).join("")}
            </div>
          </section>

          <!-- Mentors -->
          <section class="mentors-section">
            <h3>Наставники</h3>
            <div class="mentors-grid">
              ${s.map(u=>`
                <div class="mentor-card">
                  <span class="mentor-avatar">${u.avatar}</span>
                  <div class="mentor-info">
                    <strong>${u.name}</strong>
                    <p>${u.spec}</p>
                    <span class="mentor-rating">⭐ ${u.rating}</span>
                  </div>
                  <button class="mentor-btn" data-mentor="${u.id}">Записаться на разбор</button>
                </div>
              `).join("")}
            </div>
          </section>
        </div>

        <!-- Leaderboard Sidebar -->
        <aside class="leaderboard-sidebar">
          <h3>🏆 Лидеры</h3>
          <div class="leaderboard-list">
            ${b.map((u,e)=>`
              <div class="leader-item ${e<3?"top-three":""}">
                <span class="leader-rank">${e<3?["🥇","🥈","🥉"][e]:e+1}</span>
                <div class="leader-info">
                  <strong>${u.name}</strong>
                  <span>⭐ ${u.points} XP</span>
                </div>
                <span class="leader-level">Ур. ${u.level}</span>
              </div>
            `).join("")}
          </div>
        </aside>
      </div>
    </div>

    <style>
      .community-page { max-width: 1000px; margin: 0 auto; padding: 20px; }
      .community-layout { display: grid; grid-template-columns: 1fr 280px; gap: 24px; }

      .create-post {
        background: #1e293b; border-radius: 12px; padding: 16px; margin-bottom: 20px;
        border: 1px solid #334155;
      }
      .post-compose { display: flex; gap: 12px; margin-bottom: 12px; }
      .compose-avatar {
        width: 40px; height: 40px; border-radius: 50%; flex-shrink: 0;
        background: linear-gradient(135deg, #7c3aed, #ec4899);
        display: flex; align-items: center; justify-content: center;
        color: #fff; font-weight: bold; font-size: 1.1rem;
      }
      #postText {
        flex: 1; background: #0f172a; border: 1px solid #334155; border-radius: 10px;
        color: #e2e8f0; padding: 10px; font-size: 0.9rem; resize: vertical;
        font-family: inherit;
      }
      #postText:focus { outline: none; border-color: #7c3aed; }
      .post-submit {
        float: right; padding: 8px 20px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.85rem; font-weight: 600;
      }
      .post-submit:hover { opacity: 0.9; }

      .feed { margin-bottom: 28px; }
      .post-card {
        background: #1e293b; border-radius: 12px; padding: 16px; margin-bottom: 12px;
        border: 1px solid #334155;
      }
      .post-header { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
      .post-avatar { font-size: 1.6rem; }
      .post-author-info { flex: 1; }
      .post-author-info strong { color: #e2e8f0; display: block; font-size: 0.9rem; }
      .post-level-badge { font-size: 0.7rem; color: #a78bfa; }
      .post-date { font-size: 0.75rem; color: #64748b; }
      .post-body { color: #cbd5e1; font-size: 0.9rem; line-height: 1.5; margin-bottom: 12px; }
      .post-actions { display: flex; gap: 16px; }
      .post-action {
        background: none; border: 1px solid #334155; border-radius: 20px;
        color: #94a3b8; padding: 4px 14px; cursor: pointer; font-size: 0.8rem;
        transition: all 0.2s;
      }
      .post-action:hover { border-color: #7c3aed; color: #e2e8f0; }

      .events-section, .mentors-section { margin-bottom: 28px; }
      .events-section h3, .mentors-section h3 { color: #e2e8f0; margin-bottom: 12px; }
      .events-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .event-card {
        background: #1e293b; border-radius: 12px; padding: 16px;
        border: 1px solid #334155; transition: all 0.2s;
      }
      .event-card:hover { border-color: #7c3aed; }
      .event-type {
        display: inline-block; padding: 2px 10px; border-radius: 12px;
        font-size: 0.7rem; margin-bottom: 8px;
      }
      .event-type.retreat { background: #10b98122; color: #10b981; border: 1px solid #10b98144; }
      .event-type.webinar { background: #3b82f622; color: #3b82f6; border: 1px solid #3b82f644; }
      .event-date { font-size: 0.8rem; color: #fbbf24; font-weight: bold; margin-bottom: 4px; }
      .event-card h4 { color: #e2e8f0; margin: 0 0 4px; font-size: 0.95rem; }
      .event-card p { color: #94a3b8; font-size: 0.8rem; margin: 0 0 10px; }
      .event-btn {
        padding: 6px 16px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #10b981, #059669); color: #fff;
        font-size: 0.8rem; transition: transform 0.15s;
      }
      .event-btn:hover { transform: scale(1.03); }

      .mentors-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .mentor-card {
        background: #1e293b; border-radius: 12px; padding: 16px;
        border: 1px solid #334155; display: flex; flex-direction: column; align-items: center;
        text-align: center; gap: 8px;
      }
      .mentor-avatar { font-size: 2.5rem; }
      .mentor-info strong { color: #e2e8f0; display: block; }
      .mentor-info p { color: #94a3b8; font-size: 0.8rem; margin: 4px 0; }
      .mentor-rating { color: #fbbf24; font-size: 0.85rem; font-weight: bold; }
      .mentor-btn {
        padding: 8px 16px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.8rem; margin-top: 4px; transition: transform 0.15s;
      }
      .mentor-btn:hover { transform: scale(1.03); }

      .leaderboard-sidebar {
        background: #1e293b; border-radius: 12px; padding: 16px;
        border: 1px solid #334155; height: fit-content; position: sticky; top: 20px;
      }
      .leaderboard-sidebar h3 { color: #e2e8f0; margin: 0 0 12px; font-size: 1rem; }
      .leaderboard-list { display: flex; flex-direction: column; gap: 6px; }
      .leader-item {
        display: flex; align-items: center; gap: 8px;
        padding: 8px 10px; background: #0f172a; border-radius: 8px;
      }
      .leader-item.top-three { border: 1px solid #fbbf2433; }
      .leader-rank { font-size: 1rem; min-width: 24px; text-align: center; color: #94a3b8; }
      .leader-info { flex: 1; }
      .leader-info strong { color: #e2e8f0; font-size: 0.8rem; display: block; }
      .leader-info span { font-size: 0.7rem; color: #64748b; }
      .leader-level { font-size: 0.7rem; color: #a78bfa; }

      @media (max-width: 768px) {
        .community-layout { grid-template-columns: 1fr; }
        .events-grid, .mentors-grid { grid-template-columns: 1fr; }
        .leaderboard-sidebar { position: static; }
      }
    </style>
  `,t.querySelector("#postSubmit").addEventListener("click",()=>{const u=t.querySelector("#postText").value.trim();if(!u)return;const e=r("community")||{posts:[],groups:[]};e.posts=e.posts||[],e.posts.unshift({id:"up_"+Date.now(),text:u,likes:0,comments:0,createdAt:new Date().toISOString()}),c("community",e),f(t)}),t.querySelectorAll(".like-btn").forEach(u=>{u.addEventListener("click",()=>{const e=u.dataset.id,a=d.find(n=>n.id===e);a&&(a.likes+=1,u.textContent="❤️ "+a.likes)})}),t.querySelectorAll(".event-btn").forEach(u=>{u.addEventListener("click",()=>{u.textContent="✅ Записаны",u.disabled=!0,u.style.opacity="0.6"})}),t.querySelectorAll(".mentor-btn").forEach(u=>{u.addEventListener("click",()=>{const e=s.find(a=>a.id===u.dataset.mentor);e&&alert("Заявка на разбор с "+e.name+" отправлена!")})})}export{f as render};
