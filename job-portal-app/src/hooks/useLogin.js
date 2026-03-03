/**
 * useLogin Hook
 * Handles login logic - data fetching, loading state, error handling
 * Components should NOT contain this logic directly
 */
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import * as authService from '../services/authService';
import { handleError } from '../utils/errorHandler';

export const useLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = useCallback(async (data) => {
    setIsLoading(true);
    try {
      const { user, token } = await authService.login(data.email, data.password);

      login(user, token);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(authService.getRedirectPath(user.role));

      return { success: true, user };
    } catch (error) {
      handleError(error);
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  }, [login, navigate]);

  return {
    handleLogin,
    isLoading,
  };
};

export default useLogin;

