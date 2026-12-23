import { get, set } from '../data/store.js';
import { getUser, isAuthenticated } from '../data/auth.js';

const CATEGORIES = ['\u0412\u0441\u0435', '\u041a\u043e\u0440\u043e\u0431\u043a\u0438', '\u041c\u0430\u0441\u043b\u0430', '\u0427\u0430\u0438', '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0438'];

const PRODUCTS = [
  { id: 'p1', name: '\u041a\u043e\u0440\u043e\u0431\u043a\u0430 \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f', desc: '\u041d\u0430\u0431\u043e\u0440 \u0434\u043b\u044f \u043f\u043e\u043b\u043d\u043e\u0433\u043e \u0432\u043e\u0441\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u044f: \u043c\u0430\u0441\u043b\u0430, \u0447\u0430\u0439, \u0433\u0430\u0439\u0434, \u0434\u043d\u0435\u0432\u043d\u0438\u043a', price: 4900, category: '\u041a\u043e\u0440\u043e\u0431\u043a\u0438', gradient: 'linear-gradient(135deg, #7c3aed, #ec4899)' },
  { id: 'p2', name: '\u041d\u0430\u0431\u043e\u0440 \u044d\u0444\u0438\u0440\u043d\u044b\u0445 \u043c\u0430\u0441\u0435\u043b', desc: '5 \u044d\u0444\u0438\u0440\u043d\u044b\u0445 \u043c\u0430\u0441\u0435\u043b \u0434\u043b\u044f \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438 \u0438 \u0440\u0435\u043b\u0430\u043a\u0441\u0430\u0446\u0438\u0438', price: 2400, category: '\u041c\u0430\u0441\u043b\u0430', gradient: 'linear-gradient(135deg, #10b981, #06b6d4)' },
  { id: 'p3', name: '\u0422\u0440\u0430\u0432\u044f\u043d\u043e\u0439 \u0447\u0430\u0439 \u00ab\u0411\u0430\u043b\u0430\u043d\u0441\u00bb', desc: '\u0421\u0431\u043e\u0440 \u0442\u0440\u0430\u0432 \u0434\u043b\u044f \u0433\u0430\u0440\u043c\u043e\u043d\u0438\u0438 \u0438 \u0441\u043f\u043e\u043a\u043e\u0439\u0441\u0442\u0432\u0438\u044f, 100\u0433', price: 890, category: '\u0427\u0430\u0438', gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)' },
  { id: 'p4', name: '\u0422\u0440\u0430\u0432\u044f\u043d\u043e\u0439 \u0447\u0430\u0439 \u00ab\u042d\u043d\u0435\u0440\u0433\u0438\u044f\u00bb', desc: '\u0422\u043e\u043d\u0438\u0437\u0438\u0440\u0443\u044e\u0449\u0438\u0439 \u0441\u0431\u043e\u0440 \u0434\u043b\u044f \u0431\u043e\u0434\u0440\u043e\u0441\u0442\u0438 \u0438 \u044d\u043d\u0435\u0440\u0433\u0438\u0438, 100\u0433', price: 890, category: '\u0427\u0430\u0438', gradient: 'linear-gradient(135deg, #ef4444, #f59e0b)' },
  { id: 'p5', name: '\u041c\u0430\u0441\u043b\u043e \u0434\u043b\u044f \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438', desc: '\u0421\u043c\u0435\u0441\u044c \u043b\u0430\u0432\u0430\u043d\u0434\u044b, \u043b\u0430\u0434\u0430\u043d\u0430 \u0438 \u0441\u0430\u043d\u0434\u0430\u043b\u0430, 30\u043c\u043b', price: 1200, category: '\u041c\u0430\u0441\u043b\u0430', gradient: 'linear-gradient(135deg, #8b5cf6, #3b82f6)' },
  { id: 'p6', name: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 \u0411\u0430\u0437\u043e\u0432\u0430\u044f', desc: '\u0414\u043e\u0441\u0442\u0443\u043f \u043a \u043c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u044f\u043c \u0438 \u0434\u043d\u0435\u0432\u043d\u0438\u043a\u0443', price: 990, category: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0438', gradient: 'linear-gradient(135deg, #64748b, #94a3b8)', perMonth: true },
  { id: 'p7', name: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 \u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u0430\u044f', desc: '\u0412\u0441\u0435 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0438 + \u0440\u0430\u0437\u0431\u043e\u0440\u044b + \u043a\u043e\u043c\u044c\u044e\u043d\u0438\u0442\u0438', price: 2990, category: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0438', gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)', perMonth: true },
  { id: 'p8', name: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 \u041f\u0440\u0435\u043c\u0438\u0443\u043c', desc: '\u0412\u0441\u0451 \u0432\u043a\u043b\u044e\u0447\u0435\u043d\u043e + \u043b\u0438\u0447\u043d\u044b\u0439 \u043d\u0430\u0441\u0442\u0430\u0432\u043d\u0438\u043a + \u043a\u043e\u043d\u0441\u044c\u0435\u0440\u0436', price: 5990, category: '\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0438', gradient: 'linear-gradient(135deg, #f59e0b, #ec4899)', perMonth: true }
];

const SUBSCRIPTION_PLANS = [
  {
    name: '\u0411\u0430\u0437\u043e\u0432\u044b\u0439', price: '990', color: '#94a3b8',
    features: ['\u041c\u0435\u0434\u0438\u0442\u0430\u0446\u0438\u0438 \u0438 \u043f\u0440\u0430\u043a\u0442\u0438\u043a\u0438', '\u0414\u043d\u0435\u0432\u043d\u0438\u043a \u0441\u043e\u0441\u0442\u043e\u044f\u043d\u0438\u044f', '\u041f\u043b\u0430\u043d\u0438\u0440\u043e\u0432\u0449\u0438\u043a \u0437\u0430\u0434\u0430\u0447', '\u0411\u0430\u0437\u043e\u0432\u0430\u044f \u0433\u0435\u0439\u043c\u0438\u0444\u0438\u043a\u0430\u0446\u0438\u044f']
  },
  {
    name: '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u044b\u0439', price: '2 990', color: '#7c3aed', popular: true,
    features: ['\u0412\u0441\u0451 \u0438\u0437 \u0411\u0430\u0437\u043e\u0432\u043e\u0433\u043e', '\u041b\u0435\u043a\u0446\u0438\u0438 \u0438 \u043a\u0443\u0440\u0441\u044b', '\u0413\u0440\u0443\u043f\u043f\u043e\u0432\u044b\u0435 \u0440\u0430\u0437\u0431\u043e\u0440\u044b', '\u041a\u043e\u043c\u044c\u044e\u043d\u0438\u0442\u0438', '\u0414\u0435\u0442\u0441\u043a\u0430\u044f \u0437\u043e\u043d\u0430', '\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u0430\u044f \u0433\u0435\u0439\u043c\u0438\u0444\u0438\u043a\u0430\u0446\u0438\u044f']
  },
  {
    name: '\u041f\u0440\u0435\u043c\u0438\u0443\u043c', price: '5 990', color: '#f59e0b',
    features: ['\u0412\u0441\u0451 \u0438\u0437 \u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043d\u043d\u043e\u0433\u043e', '\u041b\u0438\u0447\u043d\u044b\u0439 \u043d\u0430\u0441\u0442\u0430\u0432\u043d\u0438\u043a', '\u041a\u043e\u043d\u0441\u044c\u0435\u0440\u0436-\u0441\u043b\u0443\u0436\u0431\u0430', '\u0418\u043d\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043b\u044c\u043d\u044b\u0435 \u0440\u0430\u0437\u0431\u043e\u0440\u044b', '\u041f\u0440\u0438\u043e\u0440\u0438\u0442\u0435\u0442\u043d\u0430\u044f \u043f\u043e\u0434\u0434\u0435\u0440\u0436\u043a\u0430', '\u0420\u0435\u0442\u0440\u0438\u0442\u044b \u0441\u043e \u0441\u043a\u0438\u0434\u043a\u043e\u0439']
  }
];

function getCart() { return get('shopCart') || []; }
function setCart(cart) { set('shopCart', cart); }

export function render(container) {
  if (!isAuthenticated()) { window.location.hash = '#/auth'; return; }

  const activeCategory = get('shopCategory') || '\u0412\u0441\u0435';
  const cart = getCart();
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const filtered = activeCategory === '\u0412\u0441\u0435' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);

  container.innerHTML = `
    <div class="shop-page">
      <header class="shop-header">
        <h2>\u041c\u0430\u0433\u0430\u0437\u0438\u043d</h2>
        <button class="cart-toggle" id="cartToggle">
          \uD83D\uDED2 \u041a\u043e\u0440\u0437\u0438\u043d\u0430 ${cartCount > 0 ? '<span class="cart-badge">' + cartCount + '</span>' : ''}
        </button>
      </header>

      <!-- Cart Sidebar -->
      <div class="cart-overlay" id="cartOverlay" style="display:none">
        <div class="cart-sidebar" id="cartSidebar">
          <div class="cart-header">
            <h3>\u041a\u043e\u0440\u0437\u0438\u043d\u0430</h3>
            <button class="cart-close" id="cartClose">\u2716</button>
          </div>
          <div class="cart-items">
            ${cart.length === 0 ? '<p class="cart-empty">\u041a\u043e\u0440\u0437\u0438\u043d\u0430 \u043f\u0443\u0441\u0442\u0430</p>' : cart.map(item => `
              <div class="cart-item">
                <div class="cart-item-info">
                  <strong>${item.name}</strong>
                  <span>${item.price}\u20B8${item.perMonth ? '/\u043c\u0435\u0441' : ''}</span>
                </div>
                <div class="cart-item-controls">
                  <button class="qty-btn" data-id="${item.id}" data-action="minus">-</button>
                  <span>${item.qty}</span>
                  <button class="qty-btn" data-id="${item.id}" data-action="plus">+</button>
                  <button class="qty-btn remove" data-id="${item.id}" data-action="remove">\u2716</button>
                </div>
              </div>
            `).join('')}
          </div>
          ${cart.length > 0 ? `
            <div class="cart-footer">
              <div class="cart-total"><strong>\u0418\u0442\u043e\u0433\u043e:</strong> <span>${cartTotal.toLocaleString()}\u20B8</span></div>
              <button class="checkout-btn" id="checkoutBtn">\u041e\u0444\u043e\u0440\u043c\u0438\u0442\u044c \u0437\u0430\u043a\u0430\u0437</button>
            </div>
          ` : ''}
        </div>
      </div>

      <!-- Categories -->
      <div class="category-tabs">
        ${CATEGORIES.map(cat => `
          <button class="cat-tab ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>
        `).join('')}
      </div>

      <!-- Products Grid -->
      <div class="products-grid">
        ${filtered.map(p => `
          <div class="product-card">
            <div class="product-image" style="background: ${p.gradient}"></div>
            <div class="product-info">
              <h4>${p.name}</h4>
              <p>${p.desc}</p>
              <div class="product-footer">
                <span class="product-price">${p.price.toLocaleString()}\u20B8${p.perMonth ? '/\u043c\u0435\u0441' : ''}</span>
                <button class="add-to-cart" data-id="${p.id}">\u0412 \u043a\u043e\u0440\u0437\u0438\u043d\u0443</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Subscription Plans -->
      <section class="subscriptions-section">
        <h3>\u0422\u0430\u0440\u0438\u0444\u043d\u044b\u0435 \u043f\u043b\u0430\u043d\u044b</h3>
        <div class="plans-grid">
          ${SUBSCRIPTION_PLANS.map(plan => `
            <div class="plan-card ${plan.popular ? 'popular' : ''}" style="--plan-color: ${plan.color}">
              ${plan.popular ? '<div class="popular-badge">\u041f\u043e\u043f\u0443\u043b\u044f\u0440\u043d\u044b\u0439</div>' : ''}
              <h4>${plan.name}</h4>
              <div class="plan-price"><span>${plan.price}</span>\u20B8/\u043c\u0435\u0441</div>
              <ul class="plan-features">
                ${plan.features.map(f => '<li>\u2713 ' + f + '</li>').join('')}
              </ul>
              <button class="plan-btn" style="background: ${plan.color}">\u0412\u044b\u0431\u0440\u0430\u0442\u044c</button>
            </div>
          `).join('')}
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
  `;

  // Category tabs
  container.querySelectorAll('.cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      set('shopCategory', tab.dataset.category);
      render(container);
    });
  });

  // Add to cart
  container.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const product = PRODUCTS.find(p => p.id === btn.dataset.id);
      if (!product) return;
      const cart = getCart();
      const existing = cart.find(i => i.id === product.id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: 1, perMonth: product.perMonth || false });
      }
      setCart(cart);
      btn.textContent = '\u2705 \u0414\u043e\u0431\u0430\u0432\u043b\u0435\u043d\u043e';
      setTimeout(() => render(container), 600);
    });
  });

  // Cart toggle
  const overlay = container.querySelector('#cartOverlay');
  container.querySelector('#cartToggle').addEventListener('click', () => {
    overlay.style.display = 'block';
  });
  container.querySelector('#cartClose')?.addEventListener('click', () => {
    overlay.style.display = 'none';
  });
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.style.display = 'none';
  });

  // Cart quantity controls
  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cart = getCart();
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const idx = cart.findIndex(i => i.id === id);
      if (idx === -1) return;
      if (action === 'plus') cart[idx].qty += 1;
      if (action === 'minus') { cart[idx].qty -= 1; if (cart[idx].qty <= 0) cart.splice(idx, 1); }
      if (action === 'remove') cart.splice(idx, 1);
      setCart(cart);
      render(container);
      setTimeout(() => {
        const ov = container.querySelector('#cartOverlay');
        if (ov) ov.style.display = 'block';
      }, 50);
    });
  });

  // Checkout
  container.querySelector('#checkoutBtn')?.addEventListener('click', () => {
    alert('\u0417\u0430\u043a\u0430\u0437 \u043e\u0444\u043e\u0440\u043c\u043b\u0435\u043d! \u0421\u043f\u0430\u0441\u0438\u0431\u043e \u0437\u0430 \u043f\u043e\u043a\u0443\u043f\u043a\u0443.');
    setCart([]);
    render(container);
  });

  // Plan buttons
  container.querySelectorAll('.plan-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      alert('\u041f\u043e\u0434\u043f\u0438\u0441\u043a\u0430 \u0430\u043a\u0442\u0438\u0432\u0438\u0440\u043e\u0432\u0430\u043d\u0430! (\u0434\u0435\u043c\u043e)');
    });
  });
}
