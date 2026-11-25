import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';

export default function ResetPasswordPage() {
  const { pendingEmail, resetPassword } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    const res = resetPassword({ email: pendingEmail || 'user@example.com', newPassword: password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate('/login');
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2 className="auth-card-title">Choose a new password</h2>
        <p className="auth-card-subtitle">Create a new password for your account.</p>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="newPass">
              New password
            </label>
            <input
              id="newPass"
              type="password"
              className="form-input"
              placeholder="Enter new password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="confirmPass">
              Confirm password
            </label>
            <input
              id="confirmPass"
              type="password"
              className="form-input"
              placeholder="Repeat new password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: 8 }}>
            Save new password
          </button>
        </form>
      </div>
    </AuthLayout>
  );
}
