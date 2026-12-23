const PREFIX = 're_';

const KEYS = {
  diary:        PREFIX + 'diary',
  plans:        PREFIX + 'plans',
  achievements: PREFIX + 'achievements',
  habits:       PREFIX + 'habits',
  moods:        PREFIX + 'moods',
  health:       PREFIX + 'health',
  kids:         PREFIX + 'kids',
  shop:         PREFIX + 'shop_inventory',
  community:    PREFIX + 'community',
  settings:     PREFIX + 'settings',
};

const defaults = {
  diary: [],
  plans: [],
  achievements: [],
  habits: [
    { id: 'h1', name: 'Медитация', icon: 'meditation', frequency: 'daily', streak: 0, completedDates: [] },
    { id: 'h2', name: 'Зарядка', icon: 'exercise', frequency: 'daily', streak: 0, completedDates: [] },
    { id: 'h3', name: 'Дыхательная практика', icon: 'breathing', frequency: 'daily', streak: 0, completedDates: [] },
    { id: 'h4', name: 'Благодарность', icon: 'gratitude', frequency: 'daily', streak: 0, completedDates: [] },
  ],
  moods: [],
  health: {
    sleep: [],
    water: [],
    symptoms: [],
    measurements: []
  },
  kids: {
    tasks: [],
    rewards: [],
    characters: []
  },
  shop_inventory: {
    coins: 0,
    purchased: [],
    available: [
      { id: 's1', name: 'Тема "Лес"', price: 50, type: 'theme', icon: 'forest' },
      { id: 's2', name: 'Аватар "Мудрец"', price: 30, type: 'avatar', icon: 'sage' },
      { id: 's3', name: 'Бонус энергии +20', price: 20, type: 'boost', icon: 'energy' },
    ]
  },
  community: {
    posts: [],
    groups: []
  },
  settings: {
    theme: 'light',
    notifications: true,
    language: 'ru',
    sidebarCollapsed: false
  }
};

export function get(key) {
  const storageKey = KEYS[key] || PREFIX + key;
  const raw = localStorage.getItem(storageKey);
  if (raw === null) {
    return defaults[key] !== undefined ? structuredClone(defaults[key]) : null;
  }
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

export function set(key, value) {
  const storageKey = KEYS[key] || PREFIX + key;
  localStorage.setItem(storageKey, JSON.stringify(value));
}

export function update(key, updater) {
  const current = get(key);
  const updated = updater(current);
  set(key, updated);
  return updated;
}

export function remove(key) {
  const storageKey = KEYS[key] || PREFIX + key;
  localStorage.removeItem(storageKey);
}

export function initDefaults() {
  Object.keys(defaults).forEach(key => {
    const storageKey = KEYS[key] || PREFIX + key;
    if (localStorage.getItem(storageKey) === null) {
      set(key, defaults[key]);
    }
  });
}

// Progress tracking
export function getProgress() {
  return {
    diary: get('diary').length,
    habits: get('habits').filter(h => h.streak > 0).length,
    achievements: get('achievements').length,
    plans: get('plans').filter(p => p.completed).length,
    totalPlans: get('plans').length,
    moods: get('moods').length,
  };
}

// Add entry helpers
export function addDiaryEntry(entry) {
  return update('diary', diary => {
    diary.unshift({
      id: 'd_' + Date.now(),
      date: new Date().toISOString(),
      ...entry
    });
    return diary;
  });
}

export function addMoodEntry(mood, note = '') {
  return update('moods', moods => {
    moods.unshift({
      id: 'm_' + Date.now(),
      date: new Date().toISOString(),
      mood,
      note
    });
    return moods;
  });
}

export function addPlan(plan) {
  return update('plans', plans => {
    plans.push({
      id: 'p_' + Date.now(),
      createdAt: new Date().toISOString(),
      completed: false,
      ...plan
    });
    return plans;
  });
}

export function toggleHabit(habitId) {
  const today = new Date().toISOString().slice(0, 10);
  return update('habits', habits => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return habits;

    const idx = habit.completedDates.indexOf(today);
    if (idx >= 0) {
      habit.completedDates.splice(idx, 1);
      habit.streak = Math.max(0, habit.streak - 1);
    } else {
      habit.completedDates.push(today);
      habit.streak += 1;
    }
    return habits;
  });
}

export function addAchievement(achievement) {
  return update('achievements', list => {
    list.push({
      id: 'a_' + Date.now(),
      unlockedAt: new Date().toISOString(),
      ...achievement
    });
    return list;
  });
}

export { KEYS, defaults };
