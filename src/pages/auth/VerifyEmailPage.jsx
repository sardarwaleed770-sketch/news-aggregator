import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';

export default function VerifyEmailPage() {
  const { user, verifyEmail } = useAuth();
  const navigate = useNavigate();
  const [resent, setResent] = useState(false);

  const handleConfirm = () => {
    verifyEmail();
    navigate('/welcome');
  };

  return (
    <AuthLayout>
      <div className="auth-card" style={{ textAlign: 'center' }}>
        <div className="auth-center-icon">
          <MailCheck size={26} />
        </div>

        <h2 className="auth-card-title">Check your inbox</h2>
        <p className="auth-card-subtitle">
          We sent a verification link to{' '}
          <strong>{user?.email || 'user@example.com'}</strong>.
        </p>

        {resent && (
          <div className="alert alert-success" style={{ textAlign: 'left' }}>
            A fresh verification link has been dispatched to your inbox.
          </div>
        )}

        <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
          Verify your email to unlock source subscriptions and private tags.
        </p>

        <button type="button" onClick={handleConfirm} className="btn btn-primary btn-full">
          I have verified my email
        </button>

        <div className="auth-footer-links">
          Didn&apos;t receive it?{' '}
          <button
            type="button"
            className="auth-link"
            onClick={() => setResent(true)}
            style={{ background: 'none', border: 'none' }}
          >
            Resend email
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}
