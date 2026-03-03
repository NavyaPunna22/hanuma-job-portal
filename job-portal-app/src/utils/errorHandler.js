/**
 * Global Error Handler for Frontend
 * Centralizes all error handling logic.
 * Components should use this to handle errors consistently.
 */

import toast from 'react-hot-toast';

/**
 * Error types
 */
export const ErrorType = {
  VALIDATION: 'VALIDATION',
  AUTHENTICATION: 'AUTHENTICATION',
  AUTHORIZATION: 'AUTHORIZATION',
  NETWORK: 'NETWORK',
  SERVER: 'SERVER',
  UNKNOWN: 'UNKNOWN'
};

/**
 * Determine error type from error object
 * @param {Error} error - The error object
 * @returns {string} Error type
 */
const getErrorType = (error) => {
  if (error.name === 'ValidationError') {
    return ErrorType.VALIDATION;
  }
  if (error.name === 'AuthError') {
    return ErrorType.AUTHENTICATION;
  }
  if (!error.response) {
    return ErrorType.NETWORK;
  }

  const status = error.response?.status;
  if (status === 400) return ErrorType.VALIDATION;
  if (status === 401) return ErrorType.AUTHENTICATION;
  if (status === 403) return ErrorType.AUTHORIZATION;
  if (status >= 500) return ErrorType.SERVER;

  return ErrorType.UNKNOWN;
};

/**
 * Extract error message from error object
 * @param {Error} error - The error object
 * @returns {string} User-friendly error message
 */
const extractErrorMessage = (error) => {
  // Custom error classes
  if (error.name === 'ValidationError' || error.name === 'AuthError') {
    return error.message;
  }

  // API errors
  if (error.response?.data?.message) {
    return error.response.data.message;
  }

  // Network errors
  if (!error.response && error.request) {
    return 'Cannot connect to server. Please check your internet connection.';
  }

  // Generic messages by status
  const status = error.response?.status;
  switch (status) {
    case 400:
      return 'Invalid request. Please check your input.';
    case 401:
      return 'Please login to continue.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'The requested resource was not found.';
    case 500:
      return 'Server error. Please try again later.';
    default:
      return error.message || 'An unexpected error occurred.';
  }
};

/**
 * Extract validation errors from backend response
 * @param {Error} error - The error object
 * @returns {Object|null} Field-level errors or null
 */
const extractValidationErrors = (error) => {
  if (error.response?.status === 400 && error.response?.data?.data) {
    return error.response.data.data;
  }
  return null;
};

/**
 * Handle error and show appropriate toast notification
 * @param {Error} error - The error object
 * @param {Object} options - Options for error handling
 * @param {boolean} options.showToast - Whether to show toast notification (default: true)
 * @param {Function} options.onValidationError - Callback for validation errors
 * @param {Function} options.onAuthError - Callback for auth errors
 * @returns {Object} Processed error info
 */
export const handleError = (error, options = {}) => {
  const {
    showToast = true,
    onValidationError = null,
    onAuthError = null
  } = options;

  const errorType = getErrorType(error);
  const message = extractErrorMessage(error);
  const validationErrors = extractValidationErrors(error);

  console.error(`[ErrorHandler] ${errorType}:`, message, error);

  // Handle specific error types
  if (errorType === ErrorType.VALIDATION && validationErrors && onValidationError) {
    onValidationError(validationErrors);
  }

  if (errorType === ErrorType.AUTHENTICATION && onAuthError) {
    onAuthError(error);
  }

  // Show toast notification
  if (showToast) {
    if (validationErrors) {
      // Show each validation error
      Object.entries(validationErrors).forEach(([field, msg]) => {
        toast.error(`${field}: ${msg}`);
      });
    } else {
      toast.error(message);
    }
  }

  return {
    type: errorType,
    message,
    validationErrors,
    originalError: error
  };
};

/**
 * Create an error handler with default options
 * @param {Object} defaultOptions - Default options
 * @returns {Function} Error handler function
 */
export const createErrorHandler = (defaultOptions = {}) => {
  return (error, options = {}) => handleError(error, { ...defaultOptions, ...options });
};

export default {
  handleError,
  createErrorHandler,
  ErrorType
};

