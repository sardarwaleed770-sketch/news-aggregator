const COLOR_PALETTE = ['teal', 'green', 'purple', 'blue'];

function stripHtml(html) {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function formatRelativeTime(dateStr) {
  if (!dateStr) return 'Recently';
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;

  const diffMins = Math.max(1, Math.floor((Date.now() - parsed.getTime()) / 60000));
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return parsed.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

export async function fetchLiveFeed(source) {
  const feedUrl = typeof source === 'string' ? source : source.url;
  const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;

  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`Upstream feed error (HTTP ${response.status})`);
  }

  const payload = await response.json();
  if (payload.status !== 'ok' || !Array.isArray(payload.items)) {
    throw new Error(payload.message || 'Invalid RSS/Atom XML structure returned.');
  }

  const hostname = new URL(feedUrl).hostname;
  const resolvedTitle =
    (typeof source === 'object' && source.name) || payload.feed?.title || hostname;

  const shortCode =
    (typeof source === 'object' && source.shortCode) ||
    resolvedTitle
      .split(/\s+/)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() ||
    'NW';

  const color =
    (typeof source === 'object' && source.color) ||
    COLOR_PALETTE[hostname.length % COLOR_PALETTE.length];

  const articles = payload.items.slice(0, 12).map((item, idx) => {
    const cleanText = stripHtml(item.description || item.content);
    const excerpt =
      cleanText.length > 175
        ? `${cleanText.slice(0, 175)}...`
        : cleanText || 'Click to open the full story on the publisher website.';

    const ts = item.pubDate ? Math.floor(new Date(item.pubDate).getTime() / 1000) : Date.now();

    return {
      id: item.guid || item.link || `${hostname}-${idx}`,
      sourceId: typeof source === 'object' ? source.id : `src-${hostname}`,
      sourceName: resolvedTitle,
      sourceColor: color,
      sourceCode: shortCode,
      title: stripHtml(item.title) || 'Untitled article',
      excerpt,
      publishedAt: formatRelativeTime(item.pubDate),
      timestamp: Number.isNaN(ts) ? 0 : ts,
      author: stripHtml(item.author) || resolvedTitle,
      url: item.link || feedUrl,
      saved: false,
      tagIds: []
    };
  });

  return {
    title: resolvedTitle,
    shortCode,
    color,
    articles
  };
}
