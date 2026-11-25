import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Plus, AlertCircle, RefreshCw, Rss } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import ArticleCard from '../../components/ui/ArticleCard';
import { useFeed } from '../../context/FeedContext';

export default function FeedPage() {
  const {
    articles,
    sources,
    refreshSource,
    refreshAllSources,
    isSyncing,
    prefs,
    t
  } = useFeed();
  const navigate = useNavigate();

  const [selectedSource, setSelectedSource] = useState('all');
  const [searchInput, setSearchInput] = useState('');

  const failedSource = sources.find((s) => s.status === 'Refresh failed');
  const showLoading = isSyncing && sources.length > 0;
  const showEmpty = !isSyncing && sources.length === 0;

  const filteredArticles = articles
    .filter((art) => {
      const matchesSource = selectedSource === 'all' || art.sourceId === selectedSource;
      const q = searchInput.trim().toLowerCase();
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.sourceName.toLowerCase().includes(q);
      return matchesSource && matchesQuery;
    })
    .sort((a, b) => {
      if (prefs.defaultFilter === 'saved' && a.saved !== b.saved) {
        return a.saved ? -1 : 1;
      }
      if (prefs.feedOrder === 'oldest') {
        return (a.timestamp || 0) - (b.timestamp || 0);
      }
      if (prefs.feedOrder === 'source') {
        return a.sourceName.localeCompare(b.sourceName);
      }
      return (b.timestamp || 0) - (a.timestamp || 0);
    });

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchInput.trim()) {
      navigate(`/app/search?q=${encodeURIComponent(searchInput.trim())}`);
    }
  };

  return (
    <WorkspaceLayout title={t.myFeed}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.yourReadingFeed}</h1>
          <p className="page-subtitle">
            {t.feedSubtitle}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={refreshAllSources}
            disabled={isSyncing}
          >
            <RefreshCw size={14} className={isSyncing ? 'spin-icon' : ''} />
            <span>{isSyncing ? t.syncingLiveFeeds : t.syncLiveFeeds}</span>
          </button>

          <Link to="/app/sources/add" className="btn btn-primary btn-sm">
            <Plus size={15} />
            <span>{t.addSource}</span>
          </Link>
        </div>
      </div>

      {/* Search & Source Filter Bar */}
      <div className="toolbar-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="text"
            className="search-input"
            placeholder={t.searchPlaceholder}
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={handleSearchKeyDown}
          />
        </div>

        <select
          className="form-select"
          style={{ width: 'auto', minWidth: 185, borderRadius: 'var(--radius-pill)' }}
          value={selectedSource}
          onChange={(e) => setSelectedSource(e.target.value)}
          aria-label="Filter feed by source"
        >
          <option value="all">{t.allSources} ({sources.length})</option>
          {sources.map((src) => (
            <option key={src.id} value={src.id}>
              {src.name}
            </option>
          ))}
        </select>
      </div>

      {/* Automatic Feed Refresh Error State Banner */}
      {!showLoading && failedSource && (
        <div
          className="card"
          style={{
            borderColor: '#FDE68A',
            backgroundColor: '#FFFBEB',
            marginBottom: 20,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AlertCircle size={22} color="var(--amber-badge)" />
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                We couldn&apos;t refresh {failedSource.name}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {failedSource.errorMessage || 'Upstream publisher returned an error.'}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => refreshSource(failedSource.id)}
            >
              <RefreshCw size={14} />
              <span>Retry refresh</span>
            </button>
            <Link to={`/app/sources/${failedSource.id}`} className="btn btn-secondary btn-sm">
              View source details
            </Link>
          </div>
        </div>
      )}

      {/* Automatic Feed Loading State (shown whenever feeds are fetching/syncing) */}
      {showLoading ? (
        <div className="feed-list" aria-busy="true" aria-label="Loading feed articles">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="skeleton-card">
              <div className="skeleton-box" style={{ width: 48, height: 48, flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton-box" style={{ width: '22%', height: 12, marginBottom: 10 }} />
                <div className="skeleton-box" style={{ width: '68%', height: 18, marginBottom: 10 }} />
                <div className="skeleton-box" style={{ width: '90%', height: 13 }} />
              </div>
            </div>
          ))}
        </div>
      ) : showEmpty ? (
        /* Automatic Empty Feed State (shown when user has 0 subscribed sources) */
        <div className="card" style={{ textAlign: 'center', padding: '56px 24px' }}>
          <div className="auth-center-icon">
            <Rss size={24} />
          </div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: 6 }}>
            Your feed is ready for its first source
          </h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>
            Subscribe to a supported public RSS 2.0 or Atom 1.0 feed to begin reading.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/app/sources/add" className="btn btn-primary">
              Add your first source
            </Link>
          </div>
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '44px 24px' }}>
          <h3 style={{ marginBottom: 6 }}>No matching articles found</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
            Try clearing your filter or searching across all sources.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSelectedSource('all');
              setSearchInput('');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="feed-grid">
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </WorkspaceLayout>
  );
}
