import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShieldAlert, PlusCircle } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

const SAMPLE_FEEDS = [
  {
    label: 'BBC News — Technology',
    url: 'https://feeds.bbci.co.uk/news/technology/rss.xml'
  },
  {
    label: 'BBC News — Science & Environment',
    url: 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml'
  },
  {
    label: 'TechCrunch — Startups',
    url: 'https://techcrunch.com/startups/feed/'
  }
];

export default function AddSourcePage() {
  const { subscribeSource, hosts, sources, maxSourcesLimit, t } = useFeed();
  const navigate = useNavigate();

  const [feedUrl, setFeedUrl] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isLimitReached = sources.length >= maxSourcesLimit;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const res = await subscribeSource(feedUrl);
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/app/feed');
  };

  return (
    <WorkspaceLayout title="Add source">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.addPublicFeed}</h1>
          <p className="page-subtitle">
            {t.addPublicFeedSub} ({sources.length} / {maxSourcesLimit} sources used)
          </p>
        </div>

        <Link to="/app/sources" className="btn btn-secondary btn-sm">
          {t.backToSources}
        </Link>
      </div>

      <div className="two-col-grid">
        <div className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 14
            }}
          >
            <h3 style={{ fontSize: '1rem' }}>{t.sourceDetails}</h3>
            <span className={`badge ${isLimitReached ? 'badge-danger' : 'badge-active'}`}>
              {sources.length} / {maxSourcesLimit} limit
            </span>
          </div>

          {error && (
            <div className="alert alert-error">
              <ShieldAlert size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="feedUrl">
                {t.feedUrl}
              </label>
              <input
                id="feedUrl"
                type="url"
                className="form-input"
                placeholder="https://feeds.bbci.co.uk/news/technology/rss.xml"
                value={feedUrl}
                onChange={(e) => setFeedUrl(e.target.value)}
                disabled={isLimitReached}
                required
              />
            </div>

            <div className="alert alert-success">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>Live RSS/Atom ingestion enabled</strong>
                <div style={{ fontSize: '0.82rem' }}>
                  Fetches real publisher entries, validates HTTPS allowlists, and normalizes
                  metadata automatically.
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting || isLimitReached}
            >
              {submitting ? t.validatingFeed : t.validateAndSubscribe}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.96rem', marginBottom: 10 }}>Try these live feeds</h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 12 }}>
            Click any approved feed below to autofill the URL:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
            {SAMPLE_FEEDS.map((item) => (
              <button
                key={item.url}
                type="button"
                onClick={() => {
                  setFeedUrl(item.url);
                  setError('');
                }}
                style={{
                  textAlign: 'left',
                  padding: '9px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-canvas)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.82rem', color: 'var(--navy-900)' }}>
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {item.url}
                  </div>
                </div>
                <PlusCircle size={15} color="var(--teal-600)" style={{ flexShrink: 0 }} />
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Approved HTTPS hosts:{' '}
            <strong>{hosts.map((h) => h.domain).join(', ')}</strong>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
}
