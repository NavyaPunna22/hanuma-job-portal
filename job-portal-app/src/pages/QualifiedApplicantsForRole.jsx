import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Mail,
  Phone,
  Award,
  TrendingUp,
  Download,
  Briefcase,
  Target
} from 'lucide-react';
import toast from 'react-hot-toast';
import { applicationAPI } from '../services/api';
import GlassCard from '../components/GlassCard';

const QualifiedApplicantsForRole = () => {
  const { roleTitle } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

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
                      </div>

                      {/* Applicant Info */}
                      <div className="flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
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
                          <div className="flex gap-2">
                            <button 
                              onClick={() => {
                                console.log('[QualifiedApplicants] Opening resume for applicant:', applicant.id);
                                if (applicant.resumeBase64) {
                                  try {
                                    // Convert base64 to blob for better browser preview support
                                    const byteString = atob(applicant.resumeBase64.split(',')[1]);
                                    const mimeType = applicant.resumeType || 'application/pdf';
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
                                      console.log('[QualifiedApplicants] Resume opened in preview mode');
                                      toast.success('Resume opened for preview');
                                      
                                      // Clean up blob URL after window is loaded
                                      previewWindow.onload = () => {
                                        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
                                      };
                                    } else {
                                      // Popup blocked - fallback to direct base64 URL
                                      window.open(applicant.resumeBase64, '_blank');
                                      toast.success('Resume opened for preview');
                                    }
                                  } catch (error) {
                                    console.error('[QualifiedApplicants] Error opening resume:', error);
                                    toast.error('Failed to open resume. The file may be corrupted.');
                                  }
                                } else if (applicant.resumeUrl && applicant.resumeUrl !== '#') {
                                  // Fallback for old demo data with valid URLs
                                  console.log('[QualifiedApplicants] Opening resume URL:', applicant.resumeUrl);
                                  window.open(applicant.resumeUrl, '_blank');
                                } else {
                                  console.warn('[QualifiedApplicants] No resume available for applicant:', applicant.id);
                                  toast.error('Resume not available for this applicant');
                                }
                              }}
                              disabled={!applicant.resumeBase64 && (!applicant.resumeUrl || applicant.resumeUrl === '#')}
                              className={`px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2 ${
                                !applicant.resumeBase64 && (!applicant.resumeUrl || applicant.resumeUrl === '#') ? 'opacity-50 cursor-not-allowed' : ''
                              }`}
                            >
                              <Download size={16} />
                              View Resume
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
      </div>
    </div>
  );
};

export default QualifiedApplicantsForRole;
