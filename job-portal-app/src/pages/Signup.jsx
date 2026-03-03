import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { Mail, Lock, User, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import AuthLayout from '../layouts/AuthLayout';
import InputField from '../components/InputField';
import GradientButton from '../components/GradientButton';
import GlassCard from '../components/GlassCard';
import * as authService from '../services/authService';
import { handleError } from '../utils/errorHandler';

const Signup = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      mobile: '',
      password: '',
      confirmPassword: ''
    }
  });
  const password = watch('password');

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Delegate registration to service layer
      await authService.register({
        fullName: data.fullName,
        email: data.email,
        mobileNumber: data.mobile,
        password: data.password
      });

      toast.success('Account created successfully! Redirecting to login...');

      // Redirect to login after 1.5 seconds
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      // Use global error handler
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Start Your Journey"
      subtitle="Create an account and unlock access to premium job opportunities tailored for you."
    >
      <GlassCard>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Create Account</h2>
          <p className="text-slate-600">Fill in your details to get started</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Controller
            name="fullName"
            control={control}
            rules={{
              required: 'Full name is required',
              minLength: {
                value: 3,
                message: 'Name must be at least 3 characters'
              }
            }}
            render={({ field }) => (
              <InputField
                label="Full Name"
                type="text"
                icon={User}
                error={errors.fullName?.message}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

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
              />
            )}
          />

          <Controller
            name="mobile"
            control={control}
            rules={{
              required: 'Mobile number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Invalid mobile number (10 digits)'
              }
            }}
            render={({ field }) => (
              <InputField
                label="Mobile Number"
                type="tel"
                icon={Phone}
                error={errors.mobile?.message}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            name="password"
            control={control}
            rules={{
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters'
              }
            }}
            render={({ field }) => (
              <InputField
                label="Password"
                type="password"
                icon={Lock}
                error={errors.password?.message}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <Controller
            name="confirmPassword"
            control={control}
            rules={{
              required: 'Please confirm your password',
              validate: value =>
                value === password || 'Passwords do not match'
            }}
            render={({ field }) => (
              <InputField
                label="Confirm Password"
                type="password"
                icon={Lock}
                error={errors.confirmPassword?.message}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          <GradientButton
            type="submit"
            fullWidth
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Creating account...
              </div>
            ) : (
              'Create Account'
            )}
          </GradientButton>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-600">
            Already have an account?{' '}
            <Link
              to="/login"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>
      </GlassCard>
    </AuthLayout>
  );
};

export default Signup;
