import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Tag } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import ArticleCard from '../../components/ui/ArticleCard';
import { useFeed } from '../../context/FeedContext';

export default function SavedArticlesPage() {
  const { articles, tags, t } = useFeed();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTagId, setSelectedTagId] = useState('all');

  const savedArticles = articles.filter((a) => a.saved);

  const filteredSaved = savedArticles.filter((art) => {
    const matchesTag = selectedTagId === 'all' || art.tagIds.includes(selectedTagId);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.sourceName.toLowerCase().includes(q);
    return matchesTag && matchesQuery;
  });

  return (
    <WorkspaceLayout title={t.savedArticles}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.savedArticlesTitle}</h1>
          <p className="page-subtitle">
            Articles bookmarked to your private reading library ({savedArticles.length} items).
          </p>
        </div>

        <Link to="/app/tags" className="btn btn-secondary btn-sm">
          {t.browsePrivateTags}
        </Link>
      </div>

      {/* Search & Tag Filter Bar */}
      <div className="toolbar-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="text"
            className="search-input"
            placeholder="Search saved articles by title, source, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Private Tag Filter Pills */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 18 }}>
        <button
          type="button"
          onClick={() => setSelectedTagId('all')}
          className={`btn btn-sm ${selectedTagId === 'all' ? 'btn-primary' : 'btn-secondary'}`}
        >
          All saved ({savedArticles.length})
        </button>

        {tags.map((tag) => {
          const count = savedArticles.filter((a) => a.tagIds.includes(tag.id)).length;
          return (
            <button
              key={tag.id}
              type="button"
              onClick={() => setSelectedTagId(tag.id)}
              className={`btn btn-sm ${selectedTagId === tag.id ? 'btn-primary' : 'btn-secondary'}`}
            >
              <Tag size={12} />
              <span>
                {tag.name} ({count})
              </span>
            </button>
          );
        })}
      </div>

      {savedArticles.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <h3 style={{ marginBottom: 6 }}>No saved articles yet</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 18 }}>
            Click &ldquo;Save&rdquo; on any article in your feed to keep its reference here.
          </p>
          <Link to="/app/feed" className="btn btn-primary btn-sm">
            Go to My Feed
          </Link>
        </div>
      ) : filteredSaved.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <h3 style={{ marginBottom: 6 }}>No saved articles match your filter</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
            Try selecting another tag or clearing your search query.
          </p>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setSelectedTagId('all');
              setSearchQuery('');
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="feed-list">
          {filteredSaved.map((article) => (
            <ArticleCard key={article.id} article={article} showTags />
          ))}
        </div>
      )}
    </WorkspaceLayout>
  );
}
