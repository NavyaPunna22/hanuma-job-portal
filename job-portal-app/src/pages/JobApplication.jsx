import { useState, useEffect, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Phone, Award, LogOut, MapPin, Sparkles, AlertCircle, X, IndianRupee, FileText, ChevronDown } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import InputField from '../components/InputField';
import TextAreaField from '../components/TextAreaField';
import Dropdown from '../components/Dropdown';
import UploadBox from '../components/UploadBox';
import GradientButton from '../components/GradientButton';
import LogoutModal from '../components/LogoutModal';
import SkillSelector from '../components/SkillSelector';
import { submitApplication, ValidationError } from '../services/applicationService';
import { handleError } from '../utils/errorHandler';

// Comprehensive list of 50 software service roles
const jobRoleOptions = [
  // Backend Development
  { value: 'Java Developer', label: 'Java Developer' },
  { value: 'Spring Boot Developer', label: 'Spring Boot Developer' },
  { value: 'Python Developer', label: 'Python Developer' },
  { value: 'Node.js Developer', label: 'Node.js Developer' },
  { value: '.NET Developer', label: '.NET Developer' },
  { value: 'Backend Developer', label: 'Backend Developer' },
  { value: 'API Developer', label: 'API Developer' },
  { value: 'Microservices Developer', label: 'Microservices Developer' },
  
  // Frontend Development
  { value: 'Frontend Developer', label: 'Frontend Developer' },
  { value: 'React Developer', label: 'React Developer' },
  { value: 'Angular Developer', label: 'Angular Developer' },
  { value: 'Vue.js Developer', label: 'Vue.js Developer' },
  { value: 'JavaScript Developer', label: 'JavaScript Developer' },
  { value: 'TypeScript Developer', label: 'TypeScript Developer' },
  { value: 'UI Developer', label: 'UI Developer' },
  
  // Full Stack Development
  { value: 'Full Stack Developer', label: 'Full Stack Developer' },
  { value: 'Full Stack Java Developer', label: 'Full Stack Java Developer' },
  { value: 'Full Stack Python Developer', label: 'Full Stack Python Developer' },
  { value: 'MERN Stack Developer', label: 'MERN Stack Developer' },
  { value: 'MEAN Stack Developer', label: 'MEAN Stack Developer' },
  
  // Mobile Development
  { value: 'Mobile Developer', label: 'Mobile Developer' },
  { value: 'Android Developer', label: 'Android Developer' },
  { value: 'iOS Developer', label: 'iOS Developer' },
  { value: 'React Native Developer', label: 'React Native Developer' },
  { value: 'Flutter Developer', label: 'Flutter Developer' },
  
  // Cloud & Infrastructure
  { value: 'Cloud Engineer', label: 'Cloud Engineer' },
  { value: 'AWS Engineer', label: 'AWS Engineer' },
  { value: 'Azure Engineer', label: 'Azure Engineer' },
  { value: 'GCP Engineer', label: 'GCP Engineer' },
  { value: 'Cloud Architect', label: 'Cloud Architect' },
  
  // DevOps & SRE
  { value: 'DevOps Engineer', label: 'DevOps Engineer' },
  { value: 'Site Reliability Engineer', label: 'Site Reliability Engineer' },
  { value: 'Infrastructure Engineer', label: 'Infrastructure Engineer' },
  { value: 'CI/CD Engineer', label: 'CI/CD Engineer' },
  { value: 'Kubernetes Engineer', label: 'Kubernetes Engineer' },
  
  // Data & Analytics
  { value: 'Data Engineer', label: 'Data Engineer' },
  { value: 'Data Scientist', label: 'Data Scientist' },
  { value: 'Machine Learning Engineer', label: 'Machine Learning Engineer' },
  { value: 'AI Engineer', label: 'AI Engineer' },
  { value: 'Big Data Engineer', label: 'Big Data Engineer' },
  { value: 'Data Analyst', label: 'Data Analyst' },
  { value: 'Business Intelligence Developer', label: 'Business Intelligence Developer' },
  
  // Testing & Quality Assurance
  { value: 'QA Engineer', label: 'QA Engineer' },
  { value: 'Automation Test Engineer', label: 'Automation Test Engineer' },
  { value: 'Performance Test Engineer', label: 'Performance Test Engineer' },
  { value: 'Manual Test Engineer', label: 'Manual Test Engineer' },
  { value: 'SDET (Software Development Engineer in Test)', label: 'SDET (Software Development Engineer in Test)' },
  
  // Architecture & Leadership
  { value: 'Software Architect', label: 'Software Architect' },
  { value: 'Solution Architect', label: 'Solution Architect' },
  { value: 'Enterprise Architect', label: 'Enterprise Architect' },
  { value: 'Technical Lead', label: 'Technical Lead' },
];

const relocateOptions = [
  { value: 'Yes', label: 'Yes' },
  { value: 'No', label: 'No' },
];

const yearsOptions = Array.from({ length: 31 }, (_, i) => ({
  value: i.toString(),
  label: i === 0 ? '0' : i === 1 ? '1 year' : `${i} years`
}));

const monthsOptions = Array.from({ length: 12 }, (_, i) => ({
  value: i.toString(),
  label: i === 0 ? '0' : i === 1 ? '1 month' : `${i} months`
}));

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

  const { control, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      contact: '',
      roleApplied: '',
      location: '',
      skillSet: [],
      experienceYears: '',
      experienceMonths: '',
      currentCtc: '',
      expectedCtc: '',
      readyToRelocate: '',
      aboutYourself: ''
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
      // Split full name into first and last name
      const nameParts = (user.name || '').split(' ');
      const firstName = nameParts[0] || '';
      const lastName = nameParts.slice(1).join(' ') || '';
      
      setValue('firstName', firstName);
      setValue('lastName', lastName);
      setValue('email', user.email || '');
      setValue('contact', user.mobile || '');
    } else {
      console.warn('[JobApplication] No user data available for auto-fill');
    }
  }, [user, setValue]);

  const onSubmit = async (data) => {
    setShowErrorBanner(false);
    setIsLoading(true);

    try {
      // Validate experience (can't be 0 years and 0 months)
      const years = parseInt(data.experienceYears, 10) || 0;
      const months = parseInt(data.experienceMonths, 10) || 0;
      
      if (years === 0 && months === 0) {
        toast.error('Experience must be at least 1 month');
        setIsLoading(false);
        return;
      }

      // Format experience as "X Years Y Months"
      const formattedExperience = `${years} Years ${months} Months`;
      
      // Convert skills array to comma-separated string
      const skillsString = Array.isArray(data.skillSet) 
        ? data.skillSet.join(', ') 
        : data.skillSet;
      
      // Create submission data with formatted experience and skills
      const submissionData = {
        ...data,
        yearsOfExperience: formattedExperience,
        skillSet: skillsString
      };
      
      // Remove the split fields from submission
      delete submissionData.experienceYears;
      delete submissionData.experienceMonths;

      // Delegate all business logic to service layer
      await submitApplication(submissionData, resume);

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
    const nameParts = (user?.name || '').split(' ');
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';
    
    setValue('firstName', firstName);
    setValue('lastName', lastName);
    setValue('email', user?.email || '');
    setValue('contact', user?.mobile || '');
    setValue('location', '');
    setValue('roleApplied', '');
    setValue('skillSet', []);
    setValue('experienceYears', '');
    setValue('experienceMonths', '');
    setValue('currentCtc', '');
    setValue('expectedCtc', '');
    setValue('readyToRelocate', '');
    setValue('aboutYourself', '');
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
      firstName: 'First Name',
      lastName: 'Last Name',
      email: 'Email ID',
      contact: 'Contact',
      roleApplied: 'Role Applying For',
      location: 'Location',
      skillSet: 'Skill Set',
      experienceYears: 'Years of Experience',
      experienceMonths: 'Months of Experience',
      currentCtc: 'Current CTC',
      expectedCtc: 'Expected CTC',
      readyToRelocate: 'Ready to Relocate',
      aboutYourself: 'About Yourself'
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
    <div className="min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">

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
                {/* First Name */}
                <div ref={el => fieldRefs.current.firstName = el}>
                  <Controller
                    name="firstName"
                    control={control}
                    rules={{ required: 'First name is required' }}
                    render={({ field }) => (
                      <InputField
                        label="First Name"
                        icon={User}
                        error={errors.firstName?.message}
                        value={field.value}
                        onChange={field.onChange}
                        disabled={!!user?.name}
                        required
                      />
                    )}
                  />
                </div>

                {/* Last Name */}
                <div ref={el => fieldRefs.current.lastName = el}>
                  <Controller
                    name="lastName"
                    control={control}
                    rules={{ required: 'Last name is required' }}
                    render={({ field }) => (
                      <InputField
                        label="Last Name"
                        icon={User}
                        error={errors.lastName?.message}
                        value={field.value}
                        onChange={field.onChange}
                        disabled={!!user?.name}
                        required
                      />
                    )}
                  />
                </div>

                {/* Email ID */}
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
                        label="Email ID"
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

                {/* Contact */}
                <div ref={el => fieldRefs.current.contact = el}>
                  <Controller
                    name="contact"
                    control={control}
                    rules={{
                      required: 'Contact number is required',
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: 'Invalid contact number (10 digits)'
                      }
                    }}
                    render={({ field }) => (
                      <InputField
                        label="Contact"
                        type="tel"
                        icon={Phone}
                        error={errors.contact?.message}
                        value={field.value}
                        onChange={field.onChange}
                        required
                      />
                    )}
                  />
                </div>

                {/* Role Applying For */}
                <div ref={el => fieldRefs.current.roleApplied = el}>
                  <Controller
                    name="roleApplied"
                    control={control}
                    rules={{ required: 'Role applying for is required' }}
                    render={({ field }) => (
                      <Dropdown
                        label="Role Applying For"
                        options={jobRoleOptions}
                        error={errors.roleApplied?.message}
                        value={field.value}
                        onChange={field.onChange}
                        required
                      />
                    )}
                  />
                </div>

                {/* Location */}
                <div ref={el => fieldRefs.current.location = el}>
                  <Controller
                    name="location"
                    control={control}
                    rules={{ required: 'Location is required' }}
                    render={({ field }) => (
                      <InputField
                        label="Location"
                        icon={MapPin}
                        error={errors.location?.message}
                        value={field.value}
                        onChange={field.onChange}
                        required
                      />
                    )}
                  />
                </div>

                {/* Skill Set */}
                <div ref={el => fieldRefs.current.skillSet = el}>
                  <Controller
                    name="skillSet"
                    control={control}
                    rules={{ 
                      validate: (value) => 
                        (Array.isArray(value) && value.length > 0) || 'Please select at least one skill'
                    }}
                    render={({ field }) => (
                      <SkillSelector
                        label="Skill Set"
                        value={field.value}
                        onChange={field.onChange}
                        error={errors.skillSet?.message}
                        required
                      />
                    )}
                  />
                </div>

                {/* Total Experience - Years and Months */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-slate-700">
                    Total Experience <span className="text-red-600">*</span>
                  </label>
                  
                  <div className="flex flex-wrap items-start gap-4">
                    {/* Years Dropdown */}
                    <div className="flex-1 min-w-[200px]" ref={el => fieldRefs.current.experienceYears = el}>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                        Years
                      </label>
                      <Controller
                        name="experienceYears"
                        control={control}
                        rules={{ required: 'Years is required' }}
                        render={({ field }) => (
                          <div className="relative">
                            <select
                              value={field.value}
                              onChange={field.onChange}
                              className={`
                                w-full appearance-none bg-white border-2 rounded-xl px-4 py-3
                                outline-none cursor-pointer text-slate-900 font-medium text-base pr-10
                                transition-all duration-200
                                hover:border-slate-400
                                focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100
                                ${errors.experienceYears 
                                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100' 
                                  : 'border-slate-200'
                                }
                              `}
                            >
                              <option value="">Select years</option>
                              {yearsOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" size={20} />
                          </div>
                        )}
                      />
                      {errors.experienceYears && (
                        <p className="text-red-600 text-xs mt-1.5">{errors.experienceYears.message}</p>
                      )}
                    </div>

                    {/* Months Dropdown */}
                    <div className="flex-1 min-w-[200px]" ref={el => fieldRefs.current.experienceMonths = el}>
                      <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
                        Months
                      </label>
                      <Controller
                        name="experienceMonths"
                        control={control}
                        rules={{ required: 'Months is required' }}
                        render={({ field }) => (
                          <div className="relative">
                            <select
                              value={field.value}
                              onChange={field.onChange}
                              className={`
                                w-full appearance-none bg-white border-2 rounded-xl px-4 py-3
                                outline-none cursor-pointer text-slate-900 font-medium text-base pr-10
                                transition-all duration-200
                                hover:border-slate-400
                                focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100
                                ${errors.experienceMonths 
                                  ? 'border-red-400 focus:border-red-500 focus:ring-red-100' 
                                  : 'border-slate-200'
                                }
                              `}
                            >
                              <option value="">Select months</option>
                              {monthsOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" size={20} />
                          </div>
                        )}
                      />
                      {errors.experienceMonths && (
                        <p className="text-red-600 text-xs mt-1.5">{errors.experienceMonths.message}</p>
                      )}
                    </div>
                  </div>
                </div>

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

                {/* Ready to Relocate */}
                <div ref={el => fieldRefs.current.readyToRelocate = el}>
                  <Controller
                    name="readyToRelocate"
                    control={control}
                    rules={{ required: 'Ready to relocate is required' }}
                    render={({ field }) => (
                      <Dropdown
                        label="Ready to Relocate"
                        options={relocateOptions}
                        error={errors.readyToRelocate?.message}
                        value={field.value}
                        onChange={field.onChange}
                        required
                      />
                    )}
                  />
                </div>

                {/* About Yourself */}
                <div ref={el => fieldRefs.current.aboutYourself = el}>
                  <Controller
                    name="aboutYourself"
                    control={control}
                    rules={{ required: 'About yourself is required' }}
                    render={({ field }) => (
                      <TextAreaField
                        label="About Yourself"
                        icon={FileText}
                        error={errors.aboutYourself?.message}
                        value={field.value}
                        onChange={field.onChange}
                        rows={4}
                        required
                      />
                    )}
                  />
                </div>
              </div>

              {/* Resume Upload */}
              <div>
                <UploadBox
                  onFileSelect={setResume}
                  error={!resume && errors.resume?.message}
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
