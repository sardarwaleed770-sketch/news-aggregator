import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink, Tag } from 'lucide-react';
import { useFeed } from '../../context/FeedContext';

export default function ArticleCard({ article, showTags = false }) {
  const { toggleSaveArticle, tags, t } = useFeed();

  const assignedTags = tags.filter((t) => article.tagIds.includes(t.id));

  return (
    <article className="article-card">
      <div className={`source-thumb ${article.sourceColor || 'teal'}`}>
        {article.sourceCode || 'NA'}
      </div>

      <div className="article-card-body">
        <div className="article-source-label">{article.sourceName}</div>

        <Link to={`/app/article/${article.id}`}>
          <h3 className="article-title">{article.title}</h3>
        </Link>

        <p className="article-excerpt">{article.excerpt}</p>

        {showTags && assignedTags.length > 0 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
            {assignedTags.map((tag) => (
              <Link key={tag.id} to={`/app/tags/${tag.id}`} className="badge badge-purple">
                <Tag size={11} />
                {tag.name}
              </Link>
            ))}
          </div>
        )}

        <div className="article-meta-row">
          <span>
            {article.publishedAt} · {article.author}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={() => toggleSaveArticle(article.id)}
              className={`save-toggle-btn ${article.saved ? 'saved' : ''}`}
            >
              <Bookmark size={14} fill={article.saved ? 'currentColor' : 'none'} />
              <span>{article.saved ? t.saved : t.save}</span>
            </button>

            <a
              href={article.url}
              target="_blank"
              rel="noreferrer"
              className="save-toggle-btn"
              title="Open original publisher article"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
