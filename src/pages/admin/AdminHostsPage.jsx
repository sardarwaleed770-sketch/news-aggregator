import React, { useState } from 'react';
import { Plus, ShieldCheck } from 'lucide-react';
import AdminLayout from '../../components/layout/AdminLayout';
import { useFeed } from '../../context/FeedContext';

export default function AdminHostsPage() {
  const { hosts, addApprovedHost, toggleHostStatus } = useFeed();
  const [showForm, setShowForm] = useState(false);
  const [domain, setDomain] = useState('');
  const [protocol, setProtocol] = useState('RSS / Atom');
  const [error, setError] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    setError('');
    const res = addApprovedHost(domain, protocol);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setDomain('');
    setShowForm(false);
  };

  return (
    <AdminLayout title="Approved hosts">
      <div className="page-header">
        <div>
          <h1 className="page-title">Approved hosts</h1>
          <p className="page-subtitle">
            Only HTTPS feeds hosted on these verified domains can be subscribed by readers.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={16} />
          <span>Add approved host</span>
        </button>
      </div>

      {showForm && (
        <div className="card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '0.98rem', marginBottom: 12 }}>Register approved HTTPS host</h3>
          {error && <div className="alert alert-error">{error}</div>}
          <form onSubmit={handleAdd} style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <input
              type="text"
              className="form-input"
              style={{ flex: 2, minWidth: 220 }}
              placeholder="e.g. www.theregister.com"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              required
            />
            <select
              className="form-select"
              style={{ flex: 1, minWidth: 160 }}
              value={protocol}
              onChange={(e) => setProtocol(e.target.value)}
            >
              <option value="RSS / Atom">RSS / Atom</option>
              <option value="RSS 2.0">RSS 2.0</option>
              <option value="Atom 1.0">Atom 1.0</option>
            </select>
            <button type="submit" className="btn btn-primary">
              Save host
            </button>
          </form>
        </div>
      )}

      <div className="card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 18
          }}
        >
          <h3 style={{ fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={18} color="var(--teal-600)" />
            <span>Host allowlist ({hosts.length})</span>
          </h3>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            HTTPS-only SSRF protection active
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {hosts.map((host) => (
            <div
              key={host.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-canvas)',
                border: '1px solid var(--border-subtle)',
                gap: 12,
                flexWrap: 'wrap'
              }}
            >
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--navy-900)' }}>
                  {host.domain} — {host.protocol}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  HTTPS verified • Added {host.addedAt}
                </div>
              </div>

              <button
                type="button"
                onClick={() => toggleHostStatus(host.id)}
                className={`badge ${host.status === 'Active' ? 'badge-active' : 'badge-neutral'}`}
                style={{ border: 'none' }}
                title="Click to toggle host status"
              >
                {host.status}
              </button>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
