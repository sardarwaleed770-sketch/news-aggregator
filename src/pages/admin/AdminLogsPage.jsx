import React from 'react';
import { FileText } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import { useFeed } from '../../context/FeedContext';

export default function AdminLogsPage() {
  const { events } = useFeed();

  return (
    <AdminLayout title="Event log">
      <div className="page-header">
        <div>
          <h1 className="page-title">System event log</h1>
          <p className="page-subtitle">
            Audit trail of feed ingestion cycles, source subscriptions, and allowlist operations.
          </p>
        </div>
      </div>

      <div className="card">
        <h3
          style={{
            fontSize: '1rem',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 8
          }}
        >
          <FileText size={17} color="var(--teal-600)" />
          <span>Audit events ({events.length})</span>
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {events.map((ev) => (
            <div
              key={ev.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                padding: '11px 14px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.86rem'
              }}
            >
              <span>{ev.message}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem', whiteSpace: 'nowrap' }}>
                {ev.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
