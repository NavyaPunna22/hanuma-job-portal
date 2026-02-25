import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Users,
  LogOut,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ExternalLink,
  Award,
  TrendingUp,
  Zap,
  Loader2,
  Mail,
  Phone,
  Calendar,
  Shield,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import GlassCard from '../components/GlassCard';
import LogoutModal from '../components/LogoutModal';
import { applicationAPI, userAPI } from '../services/api';
import { jobRoles } from '../data/jobRoles';

const roleOptions = ['Roles', ...jobRoles.map(role => role.title)];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeMenu, setActiveMenu] = useState('applications');
  const [filterRole, setFilterRole] = useState('Roles');
  const [filterExperience, setFilterExperience] = useState('Years of Exp');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isExpDropdownOpen, setIsExpDropdownOpen] = useState(false);
  const [customMinExp, setCustomMinExp] = useState('');
  const [customMaxExp, setCustomMaxExp] = useState('');
  const [applications, setApplications] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState(null);
  const [applicationsError, setApplicationsError] = useState(null);
  const itemsPerPage = 10;

  // Load applications from MySQL database
  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        setApplicationsError(null);
        console.log('[AdminDashboard] ========================================');
        console.log('[AdminDashboard] Fetching applications from MySQL database...');
        console.log('[AdminDashboard] API Call: GET /api/applications/admin');
        console.log('[AdminDashboard] MySQL Query: SELECT * FROM job_applications');

        const response = await applicationAPI.getAllAdmin();
        console.log('[AdminDashboard] Raw API Response:', response);

        const data = response.data?.data?.content || response.data?.data || response.data?.content || response.data || [];
        console.log('[AdminDashboard] Parsed data:', data);
        console.log(`[AdminDashboard] Retrieved ${data.length} applications from MySQL job_applications table`);

        const mappedApplications = data.map(app => {
          console.log('[AdminDashboard] Mapping application:', app);
          return {
            id: app.id,
            name: app.fullName,
            email: app.email,
            mobile: app.phoneNumber || app.mobileNumber,
            role: app.roleApplied,
            experience: app.yearsOfExperience,
            resumeFile: app.resumeFilePath,
            resumeUrl: app.resumeFilePath ? `http://localhost:8083/uploads/${app.resumeFilePath}` : null,
            status: app.applicationStatus,
            appliedAt: app.appliedAt,
          };
        });

        setApplications(mappedApplications);
        console.log('[AdminDashboard] Applications state updated with', mappedApplications.length, 'records');
        console.log('[AdminDashboard] ========================================');
      } catch (error) {
        console.error('[AdminDashboard] ========================================');
        console.error('[AdminDashboard] ERROR fetching applications:', error);
        console.error('[AdminDashboard] Error response:', error.response?.data);
        console.error('[AdminDashboard] ========================================');
        setApplicationsError(error.message || 'Failed to load applications');
        toast.error('Failed to load applications from database');
        setApplications([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  // Load users from MySQL database
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setIsLoadingUsers(true);
        setUsersError(null);
        console.log('[AdminDashboard] ========================================');
        console.log('[AdminDashboard] Fetching users from MySQL database...');
        console.log('[AdminDashboard] API Call: GET /api/users');
        console.log('[AdminDashboard] MySQL Query: SELECT * FROM users');

        const response = await userAPI.getAll();
        console.log('[AdminDashboard] Raw Users API Response:', response);

        const data = response.data?.data || response.data || [];
        console.log('[AdminDashboard] Parsed users data:', data);
        console.log(`[AdminDashboard] Retrieved ${data.length} users from MySQL users table`);

        const mappedUsers = data.map(user => {
          console.log('[AdminDashboard] Mapping user:', user);
          return {
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            mobileNumber: user.mobileNumber,
            role: user.role,
            createdAt: user.createdAt,
          };
        });

        setUsers(mappedUsers);
        console.log('[AdminDashboard] Users state updated with', mappedUsers.length, 'records');
        console.log('[AdminDashboard] ========================================');
      } catch (error) {
        console.error('[AdminDashboard] ========================================');
        console.error('[AdminDashboard] ERROR fetching users:', error);
        console.error('[AdminDashboard] Error response:', error.response?.data);
        console.error('[AdminDashboard] ========================================');
        setUsersError(error.message || 'Failed to load users');
        setUsers([]);
      } finally {
        setIsLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  // All applications (no demo data)
  const allApplications = useMemo(() => {
    return applications;
  }, [applications]);

  // Generate dynamic experience ranges (0-10 years, all combinations)
  const generateExperienceRanges = () => {
    const ranges = ['Years of Exp'];
    for (let min = 0; min <= 9; min++) {
      for (let max = min + 1; max <= 10; max++) {
        ranges.push(`${min}-${max} years`);
      }
    }
    return ranges;
  };

  const experienceRanges = useMemo(() => generateExperienceRanges(), []);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filterRole, filterExperience]);

  // Apply custom experience range
  const applyCustomRange = () => {
    const min = parseInt(customMinExp) || 0;
    const max = parseInt(customMaxExp) || 10;
    if (min <= max) {
      setFilterExperience(`${min}-${max} years`);
      setIsExpDropdownOpen(false);
    }
  };

  // Handle experience dropdown selection
  const handleExpSelect = (value) => {
    setFilterExperience(value);
    setIsExpDropdownOpen(false);
    setCustomMinExp('');
    setCustomMaxExp('');
  };

  // Parse experience filter to get min/max range
  const parseExperienceRange = (filter) => {
    if (filter === 'Years of Exp') return { min: 0, max: Infinity };
    const match = filter.match(/(\d+)-(\d+)/);
    if (match) {
      return { min: parseInt(match[1]), max: parseInt(match[2]) };
    }
    return { min: 0, max: Infinity };
  };

  // Filter applications
  const filteredApplications = useMemo(() => {
    return allApplications.filter((app) => {
      const matchesRole =
        filterRole === 'Roles' || app.role === filterRole;

      const matchesExperience = () => {
        if (filterExperience === 'Years of Exp') return true;
        const { min, max } = parseExperienceRange(filterExperience);
        return app.experience >= min && app.experience <= max;
      };

      return matchesRole && matchesExperience();
    });
  }, [allApplications, filterRole, filterExperience]);

  // Pagination
  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentApplications = filteredApplications.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handleLogout = () => {
    setShowLogoutModal(true);
  };

  const confirmLogout = async () => {
    setIsLoggingOut(true);
    try {
      // Simulate logout processing (if any async operations needed)
      await new Promise(resolve => setTimeout(resolve, 500));
      logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
      setIsLoggingOut(false);
    }
  };

  const closeLogoutModal = () => {
    if (!isLoggingOut) {
      setShowLogoutModal(false);
    }
  };

  const handleRefreshApplications = async () => {
    setIsRefreshing(true);
    try {
      console.log('[AdminDashboard] ========================================');
      console.log('[AdminDashboard] REFRESH: Fetching applications from MySQL...');
      console.log('[AdminDashboard] API Call: GET /api/applications/admin');
      console.log('[AdminDashboard] MySQL Query: SELECT * FROM job_applications');

      const response = await applicationAPI.getAllAdmin();
      console.log('[AdminDashboard] REFRESH Raw Response:', response);

      const data = response.data?.data?.content || response.data?.data || response.data?.content || response.data || [];
      console.log('[AdminDashboard] REFRESH Parsed data:', data);

      const mappedApplications = data.map(app => ({
        id: app.id,
        name: app.fullName,
        email: app.email,
        mobile: app.phoneNumber || app.mobileNumber,
        role: app.roleApplied,
        experience: app.yearsOfExperience,
        resumeFile: app.resumeFilePath,
        resumeUrl: app.resumeFilePath ? `http://localhost:8083/uploads/${app.resumeFilePath}` : null,
        status: app.applicationStatus,
        appliedAt: app.appliedAt,
      }));

      setApplications(mappedApplications);
      console.log(`[AdminDashboard] REFRESH: Updated with ${mappedApplications.length} applications from MySQL`);
      console.log('[AdminDashboard] ========================================');

      toast.success(`Refreshed ${data.length} applications from database`);
    } catch (error) {
      console.error('[AdminDashboard] REFRESH ERROR:', error);
      toast.error('Failed to refresh applications');
    } finally {
      setIsRefreshing(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'reviewed':
        return 'bg-blue-100 text-blue-800';
      case 'accepted':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="w-64 bg-white/80 backdrop-blur-xl border-r border-white/20 flex flex-col h-screen sticky top-0"
      >
        <div className="p-6 pb-4 flex-shrink-0">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
            Job Portal
          </h2>
          <p className="text-sm text-slate-600 mt-1">Admin Panel</p>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-2 space-y-2">
          <button
            onClick={() => setActiveMenu('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeMenu === 'dashboard'
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <LayoutDashboard size={20} />
            <span className="font-medium">Dashboard</span>
          </button>

          <button
            onClick={() => setActiveMenu('applications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeMenu === 'applications'
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <FileText size={20} />
            <span className="font-medium">Applications</span>
          </button>

          <button
            onClick={() => setActiveMenu('users')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeMenu === 'users'
                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Users size={20} />
            <span className="font-medium">Users</span>
          </button>
        </nav>

        <div className="p-6 pt-4 flex-shrink-0 border-t border-slate-200/50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              {activeMenu === 'dashboard' && 'Dashboard'}
              {activeMenu === 'applications' && 'Job Applications'}
              {activeMenu === 'users' && 'Users Management'}
            </h1>
            <p className="text-slate-600">
              Welcome back, {user?.name}! Here's what's happening today.
            </p>
          </div>

          {/* Stats Cards */}
          {activeMenu === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {[
                  { label: 'Total Applications', value: applications.length, color: 'from-blue-500 to-cyan-500', icon: FileText },
                  { label: 'Qualified Candidates', value: applications.filter(app => app.experience >= 3).length, color: 'from-green-500 to-emerald-500', icon: Award },
                  { label: 'Average Experience', value: applications.length > 0 ? `${Math.round(applications.reduce((sum, app) => sum + (app.experience || 0), 0) / applications.length)} years` : '0 years', color: 'from-yellow-500 to-orange-500', icon: TrendingUp },
                  { label: 'Active Roles', value: jobRoles.length, color: 'from-purple-500 to-pink-500', icon: LayoutDashboard },
                ].map((stat, index) => (
                  <GlassCard key={index} hover className="text-center">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} mx-auto mb-3 flex items-center justify-center`}>
                      <stat.icon className="text-white" size={24} />
                    </div>
                    <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-sm text-slate-600 mt-1">{stat.label}</p>
                  </GlassCard>
                ))}
              </div>

              {/* Qualified Applications Link */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mb-8"
              >
                <GlassCard hover>
                  <div className="flex items-center justify-between p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                        <Award size={32} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          View Qualified Applications
                        </h3>
                        <p className="text-slate-600 text-sm mt-1">
                          Browse experienced candidates across all open positions
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => navigate('/admin/qualified-applications')}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all"
                    >
                      View Now
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            </>
          )}

          {/* Applications Table - Data from MySQL job_applications table */}
          {activeMenu === 'applications' && (
            <GlassCard hover={false}>
              {/* Loading State */}
              {isLoading && (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="animate-spin text-primary-500 mb-4" size={48} />
                  <p className="text-slate-600">Loading applications from MySQL database...</p>
                  <p className="text-sm text-slate-400 mt-2">Query: SELECT * FROM job_applications</p>
                </div>
              )}

              {/* Error State */}
              {applicationsError && !isLoading && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FileText className="text-red-500" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Error Loading Applications</h3>
                  <p className="text-red-500 mb-4">{applicationsError}</p>
                  <button
                    onClick={handleRefreshApplications}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Applications Content */}
              {!isLoading && !applicationsError && (
                <>
                  {/* Filters and Refresh Row */}
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    {/* Left Group: Filters */}
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <select
                          value={filterRole}
                          onChange={(e) => setFilterRole(e.target.value)}
                          className="pl-11 pr-10 py-3 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all appearance-none cursor-pointer"
                        >
                          {roleOptions.map((role) => (
                            <option key={role} value={role}>
                              {role}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                      </div>

                      <div className="relative">
                        <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10" size={18} />
                        <button
                          onClick={() => setIsExpDropdownOpen(!isExpDropdownOpen)}
                          className="pl-11 pr-10 py-3 rounded-xl border border-slate-200 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all cursor-pointer text-left w-full"
                        >
                          {filterExperience}
                        </button>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none z-10" size={18} />

                        {isExpDropdownOpen && (
                          <>
                            <div
                              className="fixed inset-0 z-20"
                              onClick={() => setIsExpDropdownOpen(false)}
                            />
                            <div className="absolute top-full left-0 mt-2 w-full max-w-xs bg-white rounded-xl border border-slate-200 shadow-lg z-30 max-h-96 overflow-y-auto">
                              {/* Custom Range Input */}
                              <div className="p-3 border-b border-slate-200 bg-slate-50">
                                <p className="text-xs font-semibold text-slate-700 mb-2">Custom Range</p>
                                <div className="flex gap-2 items-center">
                                  <input
                                    type="number"
                                    placeholder="Min"
                                    value={customMinExp}
                                    onChange={(e) => setCustomMinExp(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') applyCustomRange();
                                    }}
                                    className="w-20 px-2 py-1.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    min="0"
                                    max="10"
                                  />
                                  <span className="text-slate-500">-</span>
                                  <input
                                    type="number"
                                    placeholder="Max"
                                    value={customMaxExp}
                                    onChange={(e) => setCustomMaxExp(e.target.value)}
                                    onClick={(e) => e.stopPropagation()}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') applyCustomRange();
                                    }}
                                    className="w-20 px-2 py-1.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                    min="0"
                                    max="10"
                                  />
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      applyCustomRange();
                                    }}
                                    className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                                  >
                                    Apply
                                  </button>
                                </div>
                              </div>

                              {/* Predefined Ranges */}
                              <div className="py-1">
                                {experienceRanges.map((range) => (
                                  <button
                                    key={range}
                                    onClick={() => handleExpSelect(range)}
                                    className={`w-full px-4 py-2 text-left text-sm hover:bg-slate-50 transition-colors ${
                                      filterExperience === range ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-700'
                                    }`}
                                  >
                                    {range}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>

                      {/* Database Status Indicator */}
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        MySQL: job_applications ({applications.length})
                      </div>
                    </div>

                    {/* Right Group: Refresh Button */}
                    <button
                      onClick={handleRefreshApplications}
                      disabled={isRefreshing}
                      className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center gap-2"
                    >
                      {isRefreshing ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Refreshing...
                        </>
                      ) : (
                        <>
                          <Zap size={18} />
                          Refresh from DB
                        </>
                      )}
                    </button>
                  </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50 sticky top-0">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Phone Number
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Experience
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                        Resume
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <AnimatePresence>
                      {currentApplications.length > 0 ? (
                        currentApplications.map((app, index) => (
                          <motion.tr
                            key={app.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ delay: index * 0.05 }}
                            className="hover:bg-slate-50 transition-colors"
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="font-medium text-slate-900">{app.name}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                              {app.email}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                              {app.mobile}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                              {app.role}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                              {app.experience} years
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <button
                                onClick={() => {
                                  console.log('[AdminDashboard] Opening resume for application:', app.id);
                                  if (app.resumeBase64) {
                                    try {
                                      console.log('[AdminDashboard] Resume type:', app.resumeType);
                                      console.log('[AdminDashboard] Resume file:', app.resumeFile);

                                      // Convert base64 to blob for better browser preview support
                                      const byteString = atob(app.resumeBase64.split(',')[1]);
                                      const mimeType = app.resumeType || 'application/pdf';
                                      const ab = new ArrayBuffer(byteString.length);
                                      const ia = new Uint8Array(ab);

                                      for (let i = 0; i < byteString.length; i++) {
                                        ia[i] = byteString.charCodeAt(i);
                                      }

                                      const blob = new Blob([ab], { type: mimeType });
                                      const blobUrl = URL.createObjectURL(blob);

                                      // Open in new tab for preview
                                      const previewWindow = window.open(blobUrl, '_blank');

                                      if (previewWindow) {
                                        console.log('[AdminDashboard] Resume opened in preview mode');
                                        toast.success('Resume opened for preview');

                                        // Clean up blob URL after window is loaded
                                        previewWindow.onload = () => {
                                          setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
                                        };
                                      } else {
                                        // Popup blocked - fallback to direct base64 URL
                                        window.open(app.resumeBase64, '_blank');
                                        toast.success('Resume opened for preview');
                                      }
                                    } catch (error) {
                                      console.error('[AdminDashboard] Error opening resume:', error);
                                      toast.error('Failed to open resume. The file may be corrupted.');
                                    }
                                  } else if (app.resumeUrl && app.resumeUrl !== '#') {
                                    // Fallback for old demo data with valid URLs
                                    console.log('[AdminDashboard] Opening resume URL:', app.resumeUrl);
                                    window.open(app.resumeUrl, '_blank');
                                  } else {
                                    console.warn('[AdminDashboard] No resume available for application:', app.id);
                                    toast.error('Resume not available for this application');
                                  }
                                }}
                                disabled={!app.resumeBase64 && (!app.resumeUrl || app.resumeUrl === '#')}
                                className={`px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 ${
                                  !app.resumeBase64 && (!app.resumeUrl || app.resumeUrl === '#') ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                              >
                                <Download size={14} />
                                View Resume
                              </button>
                            </td>
                          </motion.tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="px-6 py-12 text-center">
                            <div className="flex flex-col items-center justify-center gap-3">
                              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                                <FileText className="text-slate-400" size={32} />
                              </div>
                              <p className="text-slate-600 font-medium">No applications found</p>
                              <p className="text-sm text-slate-500">
                                Try adjusting your filter criteria
                              </p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {filteredApplications.length > 0 && (
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm text-slate-600">
                    Showing {startIndex + 1} to{' '}
                    {Math.min(startIndex + itemsPerPage, filteredApplications.length)} of{' '}
                    {filteredApplications.length} results
                  </p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronLeft size={20} />
                    </button>

                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i + 1}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`px-4 py-2 rounded-lg transition-all ${
                          currentPage === i + 1
                            ? 'bg-primary-500 text-white'
                            : 'border border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}

                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              )}
              </>
              )}
            </GlassCard>
          )}

          {/* Users Section - Data from MySQL users table */}
          {activeMenu === 'users' && (
            <GlassCard>
              {/* Loading State */}
              {isLoadingUsers && (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="animate-spin text-primary-500 mb-4" size={48} />
                  <p className="text-slate-600">Loading users from MySQL database...</p>
                  <p className="text-sm text-slate-400 mt-2">Query: SELECT * FROM users</p>
                </div>
              )}

              {/* Error State */}
              {usersError && !isLoadingUsers && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="text-red-500" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">Error Loading Users</h3>
                  <p className="text-red-500 mb-4">{usersError}</p>
                  <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Users Table */}
              {!isLoadingUsers && !usersError && (
                <>
                  <div className="mb-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        Users from MySQL Database
                      </h3>
                      <p className="text-sm text-slate-500">
                        Data source: SELECT * FROM users | Total: {users.length} records
                      </p>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      Live MySQL Data
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                            ID
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                            Full Name
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                            Email
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                            Mobile Number
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                            Role
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-700 uppercase tracking-wider">
                            Created At
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {users.length > 0 ? (
                          users.map((userData, index) => (
                            <motion.tr
                              key={userData.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="hover:bg-slate-50 transition-colors"
                            >
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                #{userData.id}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white text-sm font-medium">
                                    {userData.fullName?.charAt(0)?.toUpperCase() || 'U'}
                                  </div>
                                  <span className="font-medium text-slate-900">{userData.fullName}</span>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                  <Mail size={14} className="text-slate-400" />
                                  {userData.email}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                  <Phone size={14} className="text-slate-400" />
                                  {userData.mobileNumber || 'N/A'}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                                  userData.role === 'ADMIN'
                                    ? 'bg-purple-100 text-purple-700'
                                    : 'bg-blue-100 text-blue-700'
                                }`}>
                                  <Shield size={12} />
                                  {userData.role}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center gap-2 text-sm text-slate-600">
                                  <Calendar size={14} className="text-slate-400" />
                                  {userData.createdAt ? new Date(userData.createdAt).toLocaleDateString() : 'N/A'}
                                </div>
                              </td>
                            </motion.tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="6" className="px-6 py-12 text-center">
                              <div className="flex flex-col items-center justify-center gap-3">
                                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                                  <Users className="text-slate-400" size={32} />
                                </div>
                                <p className="text-slate-600 font-medium">No users found in database</p>
                                <p className="text-sm text-slate-500">
                                  The users table is empty. Register some users to see them here.
                                </p>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {users.length > 0 && (
                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <p className="text-sm text-slate-500">
                        Showing {users.length} user(s) from MySQL database
                      </p>
                    </div>
                  )}
                </>
              )}
            </GlassCard>
          )}
        </motion.div>
      </div>

      {/* Logout Confirmation Modal */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={closeLogoutModal}
        onConfirm={confirmLogout}
        isLoading={isLoggingOut}
      />
    </div>
  );
};

export default AdminDashboard;
