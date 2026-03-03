/**
 * useSignup Hook
 * Handles signup logic - data fetching, loading state, error handling
 * Components should NOT contain this logic directly
 */
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import * as authService from '../services/authService';
import { handleError } from '../utils/errorHandler';

export const useSignup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = useCallback(async (data) => {
    setIsLoading(true);
    try {
      await authService.register({
        fullName: data.fullName,
        email: data.email,
        mobileNumber: data.mobile,
        password: data.password,
      });

      toast.success('Account created successfully! Redirecting to login...');

      setTimeout(() => {
        navigate('/login');
      }, 1500);

      return { success: true };
    } catch (error) {
      handleError(error);
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  }, [navigate]);

  return {
    handleSignup,
    isLoading,
  };
};

export default useSignup;

