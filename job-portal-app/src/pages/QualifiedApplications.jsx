import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Briefcase,
  Users,
  TrendingUp,
  MapPin,
  Clock,
  ChevronRight
} from 'lucide-react';
import { applicationAPI } from '../services/api';
import GlassCard from '../components/GlassCard';
import toast from 'react-hot-toast';

const QualifiedApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await applicationAPI.getAllAdmin();
        const data = response.data.content || response.data || [];
        // Filter qualified applications (experience >= 3 years)
        const qualified = data.filter(app => app.yearsOfExperience >= 3);
        setApplications(qualified);
      } catch (error) {
        console.error('Error fetching applications:', error);
        toast.error('Failed to load applications');
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  // Group applications by role
  const qualifiedByRole = applications.reduce((acc, app) => {
    const role = app.roleApplied;
    if (!acc[role]) {
      acc[role] = [];
    }
    acc[role].push(app);
    return acc;
  }, {});

  const handleViewApplicants = (roleTitle) => {
    navigate(`/admin/qualified/${encodeURIComponent(roleTitle)}`);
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
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4 transition-colors"
          >
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
              <TrendingUp size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Qualified Applications</h1>
              <p className="text-slate-600 mt-1">
                Experienced candidates (3+ years) across all job roles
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
              <div className="p-3 bg-indigo-100 rounded-xl">
                <Briefcase size={24} className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Active Roles</p>
                <p className="text-2xl font-bold text-slate-900">
                  {Object.keys(qualifiedByRole).length}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Users size={24} className="text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Qualified Candidates</p>
                <p className="text-2xl font-bold text-slate-900">
                  {Object.values(qualifiedByRole).reduce((sum, r) => sum + r.count, 0)}
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <TrendingUp size={24} className="text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Average Experience</p>
                <p className="text-2xl font-bold text-slate-900">
                  {Object.values(qualifiedByRole).length > 0
                    ? Math.round(
                        Object.values(qualifiedByRole).reduce((sum, r) => sum + r.avgExperience, 0) /
                        Object.values(qualifiedByRole).length * 10
                      ) / 10
                    : 0} yrs
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Job Roles List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          {Object.entries(qualifiedByRole).map(([roleTitle, roleData], index) => {
            const hasQualified = roleData && roleData.count > 0;

            return (
              <motion.div
                key={roleTitle}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <GlassCard>
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                      {/* Role Info */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="p-3 bg-indigo-100 rounded-xl">
                            <Briefcase size={24} className="text-indigo-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-slate-900 mb-1">
                              {roleTitle}
                            </h3>
                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600 mb-3">
                              <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
                                {roleData.count} {roleData.count === 1 ? 'Candidate' : 'Candidates'}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-slate-600">Average Experience:</span>
                              <span className="font-medium text-slate-900">
                                {roleData.avgExperience.toFixed(1)} years
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Stats & Action */}
                      <div className="lg:border-l lg:border-slate-200 lg:pl-6 flex flex-col items-center gap-4 min-w-[200px]">
                        {hasQualified ? (
                          <>
                            <div className="text-center">
                              <p className="text-3xl font-bold text-indigo-600">
                                {roleData.count}
                              </p>
                              <p className="text-sm text-slate-600 mt-1">
                                Qualified Candidates
                              </p>
                              <div className="mt-2 px-3 py-1 bg-green-50 border border-green-200 rounded-full">
                                <p className="text-xs font-medium text-green-700">
                                  Avg Experience: {roleData.avgExperience.toFixed(1)} yrs
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleViewApplicants(roleTitle)}
                              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl w-full justify-center"
                            >
                              <span>View Applicants</span>
                              <ChevronRight size={18} />
                            </button>
                          </>
                        ) : (
                          <div className="text-center opacity-50">
                            <p className="text-2xl font-bold text-slate-400">0</p>
                            <p className="text-sm text-slate-500 mt-1">
                              No Qualified Candidates
                            </p>
                            <button
                              disabled
                              className="mt-4 px-6 py-3 bg-slate-200 text-slate-400 rounded-xl font-medium cursor-not-allowed w-full"
                            >
                              No Applicants
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default QualifiedApplications;
