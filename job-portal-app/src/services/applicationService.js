/**
 * Application Service Layer
 * Contains all business logic for job applications.
 * Components should ONLY call these service methods, not API directly.
 */

import { applicationAPI } from './api';

// Constants
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB in bytes
const ALLOWED_FILE_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

/**
 * Validation error class for service layer errors
 */
export class ValidationError extends Error {
  constructor(message, field = null) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

/**
 * Validate resume file
 * @param {File} file - The resume file to validate
 * @throws {ValidationError} If validation fails
 */
const validateResumeFile = (file) => {
  if (!file) {
    throw new ValidationError('Please upload your resume', 'resume');
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new ValidationError('Resume file size must be less than 5MB', 'resume');
  }

  // Optional: validate file type
  // if (!ALLOWED_FILE_TYPES.includes(file.type)) {
  //   throw new ValidationError('Only PDF and Word documents are allowed', 'resume');
  // }
};

/**
 * Build application DTO from form data
 * @param {Object} formData - Raw form data
 * @param {Array} roleOptions - Role options for label lookup
 * @returns {Object} Application DTO
 */
const buildApplicationDto = (formData, roleOptions) => {
  const selectedRole = roleOptions.find(opt => opt.value === formData.role);
  const roleLabel = selectedRole ? selectedRole.label : formData.role;

  return {
    fullName: formData.fullName,
    email: formData.email,
    phoneNumber: formData.phoneNumber,
    roleApplied: roleLabel,
    yearsOfExperience: parseInt(formData.experience, 10),
    address: formData.address,
    currentCtc: formData.currentCtc,
    expectedCtc: formData.expectedCtc,
    noticePeriod: formData.noticePeriod,
    currentCompany: formData.currentCompany || '',
    consentAccepted: formData.consentAccepted
  };
};

/**
 * Submit a job application
 * @param {Object} formData - Form data from the application form
 * @param {File} resumeFile - The resume file
 * @param {Array} roleOptions - Role options for label lookup
 * @returns {Promise<Object>} The created application
 * @throws {ValidationError} If validation fails
 * @throws {Error} If API call fails
 */
export const submitApplication = async (formData, resumeFile, roleOptions) => {
  console.log('[ApplicationService] Starting application submission');

  // Validate resume file
  validateResumeFile(resumeFile);

  // Build DTO
  const applicationDto = buildApplicationDto(formData, roleOptions);
  console.log('[ApplicationService] Application DTO:', applicationDto);

  // Submit to API
  const response = await applicationAPI.create(applicationDto, resumeFile);
  console.log('[ApplicationService] Application submitted successfully:', response.data);

  return response.data;
};

/**
 * Fetch all applications (admin)
 * @param {Object} params - Query parameters (filters, pagination)
 * @returns {Promise<Object>} Applications data
 */
export const fetchAllApplications = async (params = {}) => {
  console.log('[ApplicationService] Fetching all applications');
  const response = await applicationAPI.getAll(params);
  return response.data;
};

/**
 * Fetch applications with filters (admin)
 * @param {Object} params - Query parameters
 * @returns {Promise<Object>} Applications data with pagination
 */
export const fetchApplicationsAdmin = async (params = {}) => {
  console.log('[ApplicationService] Fetching applications with filters:', params);
  const response = await applicationAPI.getAllAdmin(params);
  return response.data;
};

/**
 * Fetch application by ID
 * @param {number} id - Application ID
 * @returns {Promise<Object>} Application data
 */
export const fetchApplicationById = async (id) => {
  console.log('[ApplicationService] Fetching application:', id);
  const response = await applicationAPI.getById(id);
  return response.data;
};

/**
 * Update application status
 * @param {number} id - Application ID
 * @param {string} status - New status
 * @returns {Promise<Object>} Updated application
 */
export const updateApplicationStatus = async (id, status) => {
  console.log('[ApplicationService] Updating status:', { id, status });
  const response = await applicationAPI.updateStatus(id, status);
  return response.data;
};

export default {
  submitApplication,
  fetchAllApplications,
  fetchApplicationsAdmin,
  fetchApplicationById,
  updateApplicationStatus,
  ValidationError
};

