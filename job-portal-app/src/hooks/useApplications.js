/**
 * useApplications Hook
 * Handles fetching applications - data fetching, loading state, error handling
 * Components should NOT contain this logic directly
 */
import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as adminService from '../services/adminService';
import { handleError } from '../utils/errorHandler';

export const useApplications = () => {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchApplications = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await adminService.fetchApplications();
      setApplications(data);
      if (data.length > 0) {
        toast.success(`Loaded ${data.length} applications`);
      }
      return { success: true, data };
    } catch (err) {
      setError(err.message || 'Failed to load applications');
      handleError(err);
      setApplications([]);
      return { success: false, error: err };
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  return {
    applications,
    isLoading,
    error,
    refetch: fetchApplications,
  };
};

export default useApplications;

