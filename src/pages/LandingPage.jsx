import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { user } = useAuth();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="landing-page">
      {/* Top Navbar */}
      <header className="landing-nav">
        <Link to="/" className="brand-mark">
          <span className="brand-icon">N</span>
          <span>NewsAggregator</span>
        </Link>

        <nav className="landing-nav-links" aria-label="Landing navigation">
          <a href="#features" onClick={(e) => scrollToSection(e, 'features')}>
            Features
          </a>
          <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')}>
            How it works
          </a>
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')}>
            About
          </a>
        </nav>

        <div className="landing-nav-actions">
          <Link to="/login" className="btn btn-ghost">
            Sign in
          </Link>
          <Link to={user ? '/app/feed' : '/signup'} className="btn btn-primary">
            {user ? 'Open My Feed' : 'Get started'}
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="landing-hero" id="features">
        <div>
          <h1 className="hero-title">
            All your reading,
            <br />
            in one calm place.
          </h1>
          <p className="hero-subtitle">
            Follow supported RSS and Atom sources, browse one combined chronological feed,
            and organize saved articles with private tags.
          </p>

          <div className="hero-cta-row">
            <Link to="/signup" className="btn btn-primary">
              Create free account
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Sign in to workspace
            </Link>
          </div>
        </div>

        {/* Right Preview Mockup Card */}
        <div className="hero-preview-shell">
          <div className="hero-preview-card">
            <div className="hero-preview-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="hero-preview-item">
              <div className="source-thumb teal" style={{ width: 38, height: 38 }}>
                TT
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--teal-600)' }}>
                  TECH TODAY
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  The future of human energy
                </div>
              </div>
            </div>

            <div className="hero-preview-item">
              <div className="source-thumb purple" style={{ width: 38, height: 38 }}>
                SW
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--purple-badge)' }}>
                  SCIENCE WEEKLY
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  What drives bio-developments
                </div>
              </div>
            </div>

            <div className="hero-preview-item">
              <div className="source-thumb blue" style={{ width: 38, height: 38 }}>
                DN
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--blue-badge)' }}>
                  DESIGN NOTES
                </div>
                <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                  Building purposeful digital workspaces
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Cards (How it works) */}
      <section className="landing-steps" id="how-it-works">
        <div className="step-card">
          <div className="step-title">01 Follow sources</div>
          <p className="step-desc">
            Add supported public RSS 2.0 and Atom 1.0 feeds from verified HTTPS publishers.
          </p>
        </div>

        <div className="step-card">
          <div className="step-title">02 Scan articles</div>
          <p className="step-desc">
            Read normalized headlines, publisher excerpts, and metadata in one unified feed.
          </p>
        </div>

        <div className="step-card">
          <div className="step-title">03 Organize topics</div>
          <p className="step-desc">
            Save key articles and group them into private, user-owned topic collections.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        style={{
          maxWidth: 1200,
          width: '100%',
          margin: '0 auto 64px',
          padding: '0 28px'
        }}
      >
        <div
          className="card"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 24,
            flexWrap: 'wrap'
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <div
              style={{
                fontSize: '0.76rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: 'var(--teal-600)',
                marginBottom: 6
              }}
            >
              About NewsAggregator
            </div>
            <h2 style={{ fontSize: '1.25rem', color: 'var(--navy-900)', marginBottom: 6 }}>
              Calm, private, reader-first news aggregation
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Built for focused reading without algorithmic noise. Subscribe to up to 50 public
              RSS 2.0 and Atom 1.0 sources, save key stories, and organize them under private tags.
            </p>
          </div>
          <Link to="/signup" className="btn btn-primary">
            Start reading free
          </Link>
        </div>
      </section>
    </div>
  );
}
