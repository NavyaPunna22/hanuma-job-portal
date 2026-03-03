import { useState, useEffect, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Briefcase, Award, LogOut, MapPin, Sparkles, AlertCircle, X, DollarSign, Clock, Building2, IndianRupee } from 'lucide-react';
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
import { submitApplication, ValidationError } from '../services/applicationService';
import { handleError } from '../utils/errorHandler';

const roleOptions = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'fullstack', label: 'Full Stack Developer' },
  { value: 'devops', label: 'DevOps Engineer' },
  { value: 'qa', label: 'QA Engineer' },
  { value: 'ui-ux', label: 'UI/UX Designer' },
];

const currentCtcOptions = [
  { value: '2-4 Lakhs', label: '2-4 Lakhs' },
  { value: '4-6 Lakhs', label: '4-6 Lakhs' },
  { value: '6-8 Lakhs', label: '6-8 Lakhs' },
  { value: '8-10 Lakhs', label: '8-10 Lakhs' },
  { value: '10-12 Lakhs', label: '10-12 Lakhs' },
  { value: '12-14 Lakhs', label: '12-14 Lakhs' },
  { value: '14-16 Lakhs', label: '14-16 Lakhs' },
  { value: '16-18 Lakhs', label: '16-18 Lakhs' },
  { value: '18-20 Lakhs', label: '18-20 Lakhs' },
  { value: '20-22 Lakhs', label: '20-22 Lakhs' },
  { value: '22-24 Lakhs', label: '22-24 Lakhs' },
];

const expectedCtcOptions = [
  ...currentCtcOptions,
  { value: '24-26 Lakhs', label: '24-26 Lakhs' },
  { value: '26-28 Lakhs', label: '26-28 Lakhs' },
  { value: '28-30 Lakhs', label: '28-30 Lakhs' },
];

const noticePeriodOptions = [
  { value: 'Up to 15 days', label: 'Up to 15 days' },
  { value: '15-30 days', label: '15-30 days' },
  { value: '1-2 months', label: '1-2 months' },
  { value: '2-3 months', label: '2-3 months' },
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
      currentCtc: '',
      expectedCtc: '',
      noticePeriod: '',
      currentCompany: '',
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
    setShowErrorBanner(false);
    setIsLoading(true);

    try {
      // Delegate all business logic to service layer
      await submitApplication(data, resume, roleOptions);

      toast.success('Application submitted successfully!');
      resetForm();
    } catch (error) {
      // Handle ValidationError from service
      if (error instanceof ValidationError) {
        toast.error(error.message);
      } else {
        // Use global error handler for API errors
        handleError(error);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setResume(null);
    setValue('fullName', user?.name || '');
    setValue('email', user?.email || '');
    setValue('phoneNumber', user?.mobile || '');
    setValue('role', '');
    setValue('experience', '');
    setValue('address', '');
    setValue('currentCtc', '');
    setValue('expectedCtc', '');
    setValue('noticePeriod', '');
    setValue('currentCompany', '');
    setValue('consentAccepted', false);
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
      currentCtc: 'Current CTC',
      expectedCtc: 'Expected CTC',
      noticePeriod: 'Notice Period',
      currentCompany: 'Current Company',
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 py-8 sm:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-1">
                Job Application Portal
              </h1>
              <p className="text-slate-600 text-sm sm:text-base">
                Welcome back, <span className="font-semibold text-blue-600">{user?.name}</span>
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-5 py-2.5 text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all duration-200 font-medium border border-slate-300"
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
          <div className="p-8 sm:p-10 lg:p-12">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Error Banner */}
              <AnimatePresence>
                {showErrorBanner && Object.keys(errors).length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-red-50 border border-red-300 rounded-lg p-4 sm:p-5 mb-8"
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
              <div className="mb-10">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">
                  Application Details
                </h2>
                <p className="text-sm text-slate-600">Complete all required fields to submit your application</p>
              </div>

              {/* Form Fields - Single Column Layout */}
              <div className="space-y-8">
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
                        required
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
                        required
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
                        required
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
                        required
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
                        required
                      />
                    )}
                  />
                </div>

                {/* Current Company */}
                <div ref={el => fieldRefs.current.currentCompany = el}>
                  <Controller
                    name="currentCompany"
                    control={control}
                    rules={{ required: 'Current company is required' }}
                    render={({ field }) => (
                      <InputField
                        label="Current Company"
                        icon={Building2}
                        error={errors.currentCompany?.message}
                        value={field.value}
                        onChange={field.onChange}
                        required
                      />
                    )}
                  />
                </div>
              </div>

              {/* Compensation & Availability Fields */}
              <div className="space-y-8">
                  {/* Current CTC */}
                  <div ref={el => fieldRefs.current.currentCtc = el}>
                    <Controller
                      name="currentCtc"
                      control={control}
                      rules={{ required: 'Current CTC is required' }}
                      render={({ field }) => (
                        <Dropdown
                          label="Current CTC"
                          icon={IndianRupee}
                          options={currentCtcOptions}
                          placeholder="Select current CTC"
                          error={errors.currentCtc?.message}
                          value={field.value}
                          onChange={field.onChange}
                          required
                        />
                      )}
                    />
                  </div>

                  {/* Expected CTC */}
                  <div ref={el => fieldRefs.current.expectedCtc = el}>
                    <Controller
                      name="expectedCtc"
                      control={control}
                      rules={{ required: 'Expected CTC is required' }}
                      render={({ field }) => (
                        <Dropdown
                          label="Expected CTC"
                          icon={IndianRupee}
                          options={expectedCtcOptions}
                          placeholder="Select expected CTC"
                          error={errors.expectedCtc?.message}
                          value={field.value}
                          onChange={field.onChange}
                          required
                        />
                      )}
                    />
                  </div>

                  {/* Notice Period */}
                  <div ref={el => fieldRefs.current.noticePeriod = el}>
                    <Controller
                      name="noticePeriod"
                      control={control}
                      rules={{ required: 'Notice period is required' }}
                      render={({ field }) => (
                        <Dropdown
                          label="Notice Period"
                          icon={Clock}
                          options={noticePeriodOptions}
                          placeholder="Select notice period"
                          error={errors.noticePeriod?.message}
                          value={field.value}
                          onChange={field.onChange}
                          required
                        />
                      )}
                    />
                  </div>
                </div>

              {/* Address Field */}
              <div ref={el => fieldRefs.current.address = el}>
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
                      required
                    />
                  )}
                />
              </div>

              {/* Resume Upload */}
              <div>
                <UploadBox
                  onFileSelect={setResume}
                  error={!resume && errors.resume?.message}
                />
              </div>

              {/* Consent Checkbox */}
              <div ref={el => fieldRefs.current.consentAccepted = el} className="pt-6">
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
                        <p className="mt-2 text-sm text-red-400">{errors.consentAccepted.message}</p>
                      )}
                    </div>
                  )}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-8">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full px-6 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl disabled:shadow-none"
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
                </button>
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
