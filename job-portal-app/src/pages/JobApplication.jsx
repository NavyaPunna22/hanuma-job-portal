import { useState, useEffect, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Briefcase, Award, LogOut, MapPin, Sparkles, AlertCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import InputField from '../components/InputField';
import TextAreaField from '../components/TextAreaField';
import Dropdown from '../components/Dropdown';
import UploadBox from '../components/UploadBox';
import Checkbox from '../components/Checkbox';
import GradientButton from '../components/GradientButton';
import LogoutModal from '../components/LogoutModal';
import { applicationAPI } from '../services/api';

const roleOptions = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'fullstack', label: 'Full Stack Developer' },
  { value: 'devops', label: 'DevOps Engineer' },
  { value: 'qa', label: 'QA Engineer' },
  { value: 'ui-ux', label: 'UI/UX Designer' },
];

const JobApplication = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [resume, setResume] = useState(null);
  const [showErrorBanner, setShowErrorBanner] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const formTopRef = useRef(null);
  const fieldRefs = useRef({});
  
  const { control, handleSubmit, setValue, formState: { errors } } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phoneNumber: '',
      role: '',
      experience: '',
      address: '',
      consentAccepted: false
    }
  });

  useEffect(() => {
    // Auto-fill user data if available
    if (user) {
      console.log('[JobApplication] Auto-filling form with user data:', {
        name: user.name,
        email: user.email,
        mobile: user.mobile
      });
      setValue('fullName', user.name || '');
      setValue('email', user.email || '');
      setValue('phoneNumber', user.mobile || '');
    } else {
      console.warn('[JobApplication] No user data available for auto-fill');
    }
  }, [user, setValue]);

  const onSubmit = async (data) => {
    // Hide error banner on new submit attempt
    setShowErrorBanner(false);

    if (!resume) {
      toast.error('Please upload your resume');
      return;
    }

    // Validate file size (max 5MB for backend upload)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (resume.size > maxSize) {
      toast.error('Resume file size must be less than 5MB');
      return;
    }

    setIsLoading(true);
    try {
      console.log('[JobApplication] Starting submission:', {
        fullName: data.fullName,
        email: data.email,
        phoneNumber: data.phoneNumber,
        role: data.role,
        experience: data.experience,
        address: data.address,
        consentAccepted: data.consentAccepted,
        resumeSize: `${(resume.size / 1024).toFixed(2)} KB`
      });

      console.log('[JobApplication] Current user from context:', {
        name: user?.name,
        email: user?.email,
        mobile: user?.mobile
      });

      // Convert role value to label
      const selectedRole = roleOptions.find(opt => opt.value === data.role);
      const roleLabel = selectedRole ? selectedRole.label : data.role;

      // Prepare FormData for multipart/form-data submission
      const formData = new FormData();
      formData.append('fullName', data.fullName);
      formData.append('email', data.email);
      formData.append('phoneNumber', data.phoneNumber);
      formData.append('roleApplied', roleLabel);
      formData.append('yearsOfExperience', parseInt(data.experience));
      formData.append('address', data.address);
      formData.append('consentAccepted', data.consentAccepted);
      formData.append('resume', resume);

      console.log('[JobApplication] Submitting application to backend with role:', roleLabel);

      // Submit application to backend API
      const response = await applicationAPI.create(formData);
      
      console.log('[JobApplication] Application submitted successfully:', response.data);
      toast.success(`Application submitted successfully!`);
      
      // Reset form
      setResume(null);
      setValue('fullName', user?.name || '');
      setValue('email', user?.email || '');
      setValue('phoneNumber', user?.mobile || '');
      setValue('role', '');
      setValue('experience', '');
      setValue('address', '');
      setValue('consentAccepted', false);
      
    } catch (error) {
      console.error('[JobApplication] Submission error:', error);
      
      // Handle validation errors from backend
      if (error.response?.status === 400 && error.response?.data?.data) {
        const backendErrors = error.response.data.data;
        Object.entries(backendErrors).forEach(([field, message]) => {
          toast.error(`${field}: ${message}`);
        });
      } else {
        toast.error('Failed to submit application. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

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

  const scrollToField = (fieldName) => {
    const fieldRef = fieldRefs.current[fieldName];
    if (fieldRef) {
      fieldRef.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Focus the field after scrolling
      setTimeout(() => {
        const input = fieldRef.querySelector('input, textarea, select');
        if (input) input.focus();
      }, 500);
    }
  };

  const getFieldLabel = (fieldName) => {
    const labels = {
      fullName: 'Full Name',
      email: 'Email Address',
      phoneNumber: 'Phone Number',
      role: 'Role Applying For',
      experience: 'Years of Experience',
      address: 'Address',
      consentAccepted: 'Consent Confirmation'
    };
    return labels[fieldName] || fieldName;
  };

  // Show error banner when there are validation errors
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      setShowErrorBanner(true);
      // Scroll to top of form
      if (formTopRef.current) {
        formTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [errors]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-violet-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-blue-200/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">
                Job Application
              </h1>
              <p className="text-slate-600 text-sm sm:text-base">
                Welcome back, <span className="font-semibold text-indigo-600">{user?.name}</span>
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-slate-900 bg-white/60 backdrop-blur-sm hover:bg-white/80 rounded-xl transition-all duration-200 font-medium border border-slate-200/50 hover:border-slate-300 shadow-sm"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </motion.div>

        {/* Application Form */}
        <motion.div
          ref={formTopRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="bg-white/40 backdrop-blur-2xl rounded-2xl shadow-xl shadow-slate-200/50 p-6 sm:p-10 border border-white/60">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Error Banner */}
              <AnimatePresence>
                {showErrorBanner && Object.keys(errors).length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-red-50 border-2 border-red-300 rounded-xl p-4 sm:p-5"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={22} />
                      <div className="flex-1">
                        <h3 className="text-red-800 font-semibold text-base mb-2">
                          Please fix the following errors:
                        </h3>
                        <ul className="space-y-2">
                          {Object.entries(errors).map(([fieldName, error]) => (
                            <li key={fieldName}>
                              <button
                                type="button"
                                onClick={() => scrollToField(fieldName)}
                                className="text-left text-red-700 hover:text-red-900 text-sm hover:underline transition-colors flex items-start gap-2 group"
                              >
                                <span className="text-red-500 group-hover:text-red-700">•</span>
                                <span>
                                  <span className="font-medium">{getFieldLabel(fieldName)}:</span>{' '}
                                  {error.message}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowErrorBanner(false)}
                        className="text-red-600 hover:text-red-800 transition-colors flex-shrink-0"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Form Heading */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-slate-800 mb-1">
                  Fill your details given below
                </h2>
                <p className="text-sm text-slate-500">All fields are required unless specified</p>
              </div>

              {/* Form Fields - Unified Layout */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Full Name */}
                <div ref={el => fieldRefs.current.fullName = el}>
                  <Controller
                    name="fullName"
                    control={control}
                    rules={{ required: 'Full name is required' }}
                    render={({ field }) => (
                      <InputField
                        label="Full Name"
                        icon={User}
                        error={errors.fullName?.message}
                        value={field.value}
                        onChange={field.onChange}
                        disabled={!!user?.name}
                      />
                    )}
                  />
                </div>

                {/* Email */}
                <div ref={el => fieldRefs.current.email = el}>
                  <Controller
                    name="email"
                    control={control}
                    rules={{
                      required: 'Email is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Invalid email address'
                      }
                    }}
                    render={({ field }) => (
                      <InputField
                        label="Email Address"
                        type="email"
                        icon={Mail}
                        error={errors.email?.message}
                        value={field.value}
                        onChange={field.onChange}
                        disabled={!!user?.email}
                      />
                    )}
                  />
                </div>

                {/* Phone Number */}
                <div ref={el => fieldRefs.current.phoneNumber = el}>
                  <Controller
                    name="phoneNumber"
                    control={control}
                    rules={{
                      required: 'Phone number is required',
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: 'Invalid phone number (10 digits)'
                      }
                    }}
                    render={({ field }) => (
                      <InputField
                        label="Phone Number"
                        type="tel"
                        icon={Phone}
                        error={errors.phoneNumber?.message}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                {/* Role */}
                <div ref={el => fieldRefs.current.role = el}>
                  <Controller
                    name="role"
                    control={control}
                    rules={{ required: 'Please select a role' }}
                    render={({ field }) => (
                      <Dropdown
                        label="Role Applying For"
                        icon={Briefcase}
                        options={roleOptions}
                        placeholder="Select a role"
                        error={errors.role?.message}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>

                {/* Years of Experience */}
                <div ref={el => fieldRefs.current.experience = el}>
                  <Controller
                    name="experience"
                    control={control}
                    rules={{
                      required: 'Experience is required',
                      min: {
                        value: 0,
                        message: 'Experience must be a positive number'
                      },
                      validate: value => 
                        Number.isInteger(Number(value)) || 'Please enter a whole number'
                    }}
                    render={({ field }) => (
                      <InputField
                        label="Years of Experience"
                        type="number"
                        icon={Award}
                        error={errors.experience?.message}
                        value={field.value}
                        onChange={field.onChange}
                      />
                    )}
                  />
                </div>
              </div>

              {/* Address Field - Full Width */}
              <div ref={el => fieldRefs.current.address = el} className="pt-4">
                <Controller
                  name="address"
                  control={control}
                  rules={{ required: 'Address is required' }}
                  render={({ field }) => (
                    <TextAreaField
                      label="Address"
                      icon={MapPin}
                      error={errors.address?.message}
                      value={field.value}
                      onChange={field.onChange}
                      rows={3}
                      placeholder="Enter your complete address"
                    />
                  )}
                />
              </div>

              {/* Resume Upload */}
              <div className="pt-4">
                <UploadBox
                  onFileSelect={setResume}
                  error={!resume && errors.resume?.message}
                />
              </div>

              {/* Consent Checkbox */}
              <div ref={el => fieldRefs.current.consentAccepted = el} className="pt-4">
                <Controller
                  name="consentAccepted"
                  control={control}
                  rules={{ 
                    required: 'You must accept consent before submitting',
                    validate: value => value === true || 'You must accept consent before submitting'
                  }}
                  render={({ field }) => (
                    <div>
                      <Checkbox
                        label="I confirm that the above details provided are correct and I agree to receive communication regarding this job application via email or message."
                        checked={field.value}
                        onChange={field.onChange}
                        error={errors.consentAccepted?.message}
                      />
                      {errors.consentAccepted && (
                        <p className="mt-2 text-sm text-red-600">{errors.consentAccepted.message}</p>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-8">
                <GradientButton
                  type="submit"
                  fullWidth
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Submitting Application...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      <Sparkles size={20} />
                      Submit Application
                    </div>
                  )}
                </GradientButton>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-center"
        >
          <p className="text-sm text-slate-500">
            Your information is secure and will only be used for recruitment purposes.
          </p>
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

export default JobApplication;
