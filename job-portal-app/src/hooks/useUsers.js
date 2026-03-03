/**
 * useUsers Hook
 * Handles fetching users - data fetching, loading state, error handling
 * Components should NOT contain this logic directly
 */
import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as adminService from '../services/adminService';
import { handleError } from '../utils/errorHandler';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await adminService.fetchUsers();
      setUsers(data);
      if (data.length > 0) {
        toast.success(`Loaded ${data.length} users`);
      }
      return { success: true, data };
    } catch (err) {
      setError(err.message || 'Failed to load users');
      handleError(err);
      setUsers([]);
      return { success: false, error: err };
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    isLoading,
    error,
    refetch: fetchUsers,
  };
};

export default useUsers;

