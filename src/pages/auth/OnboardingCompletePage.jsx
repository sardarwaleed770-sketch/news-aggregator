import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';

export default function OnboardingCompletePage() {
  const { user, completeOnboarding } = useAuth();
  const navigate = useNavigate();

  const firstName = (user?.fullName || 'Waleed').split(' ')[0];

  const handleGoToFeed = () => {
    completeOnboarding();
    navigate('/app/feed');
  };

  return (
    <AuthLayout>
      <div className="auth-card" style={{ textAlign: 'center', maxWidth: 480 }}>
        <h2 className="auth-card-title" style={{ fontSize: '1.65rem' }}>
          You&apos;re all set, {firstName}!
        </h2>
        <p className="auth-card-subtitle">Your NewsAggregator workspace is ready.</p>

        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: 24,
            backgroundColor: '#E6F4EC',
            color: '#132A3E',
            fontSize: '2.1rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '28px auto'
          }}
        >
          3
        </div>

        <p
          style={{
            fontSize: '0.88rem',
            fontWeight: 700,
            color: 'var(--navy-900)',
            marginBottom: 22
          }}
        >
          Start by following one supported public RSS or Atom source.
        </p>

        <button
          type="button"
          onClick={handleGoToFeed}
          className="btn btn-primary btn-full"
          style={{ borderRadius: 'var(--radius-sm)', padding: '13px 20px' }}
        >
          Go to My Feed
        </button>
      </div>
    </AuthLayout>
  );
}
