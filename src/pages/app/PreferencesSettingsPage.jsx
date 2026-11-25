import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

export default function PreferencesSettingsPage() {
  const { prefs, updatePreferences, t } = useFeed();
  const [form, setForm] = useState({
    feedOrder: prefs.feedOrder || 'newest',
    defaultFilter: prefs.defaultFilter || 'all',
    density: prefs.density || 'comfortable',
    fontSize: prefs.fontSize || 'medium',
    language: prefs.language || 'English'
  });
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updatePreferences(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <WorkspaceLayout title={t.readingPreferences}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.readingPreferences}</h1>
          <p className="page-subtitle">{t.readingPrefsSubtitle}</p>
        </div>
      </div>

      <div className="settings-tabs">
        <Link to="/app/settings/profile" className="settings-tab">
          {t.profile}
        </Link>
        <Link to="/app/settings/privacy" className="settings-tab">
          {t.privacySecurity}
        </Link>
        <Link to="/app/settings/preferences" className="settings-tab active">
          {t.readingPreferences}
        </Link>
      </div>

      <div className="card" style={{ maxWidth: 640 }}>
        <h3 style={{ fontSize: '1rem', marginBottom: 16 }}>{t.displayPreferences}</h3>

        {saved && <div className="alert alert-success">{t.preferencesApplied}</div>}

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label" htmlFor="feedOrderSel">
              Default feed order
            </label>
            <select
              id="feedOrderSel"
              className="form-select"
              value={form.feedOrder}
              onChange={(e) => setForm({ ...form, feedOrder: e.target.value })}
            >
              <option value="newest">Chronological (Newest first)</option>
              <option value="oldest">Oldest first</option>
              <option value="source">Grouped by source</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="filterSel">
              Default source filter
            </label>
            <select
              id="filterSel"
              className="form-select"
              value={form.defaultFilter}
              onChange={(e) => setForm({ ...form, defaultFilter: e.target.value })}
            >
              <option value="all">{t.allFollowedSources}</option>
              <option value="saved">{t.savedItemsFirst}</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="densitySel">
              Article density
            </label>
            <select
              id="densitySel"
              className="form-select"
              value={form.density}
              onChange={(e) => setForm({ ...form, density: e.target.value })}
            >
              <option value="comfortable">Comfortable (2-line excerpt &amp; spacious padding)</option>
              <option value="compact">Compact (Headline-focused list)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="fontSizeSel">
              {t.defaultFontSize}
            </label>
            <select
              id="fontSizeSel"
              className="form-select"
              value={form.fontSize}
              onChange={(e) => setForm({ ...form, fontSize: e.target.value })}
            >
              <option value="small">Compact (14px)</option>
              <option value="medium">Medium (15px)</option>
              <option value="large">Large (17px)</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="langSel">
              {t.interfaceLanguage}
            </label>
            <select
              id="langSel"
              className="form-select"
              value={form.language}
              onChange={(e) => setForm({ ...form, language: e.target.value })}
            >
              <option value="English">English</option>
              <option value="Arabic">Arabic (العربية)</option>
              <option value="French">French (Français)</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary">
            {t.savePreferences}
          </button>
        </form>
      </div>
    </WorkspaceLayout>
  );
}
