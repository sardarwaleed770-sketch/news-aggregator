import { APPROVED_HOSTS, INITIAL_ARTICLES, INITIAL_SOURCES, INITIAL_TAGS } from '../data/seedData';

const KEYS = {
  USERS: 'pf_users_v1',
  SESSION: 'pf_session_v1',
  SOURCES: 'pf_sources_v1',
  ARTICLES: 'pf_articles_v1',
  TAGS: 'pf_tags_v1',
  HOSTS: 'pf_hosts_v1',
  PREFS: 'pf_prefs_v1',
  PRIVACY: 'pf_privacy_v1',
  EVENTS: 'pf_events_v1'
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function initializeStore() {
  const defaultUsers = [
    {
      id: 'usr-admin-01',
      fullName: 'Waleed Ishaq',
      email: 'sardarwaleed770@gmail.com',
      password: 'admin1234',
      verified: true,
      onboardingComplete: true,
      role: 'Admin'
    },
    {
      id: 'usr-reader-01',
      fullName: 'Reader Account',
      email: 'user@example.com',
      password: 'user1234',
      verified: true,
      onboardingComplete: true,
      role: 'Reader'
    }
  ];

  const users = readJson(KEYS.USERS, null);
  if (!users) {
    writeJson(KEYS.USERS, defaultUsers);
  }

  if (!readJson(KEYS.SOURCES, null)) {
    writeJson(KEYS.SOURCES, INITIAL_SOURCES);
  }
  if (!readJson(KEYS.ARTICLES, null)) {
    writeJson(KEYS.ARTICLES, INITIAL_ARTICLES);
  }
  if (!readJson(KEYS.TAGS, null)) {
    writeJson(KEYS.TAGS, INITIAL_TAGS);
  }
  if (!readJson(KEYS.HOSTS, null)) {
    writeJson(KEYS.HOSTS, APPROVED_HOSTS);
  }
  if (!readJson(KEYS.PREFS, null)) {
    writeJson(KEYS.PREFS, {
      fontSize: 'medium',
      defaultFilter: 'all',
      density: 'comfortable',
      language: 'English'
    });
  }
  if (!readJson(KEYS.PRIVACY, null)) {
    writeJson(KEYS.PRIVACY, {
      privateCollections: true,
      sessionTimeout: true,
      safeXmlParsing: true,
      minimalTelemetry: true
    });
  }
  if (!readJson(KEYS.EVENTS, null)) {
    writeJson(KEYS.EVENTS, [
      { id: 'ev-1', time: 'Just now', message: 'Live feed sync initialized for 4 active sources' },
      { id: 'ev-2', time: 'Today', message: 'HTTPS host allowlist verified' }
    ]);
  }
}

export const DataStore = {
  getUsers: () => readJson(KEYS.USERS, []),
  saveUsers: (users) => writeJson(KEYS.USERS, users),

  getSession: () => readJson(KEYS.SESSION, null),
  saveSession: (user) => writeJson(KEYS.SESSION, user),
  clearSession: () => localStorage.removeItem(KEYS.SESSION),

  getSources: () => readJson(KEYS.SOURCES, []),
  saveSources: (sources) => writeJson(KEYS.SOURCES, sources),

  getArticles: () => readJson(KEYS.ARTICLES, []),
  saveArticles: (articles) => writeJson(KEYS.ARTICLES, articles),

  getTags: () => readJson(KEYS.TAGS, []),
  saveTags: (tags) => writeJson(KEYS.TAGS, tags),

  getHosts: () => readJson(KEYS.HOSTS, []),
  saveHosts: (hosts) => writeJson(KEYS.HOSTS, hosts),

  getPrefs: () => readJson(KEYS.PREFS, {}),
  savePrefs: (prefs) => writeJson(KEYS.PREFS, prefs),

  getPrivacy: () => readJson(KEYS.PRIVACY, {}),
  savePrivacy: (privacy) => writeJson(KEYS.PRIVACY, privacy),

  getEvents: () => readJson(KEYS.EVENTS, []),
  addEvent: (message) => {
    const events = readJson(KEYS.EVENTS, []);
    const next = [
      { id: `ev-${Date.now()}`, time: 'Just now', message },
      ...events.slice(0, 19)
    ];
    writeJson(KEYS.EVENTS, next);
    return next;
  }
};
