/**
 * Admin Service Layer
 * Contains all business logic for admin operations.
 * Components should ONLY call these service methods, not API directly.
 */

import { applicationAPI, userAPI, authAPI } from './api';

/**
 * Map application from API to UI format
 * @param {Object} app - Application from API
 * @returns {Object} Mapped application
 */
const mapApplication = (app) => ({
  id: app.id,
  name: app.fullName,
  email: app.email,
  mobile: app.phoneNumber || app.mobileNumber,
  role: app.roleApplied,
  experience: app.yearsOfExperience,
  address: app.address,
  currentCtc: app.currentCtc,
  expectedCtc: app.expectedCtc,
  noticePeriod: app.noticePeriod,
  currentCompany: app.currentCompany,
  resumeFile: app.resumeFilePath,
  resumeUrl: app.resumeFilePath ? `http://localhost:8083/uploads/${app.resumeFilePath}` : null,
  status: (app.applicationStatus || 'SUBMITTED').toUpperCase(),
  appliedAt: app.appliedAt,
});

/**
 * Map user from API to UI format
 * @param {Object} user - User from API
 * @returns {Object} Mapped user
 */
const mapUser = (user) => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
  mobileNumber: user.mobileNumber,
  role: user.role,
  createdAt: user.createdAt,
});

/**
 * Extract data from API response (handles ApiResponse wrapper)
 * @param {Object} response - API response
 * @returns {Array} Data array
 */
const extractData = (response) => {
  if (response.data?.data) {
    return Array.isArray(response.data.data) ? response.data.data : [];
  }
  if (Array.isArray(response.data)) {
    return response.data;
  }
  return [];
};

/**
 * Fetch all applications
 * @returns {Promise<Array>} List of applications
 */
export const fetchApplications = async () => {
  console.log('[AdminService] Fetching applications from database');

  const response = await applicationAPI.getAll();
  const data = extractData(response);

  const applications = data.map(mapApplication);
  console.log('[AdminService] Fetched', applications.length, 'applications');

  return applications;
};

/**
 * Fetch applications with filters and pagination
 * @param {Object} params - Query parameters
 * @returns {Promise<Object>} Paginated applications
 */
export const fetchApplicationsWithFilters = async (params = {}) => {
  console.log('[AdminService] Fetching applications with filters:', params);

  const response = await applicationAPI.getAllAdmin(params);
  const data = extractData(response);

  return {
    content: data.content?.map(mapApplication) || data.map(mapApplication),
    totalElements: data.totalElements || data.length,
    totalPages: data.totalPages || 1,
    page: data.number || 0
  };
};

/**
 * Update application status
 * @param {number} id - Application ID
 * @param {string} status - New status
 * @returns {Promise<Object>} Updated application
 */
export const updateApplicationStatus = async (id, status) => {
  console.log('[AdminService] Updating application status:', { id, status });

  const response = await applicationAPI.updateStatus(id, status);
  const data = response.data?.data || response.data;

  return mapApplication(data);
};

/**
 * Fetch all users
 * @returns {Promise<Array>} List of users
 */
export const fetchUsers = async () => {
  console.log('[AdminService] Fetching users from database');

  const response = await authAPI.getAllUsers();
  const data = extractData(response);

  const users = data.map(mapUser);
  console.log('[AdminService] Fetched', users.length, 'users');

  return users;
};

/**
 * Generate experience range options
 * @returns {Array} Experience range options
 */
export const generateExperienceRanges = () => {
  const ranges = ['Years of Exp'];
  for (let min = 0; min <= 9; min++) {
    for (let max = min + 1; max <= 10; max++) {
      ranges.push(`${min}-${max} years`);
    }
  }
  return ranges;
};

/**
 * Filter applications by criteria
 * @param {Array} applications - Applications list
 * @param {Object} filters - Filter criteria
 * @returns {Array} Filtered applications
 */
export const filterApplications = (applications, filters) => {
  const { role, minExp, maxExp } = filters;

  return applications.filter(app => {
    // Role filter
    if (role && role !== 'Roles' && app.role !== role) {
      return false;
    }

    // Experience filter
    if (minExp !== undefined && app.experience < minExp) {
      return false;
    }
    if (maxExp !== undefined && app.experience > maxExp) {
      return false;
    }

    return true;
  });
};

/**
 * Paginate data
 * @param {Array} data - Data to paginate
 * @param {number} page - Current page (1-based)
 * @param {number} pageSize - Items per page
 * @returns {Object} Paginated result
 */
export const paginate = (data, page, pageSize) => {
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  return {
    data: data.slice(startIndex, endIndex),
    currentPage: page,
    totalPages,
    totalItems,
    hasNext: page < totalPages,
    hasPrev: page > 1
  };
};

export default {
  fetchApplications,
  fetchApplicationsWithFilters,
  updateApplicationStatus,
  fetchUsers,
  generateExperienceRanges,
  filterApplications,
  paginate
};

