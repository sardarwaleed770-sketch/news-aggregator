import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, ArrowLeft } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import ArticleCard from '../../components/ui/ArticleCard';
import { useFeed } from '../../context/FeedContext';

export default function TagCollectionPage() {
  const { tagId } = useParams();
  const { tags, articles, t } = useFeed();
  const [query, setQuery] = useState('');

  const tag = tags.find((t) => t.id === tagId) || tags[0];
  const taggedArticles = articles.filter((a) => {
    const hasTag = tag && a.tagIds.includes(tag.id);
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q);
    return hasTag && matchesQ;
  });

  return (
    <WorkspaceLayout title="Tag collection">
      <div className="page-header">
        <div>
          <Link
            to="/app/tags"
            className="btn btn-ghost btn-sm"
            style={{ paddingLeft: 0, marginBottom: 6 }}
          >
            <ArrowLeft size={15} />
            <span>{t.allPrivateTags}</span>
          </Link>
          <h1 className="page-title">{t.tagFilteredCollection}</h1>
          <p className="page-subtitle">
            Showing saved articles tagged with <strong>{tag?.name}</strong>.
          </p>
        </div>

        <span className="badge badge-purple">{tag?.name}</span>
      </div>

      <div className="toolbar-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="text"
            className="search-input"
            placeholder={`Search within ${tag?.name || 'tag'}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {taggedArticles.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '44px 24px' }}>
          <h3 style={{ marginBottom: 6 }}>No articles under &ldquo;{tag?.name}&rdquo; yet</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
            Open any article preview to assign this private tag.
          </p>
          <Link to="/app/feed" className="btn btn-primary btn-sm">
            Browse feed
          </Link>
        </div>
      ) : (
        <div className="feed-list">
          {taggedArticles.map((article) => (
            <ArticleCard key={article.id} article={article} showTags />
          ))}
        </div>
      )}
    </WorkspaceLayout>
  );
}
