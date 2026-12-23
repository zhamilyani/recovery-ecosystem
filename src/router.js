const routes = {
  '/':          () => import('./pages/home.js'),
  '/cabinet':   () => import('./pages/cabinet.js'),
  '/planner':   () => import('./pages/planner.js'),
  '/progress':  () => import('./pages/progress.js'),
  '/kids':      () => import('./pages/kids.js'),
  '/shop':      () => import('./pages/shop.js'),
  '/community': () => import('./pages/community.js'),
  '/crm':       () => import('./pages/crm.js'),
  '/profile':   () => import('./pages/profile.js'),
  '/auth':      () => import('./pages/auth.js'),
};

function getRoute() {
  const hash = window.location.hash.slice(1) || '/';
  return hash;
}

function highlightNav(route) {
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkRoute = link.dataset.route;
    if (linkRoute === route) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function initSidebar() {
  const toggle = document.getElementById('sidebar-toggle');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('sidebar');

  function toggleMobile() {
    sidebar.classList.toggle('open');
  }

  toggle.addEventListener('click', () => {
    if (window.innerWidth < 768) {
      toggleMobile();
    } else {
      sidebar.classList.toggle('collapsed');
      document.body.classList.toggle('sidebar-collapsed');
    }
  });

  if (mobileBtn) {
    mobileBtn.addEventListener('click', toggleMobile);
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 768) {
        sidebar.classList.remove('open');
      }
    });
  });
}

async function navigate() {
  const route = getRoute();
  const app = document.getElementById('app');
  const loader = routes[route];

  if (!loader) {
    app.innerHTML = `<div class="page-container"><h1>404</h1><p>Страница не найдена</p><a href="#/">На главную</a></div>`;
    return;
  }

  try {
    app.innerHTML = '<div class="page-loading"><div class="spinner"></div></div>';
    const page = await loader();
    app.innerHTML = '';
    page.render(app);
    highlightNav(route);
  } catch (err) {
    console.error('Route error:', err);
    app.innerHTML = `<div class="page-container"><h1>Ошибка</h1><p>${err.message}</p></div>`;
  }
}

export const router = {
  init() {
    initSidebar();
    window.addEventListener('hashchange', navigate);
    navigate();
  },
  go(route) {
    window.location.hash = route;
  }
};
