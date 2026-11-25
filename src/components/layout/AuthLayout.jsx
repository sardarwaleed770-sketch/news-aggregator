import React from 'react';
import { Link } from 'react-router-dom';

export default function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <aside className="auth-left-panel">
        <div>
          <Link to="/" className="brand-mark" style={{ color: '#FFFFFF' }}>
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 11,
                backgroundColor: '#0E7C86',
                color: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '1.1rem'
              }}
            >
              N
            </span>
          </Link>

          <div className="auth-left-copy">
            <h1>
              Your reading.
              <br />
              <span style={{ color: '#7CE0D3' }}>Organized.</span>
            </h1>
            <p>
              Follow public feeds, save useful articles and find them again with ease.
            </p>
          </div>
        </div>

        <div className="auth-left-pills">
          <span className="auth-left-pill">ONE PERSONAL FEED</span>
          <span className="auth-left-pill">PRIVATE SAVED ARTICLES</span>
        </div>
      </aside>

      <main className="auth-right-panel">{children}</main>
    </div>
  );
}
