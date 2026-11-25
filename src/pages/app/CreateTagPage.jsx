import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import WorkspaceLayout from '../../components/layout/WorkspaceLayout';
import { useFeed } from '../../context/FeedContext';

export default function CreateTagPage() {
  const { createTag, t } = useFeed();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const res = createTag(name);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/app/tags');
  };

  return (
    <WorkspaceLayout title="Create tag">
      <div className="page-header">
        <div>
          <h1 className="page-title">{t.createPrivateTagTitle}</h1>
          <p className="page-subtitle">{t.createPrivateTagSub}</p>
        </div>
      </div>

      <div className="card" style={{ maxWidth: 520 }}>
        <h3 style={{ fontSize: '1rem', marginBottom: 14 }}>{t.tagDetails}</h3>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="tagName">
              {t.tagName}
            </label>
            <input
              id="tagName"
              type="text"
              className="form-input"
              placeholder="e.g. Research, Architecture, Climate"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <span className="form-hint">Private tags are visible only to your reader account.</span>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="btn btn-primary">
              Create tag
            </button>
            <Link to="/app/tags" className="btn btn-secondary">
              {t.cancel}
            </Link>
          </div>
        </form>
      </div>
    </WorkspaceLayout>
  );
}
