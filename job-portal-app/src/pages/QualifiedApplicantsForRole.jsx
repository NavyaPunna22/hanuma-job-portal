import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Mail,
  Phone,
  Award,
  Briefcase,
  Download,
  Eye,
  User,
  Trophy,
  Star,
  Plus,
  X,
  CheckCircle,
  DollarSign,
  Calendar,
} from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '../components/GlassCard';
import InputField from '../components/InputField';
import Dropdown from '../components/Dropdown';
import { salaryDetailsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const QualifiedApplicantsForRole = () => {
  const { roleTitle } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSalaryModal, setShowSalaryModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [salaryForm, setSalaryForm] = useState({
    salary: '',
    salaryType: '',
    interviewDate: '',
    interviewTimeSlot: ''
  });
  const [submittingSalary, setSubmittingSalary] = useState(false);
  const [candidateSalaryDetails, setCandidateSalaryDetails] = useState({}); // Track which candidates have salary details

  useEffect(() => {
    // Load qualified applications from localStorage
    const savedQualified = localStorage.getItem('qualifiedApplications');
    const savedScanStatus = localStorage.getItem('atsScanCompleted');
    
    if (!savedScanStatus || savedScanStatus !== 'true') {
      toast.error('Please run ATS scanning first');
      setTimeout(() => navigate('/admin/dashboard'), 2000);
      return;
    }

    if (savedQualified) {
      try {
        const allQualified = JSON.parse(savedQualified);
        const decodedRole = decodeURIComponent(roleTitle);
        
        // Filter candidates for this specific role
        const roleCandidates = allQualified.filter(app => app.role === decodedRole);
        
        // Sort by ATS score (highest first), then by experience
        roleCandidates.sort((a, b) => {
          if (b.atsScore !== a.atsScore) {
            return b.atsScore - a.atsScore;
          }
          return b.experience - a.experience;
        });
        
        setCandidates(roleCandidates);
        console.log('[QualifiedApplicantsForRole] Loaded', roleCandidates.length, 'qualified candidates for role:', decodedRole);
        
        // Fetch salary details for all candidates
        fetchSalaryDetailsForCandidates(roleCandidates);
      } catch (error) {
        console.error('[QualifiedApplicantsForRole] Error loading candidates:', error);
        toast.error('Error loading candidates');
      }
    }
    setLoading(false);
  }, [roleTitle, navigate]);

  // Fetch salary details for all candidates
  const fetchSalaryDetailsForCandidates = async (candidatesList) => {
    try {
      const detailsMap = {};
      
      // Fetch salary details for each candidate
      const promises = candidatesList.map(async (candidate) => {
        try {
          const response = await salaryDetailsAPI.getSalaryDetailsByApplicationId(candidate.id);
          const data = response.data?.data || response.data;
          if (data && data.salaryRequirement) {
            detailsMap[candidate.id] = data;
            console.log('[QualifiedApplicantsForRole] Found salary details for candidate:', candidate.id);
          }
        } catch (error) {
          // Silently handle - no salary details exist for this candidate
          console.log('[QualifiedApplicantsForRole] No salary details for candidate:', candidate.id);
        }
      });
      
      await Promise.all(promises);
      setCandidateSalaryDetails(detailsMap);
      console.log('[QualifiedApplicantsForRole] Loaded salary details for', Object.keys(detailsMap).length, 'candidates');
    } catch (error) {
      console.error('[QualifiedApplicantsForRole] Error fetching salary details:', error);
    }
  };

  const handleViewResume = async (candidate) => {
    if (!candidate.resumeViewUrl && !candidate.resumeFile) {
      toast.error('Resume not available');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication required');
        return;
      }

      const viewUrl = candidate.resumeViewUrl || `http://localhost:8080/api/uploads/view/${candidate.resumeFile}`;
      
      // Fetch and open in new tab
      const response = await fetch(viewUrl, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
        toast.success('Resume opened');
      } else {
        toast.error('Failed to load resume');
      }
    } catch (error) {
      console.error('Error viewing resume:', error);
      toast.error('Error opening resume');
    }
  };

  const handleDownloadResume = async (candidate) => {
    if (!candidate.resumeDownloadUrl && !candidate.resumeFile) {
      toast.error('Resume not available');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Authentication required');
        return;
      }

      const downloadUrl = candidate.resumeDownloadUrl || `http://localhost:8080/api/uploads/download/${candidate.resumeFile}`;
      
      // Create temporary link to trigger download
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = candidate.resumeFile || `${candidate.name}_resume.pdf`;
      link.target = '_blank';
      
      // Add authorization to the request
      fetch(downloadUrl, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
        .then(response => response.blob())
        .then(blob => {
          const url = window.URL.createObjectURL(blob);
          link.href = url;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          window.URL.revokeObjectURL(url);
          toast.success('Resume downloaded');
        })
        .catch(error => {
          console.error('Download error:', error);
          toast.error('Failed to download resume');
        });
    } catch (error) {
      console.error('Error downloading resume:', error);
      toast.error('Error downloading resume');
    }
  };

  const handleOpenSalaryModal = (candidate) => {
    setSelectedCandidate(candidate);
    
    // Pre-populate form if salary details already exist
    const existingDetails = candidateSalaryDetails[candidate.id];
    if (existingDetails) {
      // Parse salary requirement back into amount and type
      // Expected format: "$50.00/hour" or "$8,000.00/month" or "$100,000.00/year"
      const salaryMatch = existingDetails.salaryRequirement?.match(/\$([\d,]+(?:\.\d{2})?)\/(hour|month|year)/i);
      
      let salaryType = '';
      if (salaryMatch) {
        const typeStr = salaryMatch[2].toUpperCase();
        if (typeStr === 'HOUR') salaryType = 'HOURLY';
        else if (typeStr === 'MONTH') salaryType = 'MONTHLY';
        else if (typeStr === 'YEAR') salaryType = 'YEARLY';
      }
      
      setSalaryForm({
        salary: salaryMatch ? salaryMatch[1].replace(/,/g, '') : '',
        salaryType: salaryType,
        interviewDate: existingDetails.interviewDate 
          ? new Date(existingDetails.interviewDate).toISOString().slice(0, 16) 
          : '',
        interviewTimeSlot: existingDetails.interviewTimeSlot || ''
      });
      console.log('[QualifiedApplicantsForRole] Pre-populated form with existing details:', existingDetails);
    } else {
      setSalaryForm({ salary: '', salaryType: '', interviewDate: '', interviewTimeSlot: '' });
    }
    
    setShowSalaryModal(true);
  };

  const handleCloseSalaryModal = () => {
    setShowSalaryModal(false);
    setSelectedCandidate(null);
    setSalaryForm({ salary: '', salaryType: '', interviewDate: '', interviewTimeSlot: '' });
  };

  const handleSalaryFormChange = (e) => {
    const { name, value } = e.target;
    setSalaryForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitSalary = async (e) => {
    e.preventDefault();
    
    if (!salaryForm.salary || !salaryForm.salaryType) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!user || !user.id) {
      toast.error('User not authenticated');
      return;
    }

    setSubmittingSalary(true);
    try {
      const salaryData = {
        applicationId: selectedCandidate.id,
        salary: parseFloat(salaryForm.salary),
        salaryType: salaryForm.salaryType,
        askedByAdminId: user.id,
        interviewDate: salaryForm.interviewDate ? new Date(salaryForm.interviewDate).toISOString() : null,
        interviewTimeSlot: salaryForm.interviewTimeSlot || null
      };

      console.log('[QualifiedApplicantsForRole] Submitting salary data:', salaryData);
      const response = await salaryDetailsAPI.saveSalaryDetails(salaryData);
      console.log('[QualifiedApplicantsForRole] Save response:', response);
      
      toast.success('Salary details saved successfully!');
      
      // Refresh salary details to show the newly saved data
      await fetchSalaryDetailsForCandidates(candidates);
      
      handleCloseSalaryModal();
    } catch (error) {
      console.error('Error saving salary details:', error);
      console.error('Error response:', error.response);
      toast.error(error.response?.data?.message || 'Failed to save salary details');
    } finally {
      setSubmittingSalary(false);
    }
  };

  // Format experience to show years and months
  const formatExperience = (experience) => {
    if (!experience) return '0 years 0 months';
    
    const years = Math.floor(experience);
    const months = Math.round((experience - years) * 12);
    
    return `${years} year${years !== 1 ? 's' : ''} ${months} month${months !== 1 ? 's' : ''}`;
  };

  const decodedRole = decodeURIComponent(roleTitle);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading qualified candidates...</p>
        </div>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex items-center justify-center p-4">
        <GlassCard>
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="text-slate-400" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No Qualified Candidates</h2>
            <p className="text-slate-600 mb-4">
              No ATS-qualified candidates found for <strong>{decodedRole}</strong>
            </p>
            <button
              onClick={() => navigate('/admin/qualified-applications')}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Back to All Roles
            </button>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <button
            onClick={() => navigate('/admin/qualified-applications')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to All Roles</span>
          </button>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
              <Trophy size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{decodedRole}</h1>
              <p className="text-slate-600 mb-4">
                Top 20% qualified candidates identified through ATS scanning
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium text-sm flex items-center gap-1">
                  <Star size={14} className="fill-green-700" />
                  {candidates.length} Qualified {candidates.length === 1 ? 'Candidate' : 'Candidates'}
                </span>
                {candidates.length > 0 && (
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium text-sm flex items-center gap-1">
                    <Award size={14} />
                    Avg: {(candidates.reduce((sum, c) => sum + c.experience, 0) / candidates.length).toFixed(1)} years
                  </span>
                )}
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium text-sm">
                  Sorted by ATS Score
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Candidates Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {candidates.map((candidate, index) => (
            <motion.div
              key={candidate.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
            >
              <GlassCard hover className="h-full">
                <div className="p-6">
                  {/* Rank Badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                        #{index + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-xl font-bold text-slate-900">
                            {candidate.name}
                          </h3>
                          {candidateSalaryDetails[candidate.id] && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                              <CheckCircle size={12} />
                              Reviewed
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 flex items-center gap-1">
                          <Briefcase size={12} />
                          Applied for: <span className="font-medium">{candidate.role}</span>
                        </p>
                      </div>
                    </div>
                    {candidate.atsScore && (
                      <div className="text-center px-3 py-1 bg-gradient-to-br from-yellow-50 to-amber-50 border border-yellow-200 rounded-lg">
                        <p className="text-xs text-yellow-700 font-medium">ATS Score</p>
                        <p className="text-lg font-bold text-yellow-800">{candidate.atsScore}</p>
                      </div>
                    )}
                  </div>

                  {/* Salary Details Display (if exists) */}
                  {candidateSalaryDetails[candidate.id] && (
                    <div className="mb-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <DollarSign size={14} className="text-green-600" />
                        <p className="text-xs font-semibold text-green-800 uppercase tracking-wide">Salary Details Added</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <p className="text-xs text-green-700">Expectation</p>
                          <p className="font-semibold text-green-900">{candidateSalaryDetails[candidate.id].salaryRequirement}</p>
                        </div>
                        {candidateSalaryDetails[candidate.id].interviewDate && (
                          <div>
                            <p className="text-xs text-green-700">Interview</p>
                            <p className="font-semibold text-green-900 flex items-center gap-1">
                              <Calendar size={12} />
                              {new Date(candidateSalaryDetails[candidate.id].interviewDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Candidate Details */}
                  <div className="space-y-3 mb-4">
                    {/* Email */}
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Mail size={16} className="text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-600 mb-0.5">Email Address</p>
                        <p className="text-sm font-medium text-slate-900 truncate">{candidate.email}</p>
                      </div>
                    </div>

                    {/* Mobile */}
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Phone size={16} className="text-green-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-600 mb-0.5">Mobile Number</p>
                        <p className="text-sm font-medium text-slate-900">{candidate.mobile}</p>
                      </div>
                    </div>

                    {/* Experience */}
                    <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg border border-purple-100">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Award size={16} className="text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-purple-700 mb-0.5 font-medium">Total Experience</p>
                        <p className="text-sm font-bold text-purple-900">{formatExperience(candidate.experience)}</p>
                      </div>
                    </div>
                  </div>

                  {/* Resume Section */}
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wide">Actions</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleViewResume(candidate)}
                        className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        <Eye size={16} />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => handleDownloadResume(candidate)}
                        className="flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                      >
                        <Download size={16} />
                        <span>Download</span>
                      </button>
                      <button
                        onClick={() => handleOpenSalaryModal(candidate)}
                        className={`flex-1 min-w-[120px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md ${
                          candidateSalaryDetails[candidate.id]
                            ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white'
                            : 'bg-white/60 backdrop-blur-sm border-2 border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900'
                        }`}
                      >
                        {candidateSalaryDetails[candidate.id] ? (
                          <>
                            <CheckCircle size={16} />
                            <span>View Details</span>
                          </>
                        ) : (
                          <>
                            <Plus size={16} />
                            <span>Add Details</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <GlassCard>
            <div className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Summary Statistics</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Total Qualified</p>
                  <p className="text-2xl font-bold text-indigo-600">{candidates.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Avg Experience</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {(candidates.reduce((sum, c) => sum + c.experience, 0) / candidates.length).toFixed(1)}y
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Highest Score</p>
                  <p className="text-2xl font-bold text-green-600">
                    {candidates[0]?.atsScore || 'N/A'}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">Avg Score</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {candidates.length > 0
                      ? (candidates.reduce((sum, c) => sum + (c.atsScore || 0), 0) / candidates.length).toFixed(1)
                      : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Salary Details Modal */}
        <AnimatePresence>
          {showSalaryModal && selectedCandidate && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={handleCloseSalaryModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
              >
                {/* Modal Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">Add Salary Details</h3>
                      <p className="text-indigo-100 text-sm">{selectedCandidate.name}</p>
                      <p className="text-indigo-200 text-xs mt-1">{selectedCandidate.role}</p>
                    </div>
                    <button
                      onClick={handleCloseSalaryModal}
                      className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      <X size={24} />
                    </button>
                  </div>
                </div>

                {/* Modal Body */}
                <form onSubmit={handleSubmitSalary} className="p-6 space-y-6">
                  {/* Salary Section */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">Salary Expectation</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <InputField
                        label="Salary Amount"
                        type="number"
                        name="salary"
                        value={salaryForm.salary}
                        onChange={handleSalaryFormChange}
                        placeholder="e.g., 50000"
                        icon={Plus}
                        required
                        min="0"
                        step="0.01"
                      />

                      <Dropdown
                        label="Salary Type"
                        name="salaryType"
                        value={salaryForm.salaryType}
                        onChange={handleSalaryFormChange}
                        placeholder="Select type"
                        options={[
                          { value: 'HOURLY', label: 'Per Hour' },
                          { value: 'MONTHLY', label: 'Per Month' },
                          { value: 'YEARLY', label: 'Per Year' }
                        ]}
                        required
                      />
                    </div>
                  </div>

                  {/* Interview Availability Section */}
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">Interview Availability</h4>
                    <div className="space-y-3">
                      <InputField
                        label="Interview Date"
                        type="datetime-local"
                        name="interviewDate"
                        value={salaryForm.interviewDate}
                        onChange={handleSalaryFormChange}
                        placeholder="Select date and time"
                      />

                      <InputField
                        label="Interview Time Slot"
                        type="text"
                        name="interviewTimeSlot"
                        value={salaryForm.interviewTimeSlot}
                        onChange={handleSalaryFormChange}
                        placeholder="e.g., 11:00 AM - 02:00 PM"
                      />
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="flex gap-3 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={handleCloseSalaryModal}
                      className="flex-1 px-4 py-3 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors"
                      disabled={submittingSalary}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                      disabled={submittingSalary}
                    >
                      {submittingSalary ? 'Saving...' : 'Save Details'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default QualifiedApplicantsForRole;
