import React, { createContext, useContext, useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';
import apiServerClient from '@/lib/apiServerClient';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

/**
 * Posts JSON to the Express API and returns the parsed body.
 * Throws an Error with a human-readable message on non-2xx so the UI
 * layer can surface it directly via toast.error(err.message).
 */
async function postJSON(path, body) {
  const res = await apiServerClient.fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // empty/non-JSON body
  }

  if (!res.ok) {
    const msg = data?.error || `Request failed with status ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data ?? {};
}

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authType, setAuthType] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);

  // Track the email used to request the current OTP so the verify call
  // can pair it with the code without making the UI pass it around.
  const [pendingEmail, setPendingEmail] = useState(null);

  useEffect(() => {
    if (pb.authStore.isValid) {
      setCurrentUser(pb.authStore.model);
      setIsAuthenticated(true);
      setAuthType(pb.authStore.model?.authentication_type || 'OTP');
    }
    setInitialLoading(false);
  }, []);

  /**
   * Requests a 4-digit OTP for the given email via the Express API.
   * The API does not reveal whether the email is registered — the same
   * response is returned in both cases. Throws on transport/validation
   * errors with the server-provided message.
   */
  const requestOTP = async (email) => {
    const trimmed = String(email).trim().toLowerCase();
    const result = await postJSON('/auth/request-otp', { email: trimmed });
    setPendingEmail(trimmed);
    return result;
  };

  /**
   * Verifies the 4-digit code. On success the returned PocketBase token
   * is loaded into pb.authStore so every subsequent pb.* call is
   * authenticated as the user. Returns the auth data { token, record }.
   *
   * `emailOverride` is accepted for callers that prefer to pass the email
   * explicitly (e.g. on page refresh). Falls back to the email captured
   * during requestOTP.
   */
  const authWithOTP = async (code, emailOverride) => {
    const email = (emailOverride ?? pendingEmail);
    if (!email) {
      throw new Error('No email associated with this verification. Please request a new code.');
    }

    const authData = await postJSON('/auth/verify-otp', {
      email: String(email).trim().toLowerCase(),
      code: String(code),
    });

    // Load into the PocketBase SDK's authStore so subsequent pb.collection(...)
    // calls are authenticated as this user.
    pb.authStore.save(authData.token, authData.record);

    setCurrentUser(authData.record);
    setIsAuthenticated(true);
    setAuthType('OTP');
    setPendingEmail(null);

    return authData;
  };

  const loginWithGoogle = (authData) => {
    setCurrentUser(authData.record);
    setIsAuthenticated(true);
    setAuthType('Google');

    pb.collection('users').update(authData.record.id, {
      authentication_type: 'Google'
    }, { $autoCancel: false }).catch(err => console.error('Failed to update auth type:', err));
  };

  const loginAsGuest = () => {
    const guestUser = {
      id: 'guest_' + Date.now(),
      name: 'Guest User',
      email: 'guest@healthx.com',
      authentication_type: 'Guest'
    };
    setCurrentUser(guestUser);
    setIsAuthenticated(true);
    setAuthType('Guest');
  };

  const logout = () => {
    pb.authStore.clear();
    setCurrentUser(null);
    setIsAuthenticated(false);
    setAuthType(null);
    setPendingEmail(null);
  };

  const value = {
    currentUser,
    isAuthenticated,
    authType,
    pendingEmail,
    requestOTP,
    authWithOTP,
    loginWithGoogle,
    loginAsGuest,
    logout,
    initialLoading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
