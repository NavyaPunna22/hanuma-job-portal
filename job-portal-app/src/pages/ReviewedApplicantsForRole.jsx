import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Mail,
  Phone,
  ClipboardCheck,
  Calendar,
  Clock,
  DollarSign,
  User,
  Loader2,
} from 'lucide-react';
import toast from 'react-hot-toast';
import GlassCard from '../components/GlassCard';
import { salaryDetailsAPI } from '../services/api';

const ReviewedApplicantsForRole = () => {
  const { roleTitle } = useParams();
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const decodedRole = decodeURIComponent(roleTitle);

  useEffect(() => {
    const fetchReviewedCandidates = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('[ReviewedApplicantsForRole] Fetching reviewed candidates for role:', decodedRole);
        
        const response = await salaryDetailsAPI.getReviewedApplicantsByRole(decodedRole);
        console.log('[ReviewedApplicantsForRole] API Response:', response);
        
        let data = [];
        if (response.data?.data) {
          data = Array.isArray(response.data.data) ? response.data.data : [];
        } else if (Array.isArray(response.data)) {
          data = response.data;
        }
        
        // Sort by reviewed date (most recent first)
        data.sort((a, b) => {
          const dateA = new Date(a.reviewedAt);
          const dateB = new Date(b.reviewedAt);
          return dateB - dateA;
        });
        
        setCandidates(data);
        console.log('[ReviewedApplicantsForRole] Loaded', data.length, 'reviewed candidates');
      } catch (error) {
        console.error('[ReviewedApplicantsForRole] Error fetching candidates:', error);
        setError(error.response?.data?.message || 'Failed to load reviewed candidates');
        toast.error('Failed to load reviewed candidates');
      } finally {
        setLoading(false);
      }
    };

    fetchReviewedCandidates();
  }, [decodedRole]);

  const formatSalary = (salary, type) => {
    if (!salary) return 'N/A';
    const amount = parseFloat(salary);
    if (isNaN(amount)) return 'N/A';
    
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
    
    return type ? `${formatted}/${type}` : formatted;
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not Scheduled';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const formatTimeSlot = (timeSlot) => {
    if (!timeSlot) return 'Not Scheduled';
    return timeSlot;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Loader2 className="animate-spin text-primary-500 mb-4" size={48} />
          <p className="text-slate-600">Loading reviewed candidates...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <GlassCard hover={false}>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck className="text-red-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Error Loading Data</h3>
              <p className="text-red-500 mb-4">{error}</p>
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
          
          <GlassCard hover={false}>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck className="text-slate-400" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No Reviewed Candidates</h3>
              <p className="text-slate-600 mb-4">
                No candidates have been reviewed for <strong>{decodedRole}</strong> yet.
              </p>
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </GlassCard>
        </div>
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
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
              <ClipboardCheck size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">{decodedRole}</h1>
              <p className="text-slate-600 mb-4">
                Reviewed candidates with salary expectations and interview details
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium text-sm flex items-center gap-1">
                  <ClipboardCheck size={14} />
                  {candidates.length} Reviewed {candidates.length === 1 ? 'Candidate' : 'Candidates'}
                </span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium text-sm flex items-center gap-1">
                  <Calendar size={14} />
                  {candidates.filter(c => c.interviewDate).length} Interview{candidates.filter(c => c.interviewDate).length !== 1 ? 's' : ''} Scheduled
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-medium text-sm">
                  Most Recent First
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Candidates Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard hover={false}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      #
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Candidate
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Salary Expectation
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Interview Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                      Time Slot
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {candidates.map((candidate, index) => (
                    <motion.tr
                      key={candidate.applicationId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      {/* Row Number */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
                          {index + 1}
                        </div>
                      </td>
                      
                      {/* Candidate Name */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-medium">
                            {candidate.firstName?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {candidate.firstName} {candidate.lastName}
                            </p>
                            <p className="text-xs text-slate-500">ID: {candidate.applicationId}</p>
                          </div>
                        </div>
                      </td>
                      
                      {/* Contact Information */}
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Mail size={14} className="text-slate-400" />
                            <span className="truncate max-w-[200px]">{candidate.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Phone size={14} className="text-slate-400" />
                            <span>{candidate.contact}</span>
                          </div>
                        </div>
                      </td>
                      
                      {/* Salary Expectation */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <DollarSign size={16} className="text-green-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">
                              {formatSalary(candidate.salaryRequirement)}
                            </p>
                            <p className="text-xs text-slate-500">Expected</p>
                          </div>
                        </div>
                      </td>
                      
                      {/* Interview Date */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className={candidate.interviewDate ? 'text-blue-600' : 'text-slate-400'} />
                          <div>
                            <p className={`font-medium ${candidate.interviewDate ? 'text-slate-900' : 'text-slate-500'}`}>
                              {formatDate(candidate.interviewDate)}
                            </p>
                          </div>
                        </div>
                      </td>
                      
                      {/* Time Slot */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Clock size={16} className={candidate.interviewTimeSlot ? 'text-purple-600' : 'text-slate-400'} />
                          <div>
                            <p className={`font-medium ${candidate.interviewTimeSlot ? 'text-slate-900' : 'text-slate-500'}`}>
                              {formatTimeSlot(candidate.interviewTimeSlot)}
                            </p>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Showing {candidates.length} reviewed candidate{candidates.length !== 1 ? 's' : ''} for {decodedRole}
              </p>
              <button
                onClick={() => navigate('/admin/dashboard')}
                className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
};

export default ReviewedApplicantsForRole;
