import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DataStore, initializeStore } from '../services/storageService';
import { fetchLiveFeed } from '../services/feedIngestionService';
import { getTranslations } from '../data/translations';

export const MAX_SOURCES_LIMIT = 50;

const FeedContext = createContext(null);

export function FeedProvider({ children }) {
  const [sources, setSources] = useState([]);
  const [articles, setArticles] = useState([]);
  const [tags, setTags] = useState([]);
  const [hosts, setHosts] = useState([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [prefs, setPrefs] = useState({
    fontSize: 'medium',
    feedOrder: 'newest',
    defaultFilter: 'all',
    density: 'comfortable',
    language: 'English'
  });
  const [privacy, setPrivacy] = useState({
    privateCollections: true,
    sessionTimeout: true,
    safeXmlParsing: true,
    minimalTelemetry: true
  });
  const [events, setEvents] = useState([]);

  const syncAllFeeds = useCallback(async (currentSources) => {
    if (!currentSources || currentSources.length === 0) return;
    setIsSyncing(true);

    const existingArticles = DataStore.getArticles();
    const savedMap = new Map(
      existingArticles.map((a) => [a.url, { saved: a.saved, tagIds: a.tagIds }])
    );

    const results = await Promise.allSettled(
      currentSources.map((src) => fetchLiveFeed(src))
    );

    const fetchedArticles = [];
    const updatedSources = currentSources.map((src, index) => {
      const outcome = results[index];
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      if (outcome.status === 'fulfilled') {
        outcome.value.articles.forEach((art) => {
          const prevMeta = savedMap.get(art.url);
          fetchedArticles.push({
            ...art,
            sourceId: src.id,
            saved: prevMeta ? prevMeta.saved : false,
            tagIds: prevMeta ? prevMeta.tagIds : []
          });
        });

        return {
          ...src,
          status: 'Active',
          errorMessage: null,
          lastChecked: `Today, ${nowTime}`,
          logs: [
            {
              id: `log-${Date.now()}-${index}`,
              time: nowTime,
              type: 'success',
              text: `Live sync succeeded — ${outcome.value.articles.length} articles fetched`
            },
            ...src.logs.slice(0, 4)
          ]
        };
      } else {
        return {
          ...src,
          status: 'Refresh failed',
          errorMessage: outcome.reason?.message || 'Unable to reach publisher RSS endpoint.',
          lastChecked: `Today, ${nowTime}`,
          logs: [
            {
              id: `log-${Date.now()}-${index}`,
              time: nowTime,
              type: 'error',
              text: `Refresh failed — ${outcome.reason?.message || 'Network error'}`
            },
            ...src.logs.slice(0, 4)
          ]
        };
      }
    });

    if (fetchedArticles.length > 0) {
      const uniqueByUrl = Array.from(
        new Map(fetchedArticles.map((item) => [item.url, item])).values()
      ).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      setArticles(uniqueByUrl);
      DataStore.saveArticles(uniqueByUrl);
    }

    setSources(updatedSources);
    DataStore.saveSources(updatedSources);
    DataStore.addEvent(`Synced ${currentSources.length} live RSS/Atom sources`);
    setEvents(DataStore.getEvents());
    setIsSyncing(false);
  }, []);

  useEffect(() => {
    initializeStore();
    const initialSrcs = DataStore.getSources();
    setSources(initialSrcs);
    setArticles(DataStore.getArticles());
    setTags(DataStore.getTags());
    setHosts(DataStore.getHosts());

    const savedPrefs = {
      language: 'English',
      fontSize: 'medium',
      feedOrder: 'newest',
      defaultFilter: 'all',
      density: 'comfortable',
      ...DataStore.getPrefs()
    };
    setPrefs(savedPrefs);
    document.documentElement.setAttribute('data-font-size', savedPrefs.fontSize || 'medium');
    document.documentElement.setAttribute('data-density', savedPrefs.density || 'comfortable');
    document.documentElement.setAttribute('dir', savedPrefs.language === 'Arabic' ? 'rtl' : 'ltr');
    setPrivacy(DataStore.getPrivacy());
    setEvents(DataStore.getEvents());

    syncAllFeeds(initialSrcs);
  }, [syncAllFeeds]);

  /* Subscribe to an approved HTTPS RSS/Atom feed (capped at 50 sources) */
  const subscribeSource = async (feedUrl) => {
    if (sources.length >= MAX_SOURCES_LIMIT) {
      return {
        ok: false,
        error: `Source limit reached (${MAX_SOURCES_LIMIT}/${MAX_SOURCES_LIMIT}). Unsubscribe from an existing source before adding another.`
      };
    }

    let parsed;
    try {
      parsed = new URL(feedUrl.trim());
    } catch {
      return { ok: false, error: 'Please enter a valid HTTPS feed URL.' };
    }

    if (parsed.protocol !== 'https:') {
      return {
        ok: false,
        error: 'Security policy requires HTTPS endpoints. HTTP URLs are rejected.'
      };
    }

    const hostname = parsed.hostname.toLowerCase();
    const isApproved = hosts.some(
      (h) => h.status === 'Active' && h.domain.toLowerCase() === hostname
    );

    if (!isApproved) {
      return {
        ok: false,
        error: `Host "${hostname}" is not on the approved HTTPS allowlist. Approved hosts: ${hosts
          .map((h) => h.domain)
          .join(', ')}.`
      };
    }

    if (sources.some((s) => s.url.toLowerCase() === parsed.href.toLowerCase())) {
      return { ok: false, error: 'You are already subscribed to this feed URL.' };
    }

    try {
      const liveData = await fetchLiveFeed(parsed.href);
      const sourceId = `src-${Date.now()}`;
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const newSource = {
        id: sourceId,
        name: liveData.title,
        url: parsed.href,
        host: hostname,
        format: parsed.href.endsWith('.atom') ? 'Atom 1.0' : 'RSS 2.0',
        status: 'Active',
        lastChecked: `Today, ${nowTime}`,
        refreshInterval: 'Every 30 mins',
        color: liveData.color,
        shortCode: liveData.shortCode,
        logs: [
          {
            id: `log-${Date.now()}`,
            time: nowTime,
            type: 'success',
            text: `Live feed fetch succeeded (${liveData.articles.length} articles ingested)`
          }
        ]
      };

      const nextSources = [newSource, ...sources];
      setSources(nextSources);
      DataStore.saveSources(nextSources);

      const taggedNewArticles = liveData.articles.map((a) => ({ ...a, sourceId }));
      const nextArticles = Array.from(
        new Map([...taggedNewArticles, ...articles].map((item) => [item.url, item])).values()
      ).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      setArticles(nextArticles);
      DataStore.saveArticles(nextArticles);

      DataStore.addEvent(`Subscribed to live feed: ${newSource.name} (${hostname})`);
      setEvents(DataStore.getEvents());
      return { ok: true, source: newSource };
    } catch (err) {
      return {
        ok: false,
        error: `Failed to fetch live RSS/Atom feed: ${err.message}`
      };
    }
  };

  const unsubscribeSource = (sourceId) => {
    const target = sources.find((s) => s.id === sourceId);
    const nextSources = sources.filter((s) => s.id !== sourceId);
    const nextArticles = articles.filter((a) => a.sourceId !== sourceId);
    setSources(nextSources);
    setArticles(nextArticles);
    DataStore.saveSources(nextSources);
    DataStore.saveArticles(nextArticles);
    if (target) {
      DataStore.addEvent(`Unsubscribed from source: ${target.name}`);
      setEvents(DataStore.getEvents());
    }
  };

  const refreshSource = async (sourceId) => {
    const target = sources.find((s) => s.id === sourceId);
    if (!target) return;

    try {
      const liveData = await fetchLiveFeed(target);
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const nextSources = sources.map((s) =>
        s.id === sourceId
          ? {
              ...s,
              status: 'Active',
              errorMessage: null,
              lastChecked: `Today, ${nowTime}`,
              logs: [
                {
                  id: `log-${Date.now()}`,
                  time: nowTime,
                  type: 'success',
                  text: `Live refresh completed — ${liveData.articles.length} articles updated`
                },
                ...s.logs.slice(0, 4)
              ]
            }
          : s
      );
      setSources(nextSources);
      DataStore.saveSources(nextSources);

      const savedMap = new Map(articles.map((a) => [a.url, { saved: a.saved, tagIds: a.tagIds }]));
      const merged = liveData.articles.map((art) => {
        const prev = savedMap.get(art.url);
        return {
          ...art,
          sourceId,
          saved: prev ? prev.saved : false,
          tagIds: prev ? prev.tagIds : []
        };
      });

      const otherArticles = articles.filter((a) => a.sourceId !== sourceId);
      const nextArticles = [...merged, ...otherArticles].sort(
        (a, b) => (b.timestamp || 0) - (a.timestamp || 0)
      );
      setArticles(nextArticles);
      DataStore.saveArticles(nextArticles);

      DataStore.addEvent(`Live refresh succeeded for ${target.name}`);
      setEvents(DataStore.getEvents());
    } catch (err) {
      const nextSources = sources.map((s) =>
        s.id === sourceId
          ? { ...s, status: 'Refresh failed', errorMessage: err.message }
          : s
      );
      setSources(nextSources);
      DataStore.saveSources(nextSources);
    }
  };

  const refreshAllSources = () => {
    return syncAllFeeds(sources);
  };

  const toggleSaveArticle = (articleId) => {
    const next = articles.map((art) =>
      art.id === articleId ? { ...art, saved: !art.saved } : art
    );
    setArticles(next);
    DataStore.saveArticles(next);
  };

  const createTag = (name) => {
    const trimmed = name.trim();
    if (!trimmed) return { ok: false, error: 'Tag name cannot be empty.' };
    if (tags.some((t) => t.name.toLowerCase() === trimmed.toLowerCase())) {
      return { ok: false, error: 'A private tag with that name already exists.' };
    }
    const newTag = { id: `tag-${Date.now()}`, name: trimmed };
    const next = [...tags, newTag];
    setTags(next);
    DataStore.saveTags(next);
    return { ok: true, tag: newTag };
  };

  const toggleArticleTag = (articleId, tagId) => {
    const next = articles.map((art) => {
      if (art.id !== articleId) return art;
      const exists = art.tagIds.includes(tagId);
      const nextTagIds = exists
        ? art.tagIds.filter((id) => id !== tagId)
        : [...art.tagIds, tagId];
      return { ...art, saved: true, tagIds: nextTagIds };
    });
    setArticles(next);
    DataStore.saveArticles(next);
  };

  const addApprovedHost = (domain, protocol = 'RSS / Atom') => {
    const clean = domain.trim().toLowerCase().replace(/^https?:\/\//, '').split('/')[0];
    if (!clean || !clean.includes('.')) {
      return { ok: false, error: 'Please enter a valid domain name (e.g. feeds.bbci.co.uk).' };
    }
    if (hosts.some((h) => h.domain.toLowerCase() === clean)) {
      return { ok: false, error: 'This host is already in the allowlist.' };
    }
    const newHost = {
      id: `host-${Date.now()}`,
      domain: clean,
      protocol,
      status: 'Active',
      addedAt: new Date().toISOString().slice(0, 10)
    };
    const next = [...hosts, newHost];
    setHosts(next);
    DataStore.saveHosts(next);
    DataStore.addEvent(`Added approved feed host: ${clean}`);
    setEvents(DataStore.getEvents());
    return { ok: true };
  };

  const toggleHostStatus = (hostId) => {
    const next = hosts.map((h) =>
      h.id === hostId ? { ...h, status: h.status === 'Active' ? 'Paused' : 'Active' } : h
    );
    setHosts(next);
    DataStore.saveHosts(next);
  };

  const updatePreferences = (nextPrefs) => {
    setPrefs(nextPrefs);
    DataStore.savePrefs(nextPrefs);
    document.documentElement.setAttribute('data-font-size', nextPrefs.fontSize || 'medium');
    document.documentElement.setAttribute('data-density', nextPrefs.density || 'comfortable');
    document.documentElement.setAttribute('dir', nextPrefs.language === 'Arabic' ? 'rtl' : 'ltr');
  };

  const t = getTranslations(prefs.language);

  const updatePrivacy = (nextPrivacy) => {
    setPrivacy(nextPrivacy);
    DataStore.savePrivacy(nextPrivacy);
  };

  return (
    <FeedContext.Provider
      value={{
        sources,
        articles,
        tags,
        hosts,
        prefs,
        t,
        privacy,
        events,
        isSyncing,
        maxSourcesLimit: MAX_SOURCES_LIMIT,
        subscribeSource,
        unsubscribeSource,
        refreshSource,
        refreshAllSources,
        toggleSaveArticle,
        createTag,
        toggleArticleTag,
        addApprovedHost,
        toggleHostStatus,
        updatePreferences,
        updatePrivacy
      }}
    >
      {children}
    </FeedContext.Provider>
  );
}

export function useFeed() {
  return useContext(FeedContext);
}
