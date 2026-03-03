/**
 * Authentication Service Layer
 * Contains all business logic for authentication.
 * Components should ONLY call these service methods, not API directly.
 */

import { authAPI } from './api';

/**
 * Authentication error class
 */
export class AuthError extends Error {
  constructor(message, code = null) {
    super(message);
    this.name = 'AuthError';
    this.code = code;
  }
}

/**
 * Map backend user data to frontend format
 * @param {Object} userData - User data from backend
 * @returns {Object} Mapped user object
 */
const mapUserData = (userData) => ({
  id: userData.id,
  name: userData.fullName || userData.name,
  email: userData.email,
  mobile: userData.mobileNumber || userData.mobile,
  role: userData.role?.toLowerCase() // Convert ADMIN -> admin, USER -> user
});

/**
 * Login user
 * @param {string} email - User email
 * @param {string} password - User password
 * @returns {Promise<{user: Object, token: string}>} Auth data
 * @throws {AuthError} If login fails
 */
export const login = async (email, password) => {
  console.log('[AuthService] Attempting login for:', email);

  const response = await authAPI.login({
    email: email.trim(),
    password: password.trim()
  });

  const authData = response.data.data;
  const { token, user: userData } = authData;

  if (!token || !userData) {
    throw new AuthError('Invalid response from server');
  }

  const user = mapUserData(userData);
  console.log('[AuthService] Login successful:', user.email);

  return { user, token };
};

/**
 * Register new user
 * @param {Object} userData - Registration data
 * @returns {Promise<Object>} Registration response
 * @throws {AuthError} If registration fails
 */
export const register = async (userData) => {
  console.log('[AuthService] Registering user:', userData.email);

  const response = await authAPI.signup({
    fullName: userData.fullName.trim(),
    email: userData.email.trim(),
    mobileNumber: userData.mobileNumber.trim(),
    password: userData.password.trim()
  });

  console.log('[AuthService] Registration successful');
  return response.data;
};

/**
 * Fetch all users (admin only)
 * @returns {Promise<Array>} List of users
 */
export const fetchAllUsers = async () => {
  console.log('[AuthService] Fetching all users');
  const response = await authAPI.getAllUsers();
  return response.data;
};

/**
 * Determine redirect path based on user role
 * @param {string} role - User role
 * @returns {string} Redirect path
 */
export const getRedirectPath = (role) => {
  return role === 'admin' ? '/admin/dashboard' : '/apply';
};

export default {
  login,
  register,
  fetchAllUsers,
  getRedirectPath,
  AuthError
};

