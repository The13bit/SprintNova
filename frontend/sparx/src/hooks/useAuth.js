import { useState, useEffect, useCallback } from 'react';
import {
  signUp,
  signIn,
  signOut,
  getCurrentUser,
  onAuthStateChange,
} from '../lib/api/authApi';

/**
 * Hook for managing authentication
 * @returns {object} - Auth state and functions
 */
export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.error('Failed to initialize auth:', err);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();

    // Subscribe to auth state changes
    const unsubscribe = onAuthStateChange((event, session) => {
      if (session?.user) {
        setUser(session.user);
      } else {
        setUser(null);
      }
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const handleSignUp = useCallback(async (email, password, userData) => {
    try {
      setError(null);
      setIsLoading(true);
      const result = await signUp(email, password, userData);

      if (!result.success) {
        throw new Error(result.error);
      }

      setUser(result.user);
      return result;
    } catch (err) {
      const message = err.message || 'Failed to sign up';
      setError(message);
      return {
        success: false,
        error: message,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSignIn = useCallback(async (email, password) => {
    try {
      setError(null);
      setIsLoading(true);
      const result = await signIn(email, password);

      if (!result.success) {
        throw new Error(result.error);
      }

      setUser(result.user);
      return result;
    } catch (err) {
      const message = err.message || 'Failed to sign in';
      setError(message);
      return {
        success: false,
        error: message,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);
      const result = await signOut();

      if (!result.success) {
        throw new Error(result.error);
      }

      setUser(null);
      return result;
    } catch (err) {
      const message = err.message || 'Failed to sign out';
      setError(message);
      return {
        success: false,
        error: message,
      };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    user,
    isLoading,
    error,
    isAuthenticated: !!user,
    signUp: handleSignUp,
    signIn: handleSignIn,
    signOut: handleSignOut,
    clearError,
  };
};
