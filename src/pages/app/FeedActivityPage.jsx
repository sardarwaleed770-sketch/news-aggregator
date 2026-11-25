import React from 'react';
import { RefreshCw } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

export default function FeedActivityPage() {
  const { sources, refreshSource, t } = useFeed();

  return (
    <WorkspaceLayout title={t.feedRefreshActivity}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.feedRefreshActivity}</h1>
          <p className="page-subtitle">
            {t.feedActivitySub}
          </p>
        </div>
      </div>

      {sources.map((src) => (
        <div key={src.id} className="source-row-card">
          <div>
            <div style={{ fontWeight: 700 }}>{src.name}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              {src.url} · Last checked {src.lastChecked}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span
              className={`badge ${src.status === 'Active' ? 'badge-active' : 'badge-error'}`}
            >
              {src.status}
            </span>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => refreshSource(src.id)}
            >
              <RefreshCw size={13} />
              <span>{t.refresh}</span>
            </button>
          </div>
        </div>
      ))}
    </WorkspaceLayout>
  );
}
