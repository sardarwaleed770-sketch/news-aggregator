import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { RefreshCw, Trash2, CheckCircle2, AlertTriangle } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

export default function SourceHealthPage() {
  const { sourceId } = useParams();
  const navigate = useNavigate();
  const { sources, refreshSource, unsubscribeSource } = useFeed();

  const source = sources.find((s) => s.id === sourceId) || sources[0];

  if (!source) {
    return (
      <WorkspaceLayout title="Source health">
        <div className="card">
          <p>Source not found.</p>
          <Link to="/app/sources" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
            Return to sources
          </Link>
        </div>
      </WorkspaceLayout>
    );
  }

  const handleUnsubscribe = () => {
    unsubscribeSource(source.id);
    navigate('/app/sources');
  };

  return (
    <WorkspaceLayout title="Source health">
      <div className="page-header">
        <div>
          <h1 className="page-title">{source.name}</h1>
          <p className="page-subtitle">Endpoint metadata, refresh status, and ingestion history.</p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            onClick={() => refreshSource(source.id)}
            className="btn btn-primary btn-sm"
          >
            <RefreshCw size={14} />
            <span>Refresh now</span>
          </button>
          <button
            type="button"
            onClick={handleUnsubscribe}
            className="btn btn-danger-outline btn-sm"
          >
            <Trash2 size={14} />
            <span>Unsubscribe</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: 20, marginBottom: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: '0.98rem', marginBottom: 14 }}>Source information</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.88rem' }}>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Feed endpoint: </span>
              <strong>{source.url}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Format: </span>
              <strong>{source.format}</strong>
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>Schedule: </span>
              <strong>{source.refreshInterval}</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.98rem', marginBottom: 14 }}>Refresh status</h3>
          <span
            className={`badge ${source.status === 'Active' ? 'badge-active' : 'badge-error'}`}
          >
            {source.status}
          </span>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 12 }}>
            Last checked: <strong>{source.lastChecked}</strong>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '0.98rem', marginBottom: 14 }}>Recent activity</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {source.logs.map((log) => (
            <div
              key={log.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-canvas)',
                fontSize: '0.86rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {log.type === 'error' ? (
                  <AlertTriangle size={16} color="var(--amber-badge)" />
                ) : (
                  <CheckCircle2 size={16} color="var(--teal-600)" />
                )}
                <span>{log.text}</span>
              </div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
