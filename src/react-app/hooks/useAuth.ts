import { useState, useEffect, useCallback } from 'react';

export function useAuth() {
  const [user, setUser] = useState(null);
  const [isPending, setIsPending] = useState(false);

  // Simulate fetching the OAuth URL from the backend
  const getOAuthUrl = useCallback(async () => {
    try {
      const response = await fetch('/api/auth/google/url');
      if (!response.ok) {
        throw new Error('Failed to fetch OAuth URL');
      }
      const { url } = await response.json();
      return url;
    } catch (error) {
      console.error('Error fetching OAuth URL:', error);
      throw error;
    }
  }, []);

  const redirectToLogin = useCallback(async () => {
    setIsPending(true);
    try {
      const url = await getOAuthUrl();
      window.location.href = url; // Redirect to Google OAuth
    } catch (error) {
      alert('Failed to start Google sign-in. Please try again.');
    } finally {
      setIsPending(false);
    }
  }, [getOAuthUrl]);

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
    } catch (error) {
      console.error('Error during logout:', error);
    }
  }, []);

  useEffect(() => {
    // Simulate checking if the user is already logged in
    const fetchUser = async () => {
      try {
        const response = await fetch('/api/users/me');
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
      }
    };

    fetchUser();
  }, []);

  return {
    user,
    isPending,
    redirectToLogin,
    logout,
  };
}