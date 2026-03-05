import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ClipboardCheck,
  Users,
  Calendar,
  DollarSign,
  ChevronRight,
  Eye,
  Loader2,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import toast from 'react-hot-toast';
import { salaryDetailsAPI } from '../services/api';

const ReviewedApplications = () => {
  const navigate = useNavigate();
  const [reviewedApplicants, setReviewedApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchReviewedApplicants = async () => {
      try {
        setLoading(true);
        setError(null);
        console.log('[ReviewedApplications] Fetching all reviewed applicants...');
        
        const response = await salaryDetailsAPI.getAllReviewedApplicants();
        console.log('[ReviewedApplications] API Response:', response);
        
        let data = [];
        if (response.data?.data) {
          data = Array.isArray(response.data.data) ? response.data.data : [];
        } else if (Array.isArray(response.data)) {
          data = response.data;
        }
        
        setReviewedApplicants(data);
        console.log('[ReviewedApplications] Loaded', data.length, 'reviewed applicants');
      } catch (error) {
        console.error('[ReviewedApplications] Error fetching applicants:', error);
        setError(error.response?.data?.message || 'Failed to load reviewed applicants');
        toast.error('Failed to load reviewed applicants');
      } finally {
        setLoading(false);
      }
    };

    fetchReviewedApplicants();
  }, []);

  // Group reviewed applications by role and calculate stats
  const roleStats = useMemo(() => {
    const stats = {};
    
    reviewedApplicants.forEach(app => {
      const role = app.roleApplied;
      if (!stats[role]) {
        stats[role] = {
          count: 0,
          totalSalary: 0,
          interviewsScheduled: 0,
          candidates: []
        };
      }
      stats[role].count++;
      stats[role].totalSalary += parseFloat(app.salaryRequirement) || 0;
      if (app.interviewDate) {
        stats[role].interviewsScheduled++;
      }
      stats[role].candidates.push(app);
    });

    // Calculate average salary for each role
    Object.keys(stats).forEach(role => {
      stats[role].avgSalary = stats[role].count > 0 
        ? (stats[role].totalSalary / stats[role].count).toFixed(0)
        : 0;
    });

    return stats;
  }, [reviewedApplicants]);

  const handleViewCandidates = (roleTitle) => {
    navigate(`/admin/reviewed/${encodeURIComponent(roleTitle)}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex items-center justify-center">
        <div className="flex flex-col items-center">
          <Loader2 className="animate-spin text-primary-500 mb-4" size={48} />
          <p className="text-slate-600">Loading reviewed applicants...</p>
        </div>
      </div>
    );
  }

  if (error) {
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
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck className="text-red-500" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Error Loading Data</h3>
              <p className="text-red-500 mb-4">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Retry
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    );
  }

  if (reviewedApplicants.length === 0) {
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
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No Reviewed Applicants Yet</h3>
              <p className="text-slate-600 mb-4">
                Candidates will appear here after you add salary expectations and interview details from the Qualified Applicants page.
              </p>
              <button
                onClick={() => navigate('/admin/qualified-applications')}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
              >
                Go to Qualified Applicants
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
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl shadow-lg">
              <ClipboardCheck size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Reviewed Applicants</h1>
              <p className="text-slate-600 mt-1">
                Candidates with salary expectations and interview schedules - {reviewedApplicants.length} total reviewed
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <GlassCard>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-teal-100 rounded-xl">
                <ClipboardCheck size={24} className="text-teal-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Active Roles</p>
                <p className="text-2xl font-bold text-slate-900">
                  {Object.keys(roleStats).length}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Users size={24} className="text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Reviewed</p>
                <p className="text-2xl font-bold text-slate-900">
                  {reviewedApplicants.length}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Calendar size={24} className="text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Interviews Scheduled</p>
                <p className="text-2xl font-bold text-slate-900">
                  {reviewedApplicants.filter(app => app.interviewDate).length}
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Role Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-900">Reviewed by Job Role</h2>
            <p className="text-sm text-slate-600 mt-1">Click on a role to view detailed candidate information</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(roleStats).map(([roleTitle, stats], index) => (
              <motion.div
                key={roleTitle}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * index }}
              >
                <GlassCard hover className="h-full">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">
                          {roleTitle}
                        </h3>
                        <p className="text-sm text-slate-600 flex items-center gap-1">
                          <Users size={14} />
                          {stats.count} candidate{stats.count !== 1 ? 's' : ''} reviewed
                        </p>
                      </div>
                      <div className="p-2 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg shadow-md">
                        <ClipboardCheck size={20} className="text-white" />
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-100">
                        <div className="flex items-center gap-2">
                          <DollarSign size={16} className="text-green-600" />
                          <span className="text-sm text-slate-700">Avg Salary</span>
                        </div>
                        <span className="font-bold text-green-700">
                          ${stats.avgSalary}
                        </span>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-100">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-blue-600" />
                          <span className="text-sm text-slate-700">Interviews</span>
                        </div>
                        <span className="font-bold text-blue-700">
                          {stats.interviewsScheduled}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleViewCandidates(roleTitle)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white rounded-xl font-medium transition-all shadow-md hover:shadow-lg hover:scale-105"
                    >
                      <Eye size={18} />
                      <span>View Candidates</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ReviewedApplications;
