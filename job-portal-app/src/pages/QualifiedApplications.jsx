import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Briefcase,
  Users,
  TrendingUp,
  MapPin,
  Clock,
  ChevronRight,
  Target,
  Star
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import toast from 'react-hot-toast';
import { jobRoles } from '../data/jobRoles';

const QualifiedApplications = () => {
  const navigate = useNavigate();
  const [qualifiedApps, setQualifiedApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load qualified applications from localStorage (saved by ATS scanning)
    const savedQualified = localStorage.getItem('qualifiedApplications');
    const savedScanStatus = localStorage.getItem('atsScanCompleted');
    
    if (!savedScanStatus || savedScanStatus !== 'true') {
      toast.error('Please run ATS scanning first');
      setTimeout(() => navigate('/admin/dashboard'), 2000);
      return;
    }

    if (savedQualified) {
      try {
        const parsed = JSON.parse(savedQualified);
        setQualifiedApps(parsed);
        console.log('[QualifiedApplications] Loaded', parsed.length, 'qualified applications');
      } catch (error) {
        console.error('[QualifiedApplications] Error parsing qualified apps:', error);
        toast.error('Error loading qualified applications');
      }
    } else {
      toast.error('No qualified applications found');
    }
    setLoading(false);
  }, [navigate]);

  // Group qualified applications by role and calculate stats
  const roleStats = useMemo(() => {
    const stats = {};
    
    qualifiedApps.forEach(app => {
      const role = app.role;
      if (!stats[role]) {
        stats[role] = {
          count: 0,
          totalExp: 0,
          candidates: []
        };
      }
      stats[role].count++;
      stats[role].totalExp += app.experience || 0;
      stats[role].candidates.push(app);
    });

    // Calculate average experience for each role
    Object.keys(stats).forEach(role => {
      stats[role].avgExp = stats[role].count > 0 
        ? (stats[role].totalExp / stats[role].count).toFixed(1) 
        : 0;
    });

    return stats;
  }, [qualifiedApps]);

  // Merge jobRoles data with stats
  const enrichedRoles = useMemo(() => {
    return jobRoles.map(role => ({
      ...role,
      qualifiedCount: roleStats[role.title]?.count || 0,
      avgExp: roleStats[role.title]?.avgExp || 0,
      hasQualified: (roleStats[role.title]?.count || 0) > 0
    }));
  }, [roleStats]);

  const handleViewCandidates = (roleTitle) => {
    navigate(`/admin/qualified/${encodeURIComponent(roleTitle)}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading qualified applications...</p>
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
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg">
              <Target size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">ATS Qualified Applications</h1>
              <p className="text-slate-600 mt-1">
                Top 20% candidates identified through ATS scanning - {qualifiedApps.length} total qualified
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
                  {Object.keys(roleStats).length}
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
                  {qualifiedApps.length}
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
                  {qualifiedApps.length > 0
                    ? (qualifiedApps.reduce((sum, app) => sum + (app.experience || 0), 0) / qualifiedApps.length).toFixed(1)
                    : 0} yrs
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Job Roles Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {enrichedRoles.map((role, index) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <GlassCard hover className="h-full">
                <div className="p-6 flex flex-col h-full">
                  {/* Role Header */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg">
                        <Briefcase size={20} className="text-white" />
                      </div>
                      {role.hasQualified && (
                        <div className="px-3 py-1 bg-green-100 border border-green-200 rounded-full">
                          <p className="text-xs font-semibold text-green-700 flex items-center gap-1">
                            <Star size={12} className="fill-green-700" />
                            Top 20%
                          </p>
                        </div>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {role.title}
                    </h3>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-medium">
                        {role.department}
                      </span>
                      <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-md text-xs font-medium flex items-center gap-1">
                        <MapPin size={12} />
                        {role.location}
                      </span>
                      <span className="px-2 py-1 bg-orange-50 text-orange-700 rounded-md text-xs font-medium flex items-center gap-1">
                        <Clock size={12} />
                        {role.type}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 line-clamp-3 mb-4 flex-grow">
                    {role.description}
                  </p>

                  {/* Stats Box */}
                  <div className={`p-3 rounded-lg mb-4 ${role.hasQualified ? 'bg-green-50 border border-green-200' : 'bg-slate-50 border border-slate-200'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-600 mb-1">Qualified Candidates</p>
                        <p className={`text-2xl font-bold ${role.hasQualified ? 'text-green-700' : 'text-slate-400'}`}>
                          {role.qualifiedCount}
                        </p>
                      </div>
                      {role.hasQualified && (
                        <div className="text-right">
                          <p className="text-xs text-slate-600 mb-1">Avg. Experience</p>
                          <p className="text-lg font-semibold text-slate-800">
                            {role.avgExp} yrs
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  {role.hasQualified ? (
                    <button
                      onClick={() => handleViewCandidates(role.title)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                    >
                      <span>View Candidates</span>
                      <ChevronRight size={18} />
                    </button>
                  ) : (
                    <button
                      disabled
                      className="w-full px-4 py-3 bg-slate-200 text-slate-400 rounded-xl font-medium cursor-not-allowed"
                    >
                      No Qualified Candidates
                    </button>
                  )}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {qualifiedApps.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <GlassCard>
              <div className="p-8">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-slate-400" size={32} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">No Qualified Applications</h3>
                <p className="text-slate-600 mb-4">Run ATS scanning to identify qualified candidates</p>
                <button
                  onClick={() => navigate('/admin/dashboard')}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  Back to Dashboard
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QualifiedApplications;
