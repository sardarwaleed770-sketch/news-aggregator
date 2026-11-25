import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { LayoutGrid, CheckCircle2, AlertTriangle, FileText, ArrowLeft, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout({ title, children }) {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const initials = (user?.fullName || 'WI')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    signOut();
    navigate('/login');
  };

  return (
    <div className="workspace-shell">
      <aside className="workspace-sidebar">
        <div className="sidebar-top">
          <Link to="/admin/overview" className="sidebar-brand">
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                backgroundColor: '#0E7C86',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1rem',
                flexShrink: 0
              }}
            >
              N
            </span>
            <span>Host Admin</span>
          </Link>

          <div>
            <div className="sidebar-section-label">HOST MANAGEMENT</div>
            <nav className="sidebar-nav" aria-label="Host management navigation">
              <NavLink
                to="/admin/overview"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <LayoutGrid size={17} />
                <span>Overview</span>
              </NavLink>

              <NavLink
                to="/admin/hosts"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <CheckCircle2 size={17} />
                <span>Approved hosts</span>
              </NavLink>

              <NavLink
                to="/admin/failures"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <AlertTriangle size={17} />
                <span>Feed failures</span>
              </NavLink>

              <NavLink
                to="/admin/logs"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <FileText size={17} />
                <span>Event log</span>
              </NavLink>
            </nav>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-section-label" style={{ marginBottom: 2 }}>
            ADMIN WORKSPACE
          </div>

          <Link to="/app/feed" className="sidebar-nav-item" style={{ fontSize: '0.84rem' }}>
            <ArrowLeft size={16} />
            <span>Reader Workspace</span>
          </Link>

          <div className="sidebar-user-card">
            <div className="sidebar-user-role">SIGNED IN AS ADMIN</div>
            <div className="sidebar-user-email">{user?.email || 'sardarwaleed770@gmail.com'}</div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="sidebar-nav-item"
            style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left' }}
          >
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="topbar-title">{title}</div>
          <div className="topbar-actions">
            <Link to="/app/feed" className="btn btn-secondary btn-sm">
              Reader App
            </Link>
            <Link to="/app/settings/profile" className="avatar-circle" title={user?.fullName || 'Waleed Ishaq'}>
              {initials}
            </Link>
          </div>
        </header>

        <main className="workspace-content">{children}</main>
      </div>

      {/* Mobile Bottom Navigation for Admin */}
      <nav className="mobile-bottom-nav" aria-label="Admin mobile navigation">
        <NavLink
          to="/admin/overview"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <LayoutGrid size={18} />
          <span>Overview</span>
        </NavLink>
        <NavLink
          to="/admin/hosts"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <CheckCircle2 size={18} />
          <span>Hosts</span>
        </NavLink>
        <NavLink
          to="/admin/failures"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <AlertTriangle size={18} />
          <span>Failures</span>
        </NavLink>
        <NavLink
          to="/admin/logs"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <FileText size={18} />
          <span>Logs</span>
        </NavLink>
      </nav>
    </div>
  );
}
