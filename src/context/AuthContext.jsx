import React, { createContext, useContext, useEffect, useState } from 'react';
import { DataStore, initializeStore } from '../services/storageService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [pendingEmail, setPendingEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initializeStore();
    const session = DataStore.getSession();
    if (session) {
      setUser(session);
    }
    setLoading(false);
  }, []);

  const signUp = ({ fullName, email, password }) => {
    const users = DataStore.getUsers();
    const normalizedEmail = email.trim().toLowerCase();

    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email address already exists.' };
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      verified: false,
      onboardingComplete: false,
      role: 'Reader'
    };

    DataStore.saveUsers([...users, newUser]);
    setPendingEmail(normalizedEmail);
    DataStore.addEvent(`New reader registered: ${normalizedEmail}`);
    return { ok: true, user: newUser };
  };

  const verifyEmail = (emailToVerify) => {
    const targetEmail = (emailToVerify || pendingEmail).toLowerCase();
    const users = DataStore.getUsers();
    const idx = users.findIndex((u) => u.email.toLowerCase() === targetEmail);
    if (idx === -1) return { ok: false, error: 'Account not found.' };

    users[idx] = { ...users[idx], verified: true };
    DataStore.saveUsers(users);
    DataStore.saveSession(users[idx]);
    setUser(users[idx]);
    return { ok: true };
  };

  const completeOnboarding = () => {
    if (!user) return;
    const users = DataStore.getUsers();
    const updated = users.map((u) =>
      u.id === user.id ? { ...u, onboardingComplete: true } : u
    );
    const current = { ...user, onboardingComplete: true };
    DataStore.saveUsers(updated);
    DataStore.saveSession(current);
    setUser(current);
  };

  const signIn = ({ email, password }) => {
    const users = DataStore.getUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const match = users.find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!match) {
      return { ok: false, error: 'Invalid email address or password.' };
    }

    DataStore.saveSession(match);
    setUser(match);
    return { ok: true, user: match };
  };

  const resetPassword = ({ email, newPassword }) => {
    const users = DataStore.getUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const idx = users.findIndex((u) => u.email.toLowerCase() === normalizedEmail);
    if (idx === -1) {
      return { ok: false, error: 'No account found with that email address.' };
    }
    users[idx] = { ...users[idx], password: newPassword };
    DataStore.saveUsers(users);
    return { ok: true };
  };

  const updateProfile = ({ fullName, email }) => {
    if (!user) return { ok: false };
    const users = DataStore.getUsers();
    const updatedUser = {
      ...user,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase()
    };
    const nextUsers = users.map((u) => (u.id === user.id ? updatedUser : u));
    DataStore.saveUsers(nextUsers);
    DataStore.saveSession(updatedUser);
    setUser(updatedUser);
    return { ok: true };
  };

  const signOut = () => {
    DataStore.clearSession();
    setUser(null);
  };

  const deleteAccount = () => {
    if (!user) return;
    const users = DataStore.getUsers().filter((u) => u.id !== user.id);
    DataStore.saveUsers(users);
    DataStore.clearSession();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        pendingEmail,
        setPendingEmail,
        signUp,
        verifyEmail,
        completeOnboarding,
        signIn,
        resetPassword,
        updateProfile,
        signOut,
        deleteAccount
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
