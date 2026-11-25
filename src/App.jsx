import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FeedProvider } from './context/FeedContext';

import LandingPage from './pages/LandingPage';
import SignUpPage from './pages/auth/SignUpPage';
import VerifyEmailPage from './pages/auth/VerifyEmailPage';
import SignInPage from './pages/auth/SignInPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import OnboardingCompletePage from './pages/auth/OnboardingCompletePage';

import FeedPage from './pages/app/FeedPage';
import SearchArticlesPage from './pages/app/SearchArticlesPage';
import SourcesPage from './pages/app/SourcesPage';
import AddSourcePage from './pages/app/AddSourcePage';
import SourceHealthPage from './pages/app/SourceHealthPage';
import SavedArticlesPage from './pages/app/SavedArticlesPage';
import ArticlePreviewPage from './pages/app/ArticlePreviewPage';
import TagsOverviewPage from './pages/app/TagsOverviewPage';
import CreateTagPage from './pages/app/CreateTagPage';
import TagCollectionPage from './pages/app/TagCollectionPage';
import ProfileSettingsPage from './pages/app/ProfileSettingsPage';
import PrivacySettingsPage from './pages/app/PrivacySettingsPage';
import PreferencesSettingsPage from './pages/app/PreferencesSettingsPage';
import FeedActivityPage from './pages/app/FeedActivityPage';

import AdminHostsPage from './pages/admin/AdminHostsPage';
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import AdminFailuresPage from './pages/admin/AdminFailuresPage';
import AdminLogsPage from './pages/admin/AdminLogsPage';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== 'Admin') return <Navigate to="/app/feed" replace />;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <FeedProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Landing & Auth Flow (Screens 1 - 7) */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
            <Route path="/login" element={<SignInPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/welcome" element={<OnboardingCompletePage />} />

            {/* Authenticated Reader Workspace (Screens 8 - 24) */}
            <Route
              path="/app/feed"
              element={
                <ProtectedRoute>
                  <FeedPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/search"
              element={
                <ProtectedRoute>
                  <SearchArticlesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/sources"
              element={
                <ProtectedRoute>
                  <SourcesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/sources/add"
              element={
                <ProtectedRoute>
                  <AddSourcePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/sources/:sourceId"
              element={
                <ProtectedRoute>
                  <SourceHealthPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/saved"
              element={
                <ProtectedRoute>
                  <SavedArticlesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/article/:articleId"
              element={
                <ProtectedRoute>
                  <ArticlePreviewPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/tags"
              element={
                <ProtectedRoute>
                  <TagsOverviewPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/tags/new"
              element={
                <ProtectedRoute>
                  <CreateTagPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/tags/:tagId"
              element={
                <ProtectedRoute>
                  <TagCollectionPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/settings/profile"
              element={
                <ProtectedRoute>
                  <ProfileSettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/settings/privacy"
              element={
                <ProtectedRoute>
                  <PrivacySettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/settings/preferences"
              element={
                <ProtectedRoute>
                  <PreferencesSettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app/activity"
              element={
                <ProtectedRoute>
                  <FeedActivityPage />
                </ProtectedRoute>
              }
            />

            {/* Host Management & Admin Screens (Screens 25 - 26) */}
            <Route
              path="/admin/hosts"
              element={
                <AdminRoute>
                  <AdminHostsPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/overview"
              element={
                <AdminRoute>
                  <AdminOverviewPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/failures"
              element={
                <AdminRoute>
                  <AdminFailuresPage />
                </AdminRoute>
              }
            />
            <Route
              path="/admin/logs"
              element={
                <AdminRoute>
                  <AdminLogsPage />
                </AdminRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </FeedProvider>
    </AuthProvider>
  );
}
