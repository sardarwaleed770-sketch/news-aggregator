import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, AlertTriangle } from 'lucide-react';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';
import { useAuth } from '../../context/AuthContext';

export default function PrivacySettingsPage() {
  const { privacy, updatePrivacy, sources, articles, tags, prefs, t } = useFeed();
  const { user, deleteAccount } = useAuth();
  const navigate = useNavigate();

  const [exportRequested, setExportRequested] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const toggleKey = (key) => {
    updatePrivacy({ ...privacy, [key]: !privacy[key] });
  };

  const handleExportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      account: {
        fullName: user?.fullName,
        email: user?.email,
        role: user?.role
      },
      preferences: prefs,
      privacySettings: privacy,
      subscribedSources: sources.map(({ id, name, url, format, status }) => ({
        id,
        name,
        url,
        format,
        status
      })),
      savedArticles: articles
        .filter((a) => a.saved)
        .map(({ id, title, sourceName, url, publishedAt, tagIds }) => ({
          id,
          title,
          sourceName,
          url,
          publishedAt,
          tagIds
        })),
      privateTags: tags
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `newsaggregator-export-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportRequested(true);
  };

  const handleDeleteAccount = () => {
    deleteAccount();
    navigate('/');
  };

  return (
    <WorkspaceLayout title={t.privacyTitle}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.privacyTitle}</h1>
          <p className="page-subtitle">{t.privacySubtitle}</p>
        </div>
      </div>

      <div className="settings-tabs">
        <Link to="/app/settings/profile" className="settings-tab">
          {t.profile}
        </Link>
        <Link to="/app/settings/privacy" className="settings-tab active">
          {t.privacySecurity}
        </Link>
        <Link to="/app/settings/preferences" className="settings-tab">
          {t.readingPreferences}
        </Link>
      </div>

      <div className="card" style={{ maxWidth: 740, marginBottom: 20 }}>
        <div className="toggle-row">
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{t.privateCollections}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t.privateCollectionsDesc}
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle private collections"
            className={`switch-pill ${privacy.privateCollections ? 'on' : ''}`}
            onClick={() => toggleKey('privateCollections')}
          />
        </div>

        <div className="toggle-row">
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{t.sessionProtection}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t.sessionProtectionDesc}
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle session protection"
            className={`switch-pill ${privacy.sessionTimeout ? 'on' : ''}`}
            onClick={() => toggleKey('sessionTimeout')}
          />
        </div>

        <div className="toggle-row">
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{t.xmlSanitization}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t.xmlSanitizationDesc}
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle defensive XML sanitization"
            className={`switch-pill ${privacy.safeXmlParsing ? 'on' : ''}`}
            onClick={() => toggleKey('safeXmlParsing')}
          />
        </div>

        <div className="toggle-row">
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{t.minimalDiagnostics}</div>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
              {t.minimalDiagnosticsDesc}
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle minimal diagnostics"
            className={`switch-pill ${privacy.minimalTelemetry ? 'on' : ''}`}
            onClick={() => toggleKey('minimalTelemetry')}
          />
        </div>

        <div style={{ marginTop: 20 }}>
          {exportRequested && <div className="alert alert-success">{t.exportReady}</div>}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleExportData}
          >
            {t.exportDataBtn}
          </button>
        </div>
      </div>

      {/* Account Deletion Card (Matches Figma Privacy & Account Deletion section) */}
      <div
        className="card"
        style={{
          maxWidth: 740,
          borderColor: '#FECACA',
          backgroundColor: '#FFFDFD'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap'
          }}
        >
          <div style={{ maxWidth: 480 }}>
            <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--red-badge)' }}>
              Delete account
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              Permanently remove your reader account, source subscriptions, saved articles, and
              private topic tags. This action cannot be undone.
            </p>
          </div>

          {!confirmDelete ? (
            <button
              type="button"
              className="btn btn-danger-outline btn-sm"
              onClick={() => setConfirmDelete(true)}
            >
              <Trash2 size={14} />
              <span>Delete account</span>
            </button>
          ) : (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-sm"
                style={{ backgroundColor: 'var(--red-badge)', color: '#fff' }}
                onClick={handleDeleteAccount}
              >
                <AlertTriangle size={14} />
                <span>Confirm permanent deletion</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setConfirmDelete(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </WorkspaceLayout>
  );
}
