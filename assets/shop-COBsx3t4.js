import{g as x,s as h}from"./store--ZapXBVv.js";import{i as k}from"./index-7-FAF4VG.js";const $=["Все","Коробки","Масла","Чаи","Подписки"],l=[{id:"p1",name:"Коробка восстановления",desc:"Набор для полного восстановления: масла, чай, гайд, дневник",price:4900,category:"Коробки",gradient:"linear-gradient(135deg, #7c3aed, #ec4899)"},{id:"p2",name:"Набор эфирных масел",desc:"5 эфирных масел для медитации и релаксации",price:2400,category:"Масла",gradient:"linear-gradient(135deg, #10b981, #06b6d4)"},{id:"p3",name:"Травяной чай «Баланс»",desc:"Сбор трав для гармонии и спокойствия, 100г",price:890,category:"Чаи",gradient:"linear-gradient(135deg, #f59e0b, #ea580c)"},{id:"p4",name:"Травяной чай «Энергия»",desc:"Тонизирующий сбор для бодрости и энергии, 100г",price:890,category:"Чаи",gradient:"linear-gradient(135deg, #ef4444, #f59e0b)"},{id:"p5",name:"Масло для медитации",desc:"Смесь лаванды, ладана и сандала, 30мл",price:1200,category:"Масла",gradient:"linear-gradient(135deg, #8b5cf6, #3b82f6)"},{id:"p6",name:"Подписка Базовая",desc:"Доступ к медитациям и дневнику",price:990,category:"Подписки",gradient:"linear-gradient(135deg, #64748b, #94a3b8)",perMonth:!0},{id:"p7",name:"Подписка Расширенная",desc:"Все практики + разборы + комьюнити",price:2990,category:"Подписки",gradient:"linear-gradient(135deg, #7c3aed, #a78bfa)",perMonth:!0},{id:"p8",name:"Подписка Премиум",desc:"Всё включено + личный наставник + консьерж",price:5990,category:"Подписки",gradient:"linear-gradient(135deg, #f59e0b, #ec4899)",perMonth:!0}],w=[{name:"Базовый",price:"990",color:"#94a3b8",features:["Медитации и практики","Дневник состояния","Планировщик задач","Базовая геймификация"]},{name:"Расширенный",price:"2 990",color:"#7c3aed",popular:!0,features:["Всё из Базового","Лекции и курсы","Групповые разборы","Комьюнити","Детская зона","Расширенная геймификация"]},{name:"Премиум",price:"5 990",color:"#f59e0b",features:["Всё из Расширенного","Личный наставник","Консьерж-служба","Индивидуальные разборы","Приоритетная поддержка","Ретриты со скидкой"]}];function p(){return x("shopCart")||[]}function f(t){h("shopCart",t)}function n(t){var g,m;if(!k()){window.location.hash="#/auth";return}const s=x("shopCategory")||"Все",o=p(),y=o.reduce((u,e)=>u+e.price*e.qty,0),b=o.reduce((u,e)=>u+e.qty,0),v=s==="Все"?l:l.filter(u=>u.category===s);t.innerHTML=`
    <div class="shop-page">
      <header class="shop-header">
        <h2>Магазин</h2>
        <button class="cart-toggle" id="cartToggle">
          🛒 Корзина ${b>0?'<span class="cart-badge">'+b+"</span>":""}
        </button>
      </header>

      <!-- Cart Sidebar -->
      <div class="cart-overlay" id="cartOverlay" style="display:none">
        <div class="cart-sidebar" id="cartSidebar">
          <div class="cart-header">
            <h3>Корзина</h3>
            <button class="cart-close" id="cartClose">✖</button>
          </div>
          <div class="cart-items">
            ${o.length===0?'<p class="cart-empty">Корзина пуста</p>':o.map(u=>`
              <div class="cart-item">
                <div class="cart-item-info">
                  <strong>${u.name}</strong>
                  <span>${u.price}₸${u.perMonth?"/мес":""}</span>
                </div>
                <div class="cart-item-controls">
                  <button class="qty-btn" data-id="${u.id}" data-action="minus">-</button>
                  <span>${u.qty}</span>
                  <button class="qty-btn" data-id="${u.id}" data-action="plus">+</button>
                  <button class="qty-btn remove" data-id="${u.id}" data-action="remove">✖</button>
                </div>
              </div>
            `).join("")}
          </div>
          ${o.length>0?`
            <div class="cart-footer">
              <div class="cart-total"><strong>Итого:</strong> <span>${y.toLocaleString()}₸</span></div>
              <button class="checkout-btn" id="checkoutBtn">Оформить заказ</button>
            </div>
          `:""}
        </div>
      </div>

      <!-- Categories -->
      <div class="category-tabs">
        ${$.map(u=>`
          <button class="cat-tab ${u===s?"active":""}" data-category="${u}">${u}</button>
        `).join("")}
      </div>

      <!-- Products Grid -->
      <div class="products-grid">
        ${v.map(u=>`
          <div class="product-card">
            <div class="product-image" style="background: ${u.gradient}"></div>
            <div class="product-info">
              <h4>${u.name}</h4>
              <p>${u.desc}</p>
              <div class="product-footer">
                <span class="product-price">${u.price.toLocaleString()}₸${u.perMonth?"/мес":""}</span>
                <button class="add-to-cart" data-id="${u.id}">В корзину</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- Subscription Plans -->
      <section class="subscriptions-section">
        <h3>Тарифные планы</h3>
        <div class="plans-grid">
          ${w.map(u=>`
            <div class="plan-card ${u.popular?"popular":""}" style="--plan-color: ${u.color}">
              ${u.popular?'<div class="popular-badge">Популярный</div>':""}
              <h4>${u.name}</h4>
              <div class="plan-price"><span>${u.price}</span>₸/мес</div>
              <ul class="plan-features">
                ${u.features.map(e=>"<li>✓ "+e+"</li>").join("")}
              </ul>
              <button class="plan-btn" style="background: ${u.color}">Выбрать</button>
            </div>
          `).join("")}
        </div>
      </section>
    </div>

    <style>
      .shop-page { max-width: 900px; margin: 0 auto; padding: 20px; position: relative; }

      .shop-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
      .shop-header h2 { color: #e2e8f0; margin: 0; }
      .cart-toggle {
        padding: 8px 18px; border: 1px solid #475569; background: #1e293b; color: #e2e8f0;
        border-radius: 10px; cursor: pointer; font-size: 0.9rem; position: relative;
      }
      .cart-toggle:hover { border-color: #7c3aed; }
      .cart-badge {
        position: absolute; top: -6px; right: -6px; width: 20px; height: 20px;
        background: #ef4444; color: #fff; border-radius: 50%; font-size: 0.7rem;
        display: flex; align-items: center; justify-content: center;
      }

      .cart-overlay {
        position: fixed; top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(0,0,0,0.5); z-index: 1000;
      }
      .cart-sidebar {
        position: fixed; top: 0; right: 0; bottom: 0; width: 360px;
        background: #0f172a; border-left: 1px solid #334155;
        display: flex; flex-direction: column; z-index: 1001;
        animation: slideIn 0.3s ease;
      }
      @keyframes slideIn { from { transform: translateX(100%); } to { transform: translateX(0); } }
      .cart-header {
        display: flex; justify-content: space-between; align-items: center;
        padding: 20px; border-bottom: 1px solid #334155;
      }
      .cart-header h3 { color: #e2e8f0; margin: 0; }
      .cart-close { background: none; border: none; color: #94a3b8; font-size: 1.2rem; cursor: pointer; }
      .cart-items { flex: 1; overflow-y: auto; padding: 16px; }
      .cart-empty { color: #64748b; text-align: center; padding: 40px 0; }
      .cart-item {
        display: flex; justify-content: space-between; align-items: center;
        padding: 12px; background: #1e293b; border-radius: 10px; margin-bottom: 8px;
      }
      .cart-item-info strong { color: #e2e8f0; display: block; font-size: 0.85rem; }
      .cart-item-info span { color: #94a3b8; font-size: 0.8rem; }
      .cart-item-controls { display: flex; align-items: center; gap: 8px; }
      .cart-item-controls span { color: #e2e8f0; min-width: 20px; text-align: center; }
      .qty-btn {
        width: 28px; height: 28px; border: 1px solid #475569; background: #0f172a;
        color: #e2e8f0; border-radius: 6px; cursor: pointer; font-size: 0.9rem;
        display: flex; align-items: center; justify-content: center;
      }
      .qty-btn:hover { border-color: #7c3aed; }
      .qty-btn.remove { border-color: #ef4444; color: #ef4444; font-size: 0.7rem; }
      .cart-footer { padding: 16px; border-top: 1px solid #334155; }
      .cart-total { display: flex; justify-content: space-between; color: #e2e8f0; margin-bottom: 12px; font-size: 1.1rem; }
      .checkout-btn {
        width: 100%; padding: 14px; border: none; border-radius: 12px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #ec4899); color: #fff;
        font-size: 1rem; font-weight: bold;
      }
      .checkout-btn:hover { opacity: 0.9; }

      .category-tabs { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
      .cat-tab {
        padding: 8px 18px; border: 1px solid #334155; background: #1e293b;
        color: #94a3b8; border-radius: 20px; cursor: pointer; font-size: 0.85rem;
        transition: all 0.2s;
      }
      .cat-tab:hover { border-color: #7c3aed; color: #e2e8f0; }
      .cat-tab.active { background: #7c3aed; border-color: #7c3aed; color: #fff; }

      .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; margin-bottom: 40px; }
      .product-card {
        background: #1e293b; border-radius: 14px; overflow: hidden;
        border: 1px solid #334155; transition: all 0.3s;
      }
      .product-card:hover { transform: translateY(-4px); box-shadow: 0 8px 25px rgba(0,0,0,0.3); }
      .product-image { height: 140px; }
      .product-info { padding: 14px; }
      .product-info h4 { color: #e2e8f0; margin: 0 0 6px; font-size: 0.95rem; }
      .product-info p { color: #94a3b8; font-size: 0.8rem; margin: 0 0 12px; line-height: 1.4; }
      .product-footer { display: flex; justify-content: space-between; align-items: center; }
      .product-price { color: #fbbf24; font-weight: bold; font-size: 1rem; }
      .add-to-cart {
        padding: 6px 14px; border: none; border-radius: 8px; cursor: pointer;
        background: linear-gradient(135deg, #7c3aed, #6d28d9); color: #fff;
        font-size: 0.8rem; transition: transform 0.15s;
      }
      .add-to-cart:hover { transform: scale(1.05); }

      .subscriptions-section { margin-bottom: 28px; }
      .subscriptions-section h3 { color: #e2e8f0; margin-bottom: 16px; }
      .plans-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
      .plan-card {
        background: #1e293b; border-radius: 16px; padding: 24px; text-align: center;
        border: 2px solid #334155; position: relative; transition: all 0.3s;
      }
      .plan-card:hover { border-color: var(--plan-color); }
      .plan-card.popular { border-color: var(--plan-color); box-shadow: 0 0 20px color-mix(in srgb, var(--plan-color) 30%, transparent); }
      .popular-badge {
        position: absolute; top: -12px; left: 50%; transform: translateX(-50%);
        background: var(--plan-color); color: #fff; padding: 4px 16px; border-radius: 12px;
        font-size: 0.75rem; font-weight: bold;
      }
      .plan-card h4 { color: #e2e8f0; margin: 0 0 8px; font-size: 1.2rem; }
      .plan-price { margin-bottom: 16px; color: #94a3b8; }
      .plan-price span { font-size: 2rem; font-weight: bold; color: var(--plan-color); }
      .plan-features { list-style: none; padding: 0; text-align: left; margin-bottom: 20px; }
      .plan-features li { padding: 6px 0; color: #cbd5e1; font-size: 0.85rem; border-bottom: 1px solid #334155; }
      .plan-btn {
        width: 100%; padding: 12px; border: none; border-radius: 10px; cursor: pointer;
        color: #fff; font-size: 0.95rem; font-weight: bold; transition: opacity 0.2s;
      }
      .plan-btn:hover { opacity: 0.85; }

      @media (max-width: 700px) {
        .plans-grid { grid-template-columns: 1fr; }
        .products-grid { grid-template-columns: 1fr 1fr; }
        .cart-sidebar { width: 100%; }
      }
      @media (max-width: 480px) {
        .products-grid { grid-template-columns: 1fr; }
      }
    </style>
  `,t.querySelectorAll(".cat-tab").forEach(u=>{u.addEventListener("click",()=>{h("shopCategory",u.dataset.category),n(t)})}),t.querySelectorAll(".add-to-cart").forEach(u=>{u.addEventListener("click",()=>{const e=l.find(a=>a.id===u.dataset.id);if(!e)return;const i=p(),r=i.find(a=>a.id===e.id);r?r.qty+=1:i.push({id:e.id,name:e.name,price:e.price,qty:1,perMonth:e.perMonth||!1}),f(i),u.textContent="✅ Добавлено",setTimeout(()=>n(t),600)})});const d=t.querySelector("#cartOverlay");t.querySelector("#cartToggle").addEventListener("click",()=>{d.style.display="block"}),(g=t.querySelector("#cartClose"))==null||g.addEventListener("click",()=>{d.style.display="none"}),d.addEventListener("click",u=>{u.target===d&&(d.style.display="none")}),t.querySelectorAll(".qty-btn").forEach(u=>{u.addEventListener("click",()=>{const e=p(),i=u.dataset.id,r=u.dataset.action,a=e.findIndex(c=>c.id===i);a!==-1&&(r==="plus"&&(e[a].qty+=1),r==="minus"&&(e[a].qty-=1,e[a].qty<=0&&e.splice(a,1)),r==="remove"&&e.splice(a,1),f(e),n(t),setTimeout(()=>{const c=t.querySelector("#cartOverlay");c&&(c.style.display="block")},50))})}),(m=t.querySelector("#checkoutBtn"))==null||m.addEventListener("click",()=>{alert("Заказ оформлен! Спасибо за покупку."),f([]),n(t)}),t.querySelectorAll(".plan-btn").forEach(u=>{u.addEventListener("click",()=>{alert("Подписка активирована! (демо)")})})}export{n as render};
