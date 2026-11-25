import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { DataStore } from '../../services/storageService';

export default function ForgotPasswordPage() {
  const { setPendingEmail } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const users = DataStore.getUsers();
    const normalized = email.trim().toLowerCase();
    const exists = users.some((u) => u.email.toLowerCase() === normalized);
    if (!exists) {
      setError('No account found with that email address.');
      return;
    }
    setPendingEmail(normalized);
    navigate('/reset-password');
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2 className="auth-card-title">Reset your password</h2>
        <p className="auth-card-subtitle">
          Enter your account email and we&apos;ll send a reset link.
        </p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="resetEmail">
              Email address
            </label>
            <input
              id="resetEmail"
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>
            Send reset link
          </button>
        </form>

        <div className="auth-footer-links">
          <Link to="/login">Back to sign in</Link>
        </div>
      </div>
    </AuthLayout>
  );
}
