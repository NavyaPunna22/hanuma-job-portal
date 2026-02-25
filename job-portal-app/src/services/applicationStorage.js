import { calculateATSScore } from '../data/demoData';
import { jobRoles, getJobRoleByTitle } from '../data/jobRoles';

const STORAGE_KEY = 'job_applications';

/**
 * Application Storage Service
 * Handles saving and retrieving applications from localStorage
 * Can be easily replaced with real API calls when backend is ready
 * 
 * RESUME STORAGE APPROACH:
 * - Resumes are converted to base64 strings using FileReader API
 * - Base64 data is stored directly in localStorage along with application data
 * - File size limit: 5MB (enforced before conversion to base64)
 * - Supported formats: PDF, DOC, DOCX
 * - When viewing: base64 data is converted back to downloadable file
 * 
 * LIMITATIONS:
 * - localStorage has ~5-10MB total storage limit per domain
 * - Large resumes (>2MB) may limit total number of applications
 * - Data persists only in browser (cleared if browser data is cleared)
 * - Not suitable for production - should migrate to backend file storage
 * 
 * PRODUCTION MIGRATION:
 * - Replace localStorage with backend API calls
 * - Upload resumes to file storage service (AWS S3, Cloudinary, etc.)
 * - Store only file URLs in database, not base64 data
 * - Implement proper authentication and access control
 */

// Get all applications from localStorage
export const getStoredApplications = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      console.log('[ApplicationStorage] No stored applications found');
      return [];
    }
    const applications = JSON.parse(stored);
    console.log(`[ApplicationStorage] Retrieved ${applications.length} applications from storage`);
    return applications;
  } catch (error) {
    console.error('[ApplicationStorage] Error reading applications:', error);
    return [];
  }
};

// Check localStorage available space
const checkStorageSpace = () => {
  try {
    // Test if we can write to localStorage
    const testKey = '_storage_test_';
    const testValue = 'x'.repeat(1024 * 1024); // 1MB test
    localStorage.setItem(testKey, testValue);
    localStorage.removeItem(testKey);
    return { available: true };
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      return { available: false, message: 'Storage quota exceeded. Please clear some old applications.' };
    }
    return { available: false, message: 'Storage access error.' };
  }
};

// Save application to localStorage
export const saveApplication = (applicationData) => {
  try {
    console.log('[ApplicationStorage] Saving new application:', {
      fullName: applicationData.fullName,
      email: applicationData.email,
      mobile: applicationData.mobile,
      role: applicationData.role
    });
    
    // Check storage space before saving
    const storageCheck = checkStorageSpace();
    if (!storageCheck.available) {
      console.error('[ApplicationStorage] Storage check failed:', storageCheck.message);
      return { success: false, error: storageCheck.message };
    }
    
    // Get existing applications
    const existingApps = getStoredApplications();
    
    // Generate unique ID
    const newId = existingApps.length > 0 
      ? Math.max(...existingApps.map(app => app.id)) + 1 
      : 1001;
    
    // Get current timestamp
    const appliedAt = new Date().toISOString().split('T')[0];
    
    // Find job role for ATS scoring
    const jobRole = getJobRoleByTitle(applicationData.role);
    
    // Generate skills based on role (in real app, would be extracted from resume)
    const skills = generateSkillsForRole(applicationData.role);
    
    // Create new application object
    const newApplication = {
      id: newId,
      name: applicationData.fullName,
      email: applicationData.email,
      mobile: applicationData.mobile,
      address: applicationData.address,
      role: applicationData.role,
      roleId: jobRole?.id || 'unknown',
      experience: parseInt(applicationData.experience) || 0,
      skills: skills,
      resumeBase64: applicationData.resumeBase64 || null,
      resumeFile: applicationData.resumeFile || null,
      resumeType: applicationData.resumeType || 'application/pdf',
      resumeSize: applicationData.resumeSize || 0,
      status: 'pending',
      appliedAt: appliedAt,
      emailConsent: applicationData.emailConsent,
      accuracyConsent: applicationData.accuracyConsent,
    };
    
    // Calculate ATS score if job role found
    if (jobRole) {
      const atsResult = calculateATSScore(newApplication, jobRole);
      newApplication.atsScore = atsResult.score;
      newApplication.atsInsights = atsResult.insights;
      newApplication.qualified = atsResult.qualified;
      newApplication.matchedSkills = atsResult.matchedSkills;
      newApplication.totalSkills = atsResult.totalSkills;
    } else {
      // Default values if role not found
      newApplication.atsScore = 0;
      newApplication.atsInsights = [];
      newApplication.qualified = false;
      newApplication.matchedSkills = 0;
      newApplication.totalSkills = skills.length;
    }
    
    // Add to existing applications
    const updatedApps = [newApplication, ...existingApps];
    
    // Save to localStorage with quota error handling
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedApps));
    } catch (storageError) {
      if (storageError.name === 'QuotaExceededError') {
        console.error('[ApplicationStorage] Storage quota exceeded');
        return { 
          success: false, 
          error: 'Storage limit reached. Please contact admin to clear old applications or reduce resume file size.' 
        };
      }
      throw storageError; // Re-throw other errors
    }
    
    console.log('[ApplicationStorage] Application saved successfully:', {
      id: newId,
      name: newApplication.name,
      email: newApplication.email,
      mobile: newApplication.mobile,
      role: newApplication.role,
      experience: newApplication.experience,
      atsScore: newApplication.atsScore,
      qualified: newApplication.qualified
    });
    
    return { success: true, application: newApplication };
  } catch (error) {
    console.error('[ApplicationStorage] Error saving application:', error);
    return { success: false, error: error.message || 'Failed to save application' };
  }
};

// Update application
export const updateApplication = (id, updateData) => {
  try {
    console.log(`[ApplicationStorage] Updating application ${id}:`, updateData);
    
    const applications = getStoredApplications();
    const index = applications.findIndex(app => app.id === id);
    
    if (index === -1) {
      console.error(`[ApplicationStorage] Application ${id} not found`);
      return { success: false, error: 'Application not found' };
    }
    
    applications[index] = { ...applications[index], ...updateData };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    
    console.log(`[ApplicationStorage] Application ${id} updated successfully`);
    return { success: true, application: applications[index] };
  } catch (error) {
    console.error('[ApplicationStorage] Error updating application:', error);
    return { success: false, error: error.message };
  }
};

// Delete application
export const deleteApplication = (id) => {
  try {
    console.log(`[ApplicationStorage] Deleting application ${id}`);
    
    const applications = getStoredApplications();
    const filtered = applications.filter(app => app.id !== id);
    
    if (filtered.length === applications.length) {
      console.error(`[ApplicationStorage] Application ${id} not found`);
      return { success: false, error: 'Application not found' };
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    
    console.log(`[ApplicationStorage] Application ${id} deleted successfully`);
    return { success: true };
  } catch (error) {
    console.error('[ApplicationStorage] Error deleting application:', error);
    return { success: false, error: error.message };
  }
};

// Clear all applications (for testing)
export const clearAllApplications = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('[ApplicationStorage] All applications cleared');
    return { success: true };
  } catch (error) {
    console.error('[ApplicationStorage] Error clearing applications:', error);
    return { success: false, error: error.message };
  }
};

// Generate realistic skills based on role
const generateSkillsForRole = (role) => {
  const skillSets = {
    'Frontend Developer': ['react', 'javascript', 'html', 'css', 'typescript', 'redux'],
    'Backend Developer': ['node', 'express', 'mongodb', 'api', 'postgresql', 'python'],
    'Full Stack Developer': ['react', 'node', 'mongodb', 'express', 'typescript', 'aws'],
    'DevOps Engineer': ['docker', 'kubernetes', 'aws', 'terraform', 'jenkins', 'ci/cd'],
    'QA Engineer': ['selenium', 'java', 'automation', 'testing', 'api', 'jira'],
    'UI/UX Designer': ['figma', 'sketch', 'adobe', 'prototype', 'wireframe', 'design']
  };
  
  return skillSets[role] || ['general', 'programming', 'problem-solving'];
};

// Export for API integration (when backend is ready)
export const applicationStorageAPI = {
  getAll: getStoredApplications,
  create: saveApplication,
  update: updateApplication,
  delete: deleteApplication,
  clearAll: clearAllApplications
};
