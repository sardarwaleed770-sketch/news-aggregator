import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import {
  Rss,
  Radio,
  Bookmark,
  Tag,
  Settings,
  ShieldCheck,
  LogOut,
  Activity
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFeed } from '../../context/FeedContext';

export default function WorkspaceLayout({ title, children }) {
  const { user, signOut } = useAuth();
  const { t } = useFeed();
  const navigate = useNavigate();

  const isAdmin = user?.role === 'Admin';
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
      {/* Desktop Dark Navy Sidebar matching Figma */}
      <aside className="workspace-sidebar">
        <div className="sidebar-top">
          <Link to="/app/feed" className="sidebar-brand">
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
            <span>NewsAggregator</span>
          </Link>

          <div>
            <div className="sidebar-section-label">YOUR READING SPACE</div>
            <nav className="sidebar-nav" aria-label="Main navigation">
              <NavLink
                to="/app/feed"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <Rss size={17} />
                <span>{t.myFeed}</span>
              </NavLink>

              <NavLink
                to="/app/sources"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <Radio size={17} />
                <span>{t.sources}</span>
              </NavLink>

              <NavLink
                to="/app/saved"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <Bookmark size={17} />
                <span>{t.savedArticles}</span>
              </NavLink>

              <NavLink
                to="/app/tags"
                className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
              >
                <Tag size={17} />
                <span>{t.tags}</span>
              </NavLink>

              <NavLink
                to="/app/settings/profile"
                className={({ isActive }) =>
                  `sidebar-nav-item ${
                    isActive || window.location.pathname.startsWith('/app/settings') ? 'active' : ''
                  }`
                }
              >
                <Settings size={17} />
                <span>{t.accountSettings}</span>
              </NavLink>
            </nav>
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-section-label" style={{ marginBottom: 2 }}>
            PERSONAL WORKSPACE
          </div>

          {isAdmin && (
            <Link to="/admin/overview" className="sidebar-nav-item" style={{ fontSize: '0.82rem' }}>
              <ShieldCheck size={16} />
              <span>{t.hostManagement}</span>
            </Link>
          )}

          <div className="sidebar-user-card">
            <div className="sidebar-user-role">
              {isAdmin ? t.signedInAsAdmin : t.signedInAsReader}
            </div>
            <div className="sidebar-user-email">{user?.email || 'user@example.com'}</div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="sidebar-nav-item"
            style={{ background: 'none', border: 'none', width: '100%', textAlign: 'left' }}
          >
            <LogOut size={16} />
            <span>{t.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="topbar-title">{title}</div>

          <div className="topbar-actions">
            <Link
              to="/app/activity"
              className="icon-circle-btn"
              title="Feed Refresh Activity"
              aria-label="Feed Refresh Activity"
            >
              <Activity size={16} />
            </Link>
            {isAdmin && (
              <Link
                to="/admin/overview"
                className="icon-circle-btn teal-tint"
                title={t.hostManagement}
                aria-label={t.hostManagement}
              >
                <ShieldCheck size={16} />
              </Link>
            )}
            <Link
              to="/app/settings/profile"
              className="avatar-circle"
              title={user?.fullName || t.accountSettings}
            >
              {initials}
            </Link>
          </div>
        </header>

        <main className="workspace-content">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        <NavLink
          to="/app/feed"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <Rss size={18} />
          <span>{t.myFeed}</span>
        </NavLink>
        <NavLink
          to="/app/sources"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <Radio size={18} />
          <span>{t.sources}</span>
        </NavLink>
        <NavLink
          to="/app/saved"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <Bookmark size={18} />
          <span>{t.saved}</span>
        </NavLink>
        <NavLink
          to="/app/tags"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <Tag size={18} />
          <span>{t.tags}</span>
        </NavLink>
        <NavLink
          to="/app/settings/profile"
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
        >
          <Settings size={18} />
          <span>{t.profile}</span>
        </NavLink>
      </nav>
    </div>
  );
}
