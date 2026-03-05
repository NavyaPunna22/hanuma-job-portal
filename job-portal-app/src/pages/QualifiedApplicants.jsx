import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Award,
  TrendingUp,
  CheckCircle,
  Download,
  ExternalLink,
  Briefcase,
  Target,
  Plus,
  X
} from 'lucide-react';
import { applicationAPI, salaryDetailsAPI } from '../services/api';
import GlassCard from '../components/GlassCard';
import InputField from '../components/InputField';
import Dropdown from '../components/Dropdown';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const QualifiedApplicants = () => {
  const { roleTitle } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSalaryModal, setShowSalaryModal] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [salaryForm, setSalaryForm] = useState({
    salary: '',
    salaryType: '',
    interviewDate: '',
    interviewTimeSlot: ''
  });
  const [submittingSalary, setSubmittingSalary] = useState(false);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await applicationAPI.getAllAdmin();
        const mappedApps = response.data.map(app => ({
          id: app.id,
          name: app.fullName,
          email: app.email,
          mobile: app.phoneNumber,
          role: app.roleApplied,
          experience: app.yearsOfExperience,
          resumeUrl: app.resumePath,
          appliedDate: app.createdAt
        }));
        
        // Filter qualified applicants for this role (3+ years experience)
        const decodedRoleTitle = decodeURIComponent(roleTitle);
        const filtered = mappedApps.filter(app => 
          app.role === decodedRoleTitle && app.experience >= 3
        );
        
        // Sort by experience (highest first)
        filtered.sort((a, b) => b.experience - a.experience);
        
        setApplications(filtered);
      } catch (error) {
        console.error('Error fetching applications:', error);
        toast.error('Failed to load applications');
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [roleTitle]);

  const decodedRoleTitle = decodeURIComponent(roleTitle);

  const handleOpenSalaryModal = (applicant) => {
    setSelectedApplication(applicant);
    setSalaryForm({ salary: '', salaryType: '', interviewDate: '', interviewTimeSlot: '' });
    setShowSalaryModal(true);
  };

  const handleCloseSalaryModal = () => {
    setShowSalaryModal(false);
    setSelectedApplication(null);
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
        applicationId: selectedApplication.id,
        salary: parseFloat(salaryForm.salary),
        salaryType: salaryForm.salaryType,
        askedByAdminId: user.id,
        interviewDate: salaryForm.interviewDate ? new Date(salaryForm.interviewDate).toISOString() : null,
        interviewTimeSlot: salaryForm.interviewTimeSlot || null
      };

      await salaryDetailsAPI.saveSalaryDetails(salaryData);
      toast.success('Salary details saved successfully!');
      handleCloseSalaryModal();
    } catch (error) {
      console.error('Error saving salary details:', error);
      toast.error(error.response?.data?.message || 'Failed to save salary details');
    } finally {
      setSubmittingSalary(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex items-center justify-center p-4">
        <GlassCard>
          <div className="p-8 text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No Qualified Candidates</h2>
            <p className="text-slate-600 mb-4">No candidates with 3+ years of experience found for {decodedRoleTitle}.</p>
            <button
              onClick={() => navigate('/admin/qualified-applications')}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Back to Qualified Applications
            </button>
          </div>
        </GlassCard>
      </div>
    );
  }

  const getExperienceColor = (exp) => {
    if (exp >= 7) return 'text-green-600 bg-green-100';
    if (exp >= 5) return 'text-blue-600 bg-blue-100';
    return 'text-indigo-600 bg-indigo-100';
  };

  const getExperienceBadge = (exp) => {
    if (exp >= 7) return 'Senior Level';
    if (exp >= 5) return 'Mid Level';
    return 'Junior Level';
  };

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
          
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
              <Briefcase size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{decodedRoleTitle}</h1>
              <p className="text-slate-600 mb-4">Experienced candidates with 3+ years of experience</p>
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full font-medium">
                  {applications.length} Qualified {applications.length === 1 ? 'Candidate' : 'Candidates'}
                </span>
                {applications.length > 0 && (
                  <span className="flex items-center gap-1 text-slate-600">
                    <Award size={16} />
                    Avg Experience: {(applications.reduce((sum, app) => sum + app.experience, 0) / applications.length).toFixed(1)} yrs
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Qualified Applicants List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <h2 className="text-xl font-bold text-slate-900 mb-4">
            Qualified Candidates (Sorted by Experience)
          </h2>
          
          {applications.map((applicant, index) => (
              <motion.div
                key={applicant.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index }}
              >
                <GlassCard>
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Rank Badge */}
                      <div className="flex lg:flex-col items-center lg:items-start gap-3">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                          #{index + 1}
                        </div>
                        <div className={`px-3 py-1 rounded-full ${getExperienceColor(applicant.experience)} font-semibold text-sm whitespace-nowrap`}>
                          {getExperienceBadge(applicant.experience)}
                        </div>
                      </div>

                      {/* Applicant Info */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-slate-900 mb-1">
                              {applicant.name}
                            </h3>
                            <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                              <span className="flex items-center gap-1">
                                <Mail size={14} />
                                {applicant.email}
                              </span>
                              <span className="flex items-center gap-1">
                                <Phone size={14} />
                                {applicant.mobile}
                              </span>
                              <span className="flex items-center gap-1">
                                <Award size={14} />
                                {applicant.experience} years exp
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <button 
                              onClick={() => {
                                if (applicant.resumeUrl && applicant.resumeUrl !== '#') {
                                  window.open(applicant.resumeUrl, '_blank');
                                  toast.success('Opening resume');
                                } else {
                                  toast.error('Resume not available');
                                }
                              }}
                              disabled={!applicant.resumeUrl || applicant.resumeUrl === '#'}
                              className={`px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 ${
                                !applicant.resumeUrl || applicant.resumeUrl === '#' ? 'opacity-50 cursor-not-allowed' : ''
                              }`}
                            >
                              <Download size={16} />
                              View Resume
                            </button>
                            <button 
                              onClick={() => handleOpenSalaryModal(applicant)}
                              className="px-4 py-2 bg-white/60 backdrop-blur-sm border-2 border-slate-300 hover:border-slate-400 text-slate-700 hover:text-slate-900 rounded-lg font-medium hover:shadow-md transition-all flex items-center gap-2"
                            >
                              <Plus size={16} />
                              Add Details
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
        </motion.div>

        {/* Salary Details Modal */}
        <AnimatePresence>
          {showSalaryModal && selectedApplication && (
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
                      <p className="text-indigo-100 text-sm">{selectedApplication.name}</p>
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

export default QualifiedApplicants;
