import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, ExternalLink, Tag, ArrowLeft } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

export default function ArticlePreviewPage() {
  const { articleId } = useParams();
  const { articles, tags, toggleSaveArticle, toggleArticleTag, t } = useFeed();

  const article = articles.find((a) => a.id === articleId) || articles[0];

  if (!article) return null;

  return (
    <WorkspaceLayout title="Article preview">
      <div className="page-header">
        <div>
          <Link
            to="/app/feed"
            className="btn btn-ghost btn-sm"
            style={{ paddingLeft: 0, marginBottom: 6 }}
          >
            <ArrowLeft size={15} />
            <span>{t.backToFeed}</span>
          </Link>
          <h1 className="page-title">{t.articlePreviewTitle}</h1>
          <p className="page-subtitle">
            {t.articlePreviewSub}
          </p>
        </div>
      </div>

      <div className="card">
        <div style={{ marginBottom: 14 }}>
          <span className="article-source-label">{article.sourceName}</span>
          <h2 style={{ fontSize: '1.45rem', color: 'var(--navy-900)', marginTop: 4 }}>
            {article.title}
          </h2>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 4 }}>
            Published {article.publishedAt} · By {article.author}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '220px 1fr',
            gap: 24,
            alignItems: 'center',
            padding: '20px 0',
            borderTop: '1px solid var(--border-subtle)',
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: 20
          }}
        >
          <div
            style={{
              height: 150,
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--bg-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.8rem',
              letterSpacing: '0.06em',
              color: 'var(--text-secondary)'
            }}
          >
            ARTICLE PREVIEW
          </div>

          <div>
            <h4 style={{ fontSize: '0.92rem', marginBottom: 8 }}>{t.aboutThisArticle}</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: 16 }}>
              {article.excerpt}
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 16 }}>
              Note: NewsAggregator stores normalized metadata and short excerpts only; full text is
              hosted on the original publisher&apos;s website.
            </p>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>{t.openOriginalArticle}</span>
                <ExternalLink size={14} />
              </a>

              <button
                type="button"
                onClick={() => toggleSaveArticle(article.id)}
                className="btn btn-secondary btn-sm"
              >
                <Bookmark size={14} fill={article.saved ? 'currentColor' : 'none'} />
                <span>{article.saved ? t.savedInLibrary : t.saveArticle}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Private Tags Assignment (SoaML TagServiceSI) */}
        <div>
          <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 10 }}>
            {t.assignPrivateTags}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {tags.map((tag) => {
              const active = article.tagIds.includes(tag.id);
              return (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleArticleTag(article.id, tag.id)}
                  className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <Tag size={13} />
                  <span>{tag.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
}
