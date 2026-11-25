import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, ExternalLink, RefreshCw } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

export default function SourcesPage() {
  const { sources, refreshSource, maxSourcesLimit, t } = useFeed();
  const isLimitReached = sources.length >= maxSourcesLimit;

  return (
    <WorkspaceLayout title={t.sources}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.yourSources}</h1>
          <p className="page-subtitle">
            {t.sourcesSubtitle} ({sources.length} of {maxSourcesLimit} maximum sources)
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className={`badge ${isLimitReached ? 'badge-danger' : 'badge-active'}`}>
            {sources.length} / {maxSourcesLimit} sources
          </span>
          {!isLimitReached && (
            <Link to="/app/sources/add" className="btn btn-primary">
              <Plus size={16} />
              <span>{t.addSource}</span>
            </Link>
          )}
        </div>
      </div>

      {sources.map((src) => (
        <div key={src.id} className="source-row-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div className={`source-thumb ${src.color || 'teal'}`}>{src.shortCode}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--navy-900)' }}>
                {src.name}
              </div>
              <div
                style={{
                  fontSize: '0.83rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6
                }}
              >
                <span>{src.url}</span>
                <ExternalLink size={12} />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              className={`badge ${
                src.status === 'Active' ? 'badge-active' : 'badge-error'
              }`}
            >
              {src.status}
            </span>

            <button
              type="button"
              onClick={() => refreshSource(src.id)}
              className="btn btn-ghost btn-sm"
              title="Refresh source feed"
            >
              <RefreshCw size={14} />
            </button>

            <Link to={`/app/sources/${src.id}`} className="btn btn-secondary btn-sm">
              {t.manage}
            </Link>
          </div>
        </div>
      ))}
    </WorkspaceLayout>
  );
}
