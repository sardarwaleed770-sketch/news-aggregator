import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useAuth } from '../../context/AuthContext';
import { useFeed } from '../../context/FeedContext';

export default function ProfileSettingsPage() {
  const { user, updateProfile } = useAuth();
  const { t } = useFeed();
  const [fullName, setFullName] = useState(user?.fullName || 'Waleed Ishaq');
  const [email, setEmail] = useState(user?.email || 'user@example.com');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ fullName, email });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  return (
    <WorkspaceLayout title={t.accountSettings}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.accountProfileSettings}</h1>
          <p className="page-subtitle">{t.profileSubtitle}</p>
        </div>
      </div>

      <div className="settings-tabs">
        <Link to="/app/settings/profile" className="settings-tab active">
          {t.profile}
        </Link>
        <Link to="/app/settings/privacy" className="settings-tab">
          {t.privacySecurity}
        </Link>
        <Link to="/app/settings/preferences" className="settings-tab">
          {t.readingPreferences}
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: 20 }}>
        <div className="card">
          <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>{t.profileInformation}</h3>

          {savedNotice && <div className="alert alert-success">{t.profileSaved}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="profName">
                {t.fullName}
              </label>
              <input
                id="profName"
                type="text"
                className="form-input"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="profEmail">
                {t.emailAddress}
              </label>
              <input
                id="profEmail"
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div style={{ marginTop: 6 }}>
                <span className="badge badge-active">{t.verifiedEmail}</span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary">
              {t.saveChanges}
            </button>
          </form>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.96rem', marginBottom: 12 }}>{t.accountOverview}</h3>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            <div>
              Role: <strong>{user?.role || 'Reader'}</strong>
            </div>
            <div>
              Status: <strong>Active</strong>
            </div>
            <div>
              Workspace: <strong>Personal Feed &amp; Tags</strong>
            </div>
          </div>
        </div>
      </div>
    </WorkspaceLayout>
  );
}
