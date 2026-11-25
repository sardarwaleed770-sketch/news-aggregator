import React from 'react';
import { RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import { useFeed } from '../../context/FeedContext';

export default function AdminFailuresPage() {
  const { sources, refreshSource } = useFeed();
  const failures = sources.filter((s) => s.status !== 'Active');

  return (
    <AdminLayout title="Feed failures">
      <div className="page-header">
        <div>
          <h1 className="page-title">Feed failures</h1>
          <p className="page-subtitle">
            Sources that encountered upstream timeouts, HTTP errors, or malformed XML parsing issues.
          </p>
        </div>
      </div>

      {failures.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <div className="auth-center-icon">
            <CheckCircle2 size={24} />
          </div>
          <h3>All subscribed feeds are healthy</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: 6 }}>
            No active HTTP timeouts or XML parsing failures detected across subscribed feeds.
          </p>
        </div>
      ) : (
        failures.map((src) => (
          <div key={src.id} className="source-row-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <AlertTriangle size={20} color="var(--amber-badge)" />
              <div>
                <div style={{ fontWeight: 700 }}>{src.name}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{src.url}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--amber-badge)', marginTop: 2 }}>
                  {src.errorMessage || 'Upstream feed refresh error'}
                </div>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => refreshSource(src.id)}
            >
              <RefreshCw size={14} />
              <span>Retry ingestion</span>
            </button>
          </div>
        ))
      )}
    </AdminLayout>
  );
}
