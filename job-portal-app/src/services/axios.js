import axios from 'axios';
import toast from 'react-hot-toast';

/**
 * Axios instance configuration
 * - Base URL from environment variable only (no hardcoded values)
 * - Request interceptor for auth token
 * - Response interceptor for global error handling and auto-logout on 401
 */

// Validate that API URL is configured
const API_BASE_URL = import.meta.env.VITE_API_URL;
if (!API_BASE_URL) {
  console.warn('[Axios] VITE_API_URL is not set. Using default: http://localhost:8083/api');
}

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL || 'http://localhost:8083/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
});

// Request interceptor - Automatically attach Bearer token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Global error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle no response (network error)
    if (!error.response) {
      if (error.request) {
        toast.error('Network error. Please check your connection.');
      } else {
        toast.error('An unexpected error occurred.');
      }
      return Promise.reject(error);
    }

    const { status, data } = error.response;

    // Handle specific HTTP status codes
    switch (status) {
      case 401:
        // Auto-logout on unauthorized
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        toast.error('Session expired. Please login again.');
        break;
      case 403:
        toast.error(data?.message || 'You do not have permission to perform this action.');
        break;
      case 404:
        toast.error(data?.message || 'Resource not found.');
        break;
      case 409:
        toast.error(data?.message || 'Resource already exists.');
        break;
      case 500:
        toast.error('Server error. Please try again later.');
        break;
      default:
        // Don't show toast for validation errors (400) - let components handle them
        if (status !== 400) {
          toast.error(data?.message || 'An error occurred.');
        }
    }

    return Promise.reject(error);
  }
);

export default api;
