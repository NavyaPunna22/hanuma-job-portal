/**
 * useSubmitApplication Hook
 * Handles job application submission - data fetching, loading state, error handling
 * Components should NOT contain this logic directly
 */
import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { submitApplication, ValidationError } from '../services/applicationService';
import { handleError } from '../utils/errorHandler';

export const useSubmitApplication = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(async (formData, resumeFile, roleOptions) => {
    setIsLoading(true);
    try {
      const result = await submitApplication(formData, resumeFile, roleOptions);
      toast.success('Application submitted successfully!');
      return { success: true, data: result };
    } catch (error) {
      if (error instanceof ValidationError) {
        toast.error(error.message);
      } else {
        handleError(error);
      }
      return { success: false, error };
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    handleSubmit,
    isLoading,
  };
};

export default useSubmitApplication;
