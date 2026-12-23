const STORAGE_KEY = 're_current_user';

const defaultUser = {
  id: 'demo_001',
  name: 'Демо пользователь',
  email: 'demo@recovery.app',
  avatar: null,
  level: 1,
  points: 0,
  energy: 100,
  aura: 'neutral',
  createdAt: new Date().toISOString()
};

let currentUser = null;

export function initAuth() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      currentUser = JSON.parse(saved);
    } catch {
      currentUser = null;
    }
  }
  // Auto-login demo user for testing
  if (!currentUser) {
    currentUser = { ...defaultUser };
    saveUser();
  }
}

function saveUser() {
  if (currentUser) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function getUser() {
  return currentUser;
}

export function isAuthenticated() {
  return currentUser !== null;
}

export function login(email, password) {
  // Simple demo auth - in production would call API
  const users = JSON.parse(localStorage.getItem('re_users') || '[]');
  const found = users.find(u => u.email === email);

  if (found) {
    currentUser = found;
    saveUser();
    return { success: true, user: currentUser };
  }

  // Auto-create demo user
  if (email === 'demo@recovery.app') {
    currentUser = { ...defaultUser };
    saveUser();
    return { success: true, user: currentUser };
  }

  return { success: false, error: 'Пользователь не найден' };
}

export function register(name, email, password) {
  const users = JSON.parse(localStorage.getItem('re_users') || '[]');

  if (users.find(u => u.email === email)) {
    return { success: false, error: 'Email уже зарегистрирован' };
  }

  const newUser = {
    id: 'user_' + Date.now(),
    name,
    email,
    avatar: null,
    level: 1,
    points: 0,
    energy: 100,
    aura: 'neutral',
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('re_users', JSON.stringify(users));

  currentUser = newUser;
  saveUser();
  return { success: true, user: currentUser };
}

export function logout() {
  currentUser = null;
  saveUser();
  window.location.hash = '#/auth';
}

export function updateUser(updates) {
  if (!currentUser) return null;
  Object.assign(currentUser, updates);
  saveUser();
  return currentUser;
}

export function addPoints(amount) {
  if (!currentUser) return;
  currentUser.points += amount;
  // Level up every 100 points
  const newLevel = Math.floor(currentUser.points / 100) + 1;
  if (newLevel > currentUser.level) {
    currentUser.level = newLevel;
  }
  saveUser();
  return currentUser;
}
