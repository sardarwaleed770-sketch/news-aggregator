export const APPROVED_HOSTS = [
  {
    id: 'host-1',
    domain: 'feeds.bbci.co.uk',
    protocol: 'RSS 2.0',
    status: 'Active',
    addedAt: '2026-11-17'
  },
  {
    id: 'host-2',
    domain: 'techcrunch.com',
    protocol: 'RSS 2.0',
    status: 'Active',
    addedAt: '2026-11-17'
  },
  {
    id: 'host-3',
    domain: 'hnrss.org',
    protocol: 'RSS 2.0',
    status: 'Active',
    addedAt: '2026-11-17'
  },
  {
    id: 'host-4',
    domain: 'www.theverge.com',
    protocol: 'Atom 1.0',
    status: 'Active',
    addedAt: '2026-11-17'
  }
];

export const INITIAL_SOURCES = [
  {
    id: 'src-bbc-world',
    name: 'BBC News — World',
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    host: 'feeds.bbci.co.uk',
    format: 'RSS 2.0',
    status: 'Active',
    lastChecked: 'Just now',
    refreshInterval: 'Every 15 mins',
    color: 'teal',
    shortCode: 'BB',
    logs: [
      { id: 'l1', time: 'Just now', type: 'success', text: 'Connected to feeds.bbci.co.uk RSS 2.0 endpoint' }
    ]
  },
  {
    id: 'src-techcrunch',
    name: 'TechCrunch',
    url: 'https://techcrunch.com/feed/',
    host: 'techcrunch.com',
    format: 'RSS 2.0',
    status: 'Active',
    lastChecked: 'Just now',
    refreshInterval: 'Every 30 mins',
    color: 'green',
    shortCode: 'TC',
    logs: [
      { id: 'l2', time: 'Just now', type: 'success', text: 'Connected to techcrunch.com RSS 2.0 endpoint' }
    ]
  },
  {
    id: 'src-hacker-news',
    name: 'Hacker News',
    url: 'https://hnrss.org/frontpage',
    host: 'hnrss.org',
    format: 'RSS 2.0',
    status: 'Active',
    lastChecked: 'Just now',
    refreshInterval: 'Every 30 mins',
    color: 'amber',
    shortCode: 'HN',
    logs: [
      { id: 'l3', time: 'Just now', type: 'success', text: 'Connected to hnrss.org RSS 2.0 endpoint' }
    ]
  },
  {
    id: 'src-the-verge',
    name: 'The Verge',
    url: 'https://www.theverge.com/rss/tech/index.xml',
    host: 'www.theverge.com',
    format: 'Atom 1.0',
    status: 'Active',
    lastChecked: 'Just now',
    refreshInterval: 'Every 30 mins',
    color: 'purple',
    shortCode: 'TV',
    logs: [
      { id: 'l4', time: 'Just now', type: 'success', text: 'Connected to www.theverge.com Atom 1.0 endpoint' }
    ]
  }
];

export const INITIAL_ARTICLES = [];

export const INITIAL_TAGS = [
  { id: 'tag-research', name: 'Research' },
  { id: 'tag-technology', name: 'Technology' },
  { id: 'tag-world-news', name: 'World News' },
  { id: 'tag-read-later', name: 'Read later' }
];
