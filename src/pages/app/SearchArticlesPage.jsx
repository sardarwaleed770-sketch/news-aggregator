import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import ArticleCard from '../../components/ui/ArticleCard';
import { useFeed } from '../../context/FeedContext';

export default function SearchArticlesPage() {
  const { articles, t } = useFeed();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const handleQueryChange = (val) => {
    setQuery(val);
    setSearchParams(val ? { q: val } : {});
  };

  const results = articles.filter((art) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      art.title.toLowerCase().includes(q) ||
      art.excerpt.toLowerCase().includes(q) ||
      art.sourceName.toLowerCase().includes(q) ||
      art.author.toLowerCase().includes(q)
    );
  });

  return (
    <WorkspaceLayout title="Search">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.searchArticlesTitle}</h1>
          <p className="page-subtitle">
            {t.searchArticlesSub}
          </p>
        </div>
      </div>

      <div className="toolbar-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="text"
            className="search-input"
            placeholder="Search article metadata..."
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
          />
        </div>

        <span className="badge badge-active">{results.length} {t.resultsCount}</span>
      </div>

      <div className="feed-list">
        {results.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </WorkspaceLayout>
  );
}
