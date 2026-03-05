import api from './axios';

// Auth APIs
export const authAPI = {
  login: (credentials) => {
    console.log('[API] POST /auth/login - Logging in user');
    return api.post('/auth/login', credentials);
  },
  signup: (userData) => {
    console.log('[API] POST /auth/register - Registering new user');
    return api.post('/auth/register', userData);
  },
  logout: () => {
    console.log('[API] POST /auth/logout - Logging out user');
    return api.post('/auth/logout');
  },
  getAllUsers: (params) => {
    console.log('[API] GET /auth/admin/users - Fetching all users from MySQL');
    return api.get('/auth/admin/users', { params });
  },
};

// Job Application APIs - Fetches from MySQL job_applications table
export const applicationAPI = {
  /**
   * Create a new job application
   * Sends: 'application' (JSON DTO) + 'resume' (file)
   * @param {Object} applicationData - The application DTO object
   * @param {File} resumeFile - The resume file
   */
  create: (applicationData, resumeFile) => {
    console.log('[API] POST /applications - Creating new application with DTO pattern');
    console.log('[API] Application DTO:', applicationData);

    const formData = new FormData();

    // Append the DTO as a JSON blob with proper content type
    const applicationBlob = new Blob([JSON.stringify(applicationData)], {
      type: 'application/json'
    });
    formData.append('application', applicationBlob);

    // Append the resume file
    formData.append('resume', resumeFile);

    return api.post('/applications', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  // GET /api/applications/admin - Fetch all applications with pagination
  // MySQL Query: SELECT * FROM job_applications
  getAllAdmin: (params) => {
    console.log('[API] GET /applications/admin - Fetching all applications from MySQL job_applications table');
    console.log('[API] Query params:', params);
    return api.get('/applications/admin', { params });
  },
  // GET /api/applications - Fetch all applications (simple)
  getAll: (params) => {
    console.log('[API] GET /applications - Fetching all applications from MySQL');
    return api.get('/applications', { params });
  },
  getById: (id) => {
    console.log(`[API] GET /applications/${id} - Fetching application by ID from MySQL`);
    return api.get(`/applications/${id}`);
  },
  update: (id, data) => {
    console.log(`[API] PUT /applications/${id} - Updating application in MySQL`);
    return api.put(`/applications/${id}`, data);
  },
  updateStatus: (id, status) => {
    console.log(`[API] PUT /applications/admin/${id}/status - Updating status to ${status}`);
    return api.put(`/applications/admin/${id}/status`, { status });
  },
  delete: (id) => {
    console.log(`[API] DELETE /applications/${id} - Deleting application from MySQL`);
    return api.delete(`/applications/${id}`);
  },
};

// User APIs - Fetches from MySQL users table
export const userAPI = {
  getProfile: () => {
    console.log('[API] GET /users/profile - Fetching user profile');
    return api.get('/users/profile');
  },
  updateProfile: (data) => {
    console.log('[API] PUT /users/profile - Updating user profile');
    return api.put('/users/profile', data);
  },
  // GET /api/users - Fetch all users from MySQL users table
  // MySQL Query: SELECT * FROM users
  getAll: (params) => {
    console.log('[API] GET /users - Fetching all users from MySQL users table');
    return api.get('/users', { params });
  },
  getById: (id) => {
    console.log(`[API] GET /users/${id} - Fetching user by ID from MySQL`);
    return api.get(`/users/${id}`);
  },
};

// Candidate Salary Details APIs
export const salaryDetailsAPI = {
  /**
   * Save salary details for a candidate
   * @param {Object} salaryData - Contains applicationId, salary, salaryType, askedByAdminId
   */
  saveSalaryDetails: (salaryData) => {
    console.log('[API] POST /salary-details - Saving candidate salary details');
    console.log('[API] Salary data:', salaryData);
    return api.post('/salary-details', salaryData);
  },
  /**
   * Get salary details by application ID
   * @param {Number} applicationId - The job application ID
   */
  getSalaryDetailsByApplicationId: (applicationId) => {
    console.log(`[API] GET /salary-details/application/${applicationId} - Fetching salary details`);
    return api.get(`/salary-details/application/${applicationId}`);
  },
  /**
   * Get all salary details collected by a specific admin
   * @param {Number} adminId - The admin user ID
   */
  getSalaryDetailsByAdminId: (adminId) => {
    console.log(`[API] GET /salary-details/admin/${adminId} - Fetching admin's salary details`);
    return api.get(`/salary-details/admin/${adminId}`);
  },
  /**
   * Delete salary details
   * @param {Number} id - The salary details ID
   */
  deleteSalaryDetails: (id) => {
    console.log(`[API] DELETE /salary-details/${id} - Deleting salary details`);
    return api.delete(`/salary-details/${id}`);
  },
  /**
   * Get all reviewed applicants
   */
  getAllReviewedApplicants: () => {
    console.log('[API] GET /salary-details/reviewed - Fetching all reviewed applicants');
    return api.get('/salary-details/reviewed');
  },
  /**
   * Get reviewed applicants by job role
   * @param {String} roleTitle - The job role title
   */
  getReviewedApplicantsByRole: (roleTitle) => {
    console.log(`[API] GET /salary-details/reviewed/role/${roleTitle} - Fetching reviewed applicants for role`);
    return api.get(`/salary-details/reviewed/role/${encodeURIComponent(roleTitle)}`);
  },
};

export default api;
