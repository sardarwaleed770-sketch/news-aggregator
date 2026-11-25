import React from 'react';
import AdminLayout from '../../components/layout/AdminLayout';
import { useFeed } from '../../context/FeedContext';

export default function AdminOverviewPage() {
  const { hosts, sources, articles, events } = useFeed();
  const activeHosts = hosts.filter((h) => h.status === 'Active').length;
  const healthySources = sources.filter((s) => s.status === 'Active').length;
  const successRate = sources.length ? Math.round((healthySources / sources.length) * 100) : 100;

  return (
    <AdminLayout title="System overview">
      <div className="page-header">
        <div>
          <h1 className="page-title">Host &amp; ingestion overview</h1>
          <p className="page-subtitle">
            Operational health across the Authorized Refresh Worker and allowlisted hosts.
          </p>
        </div>
      </div>

      {/* Matches Screen 25: 4 KPI Cards + Recent Operational Events */}
      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-label">Approved hosts</div>
          <div className="kpi-value">{activeHosts}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Active feeds</div>
          <div className="kpi-value">{sources.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Normalized articles</div>
          <div className="kpi-value">{articles.length}</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Refresh success rate</div>
          <div className="kpi-value">{successRate}%</div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1rem', marginBottom: 14 }}>Recent operational events</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {events.slice(0, 6).map((ev) => (
            <div
              key={ev.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-canvas)',
                fontSize: '0.86rem'
              }}
            >
              <span>{ev.message}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{ev.time}</span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
