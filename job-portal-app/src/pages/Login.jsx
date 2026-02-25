import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Lock } from 'lucide-react';
import toast from 'react-hot-toast';
import AuthLayout from '../layouts/AuthLayout';
import InputField from '../components/InputField';
import GradientButton from '../components/GradientButton';
import GlassCard from '../components/GlassCard';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  
  const { control, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  // Log backend default credentials on component mount (for development)
  useEffect(() => {
    console.log('='.repeat(60));
    console.log('🔐 BACKEND DEFAULT LOGIN CREDENTIALS:');
    console.log('='.repeat(60));
    console.log('Admin Account:');
    console.log('  Email: admin@company.com');
    console.log('  Password: admin123');
    console.log('');
    console.log('Test User Account:');
    console.log('  Email: user@test.com');
    console.log('  Password: user123');
    console.log('');
    console.log('⚠️  Backend must be running on http://localhost:8083');
    console.log('='.repeat(60));
  }, []);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      console.log('[Login] Attempting backend authentication for:', data.email);

      // Call Spring Boot backend API
      const response = await authAPI.login({
        email: data.email.trim(),
        password: data.password.trim()
      });

      console.log('[Login] Backend response received:', {
        success: response.data.success,
        message: response.data.message
      });

      // Extract user and token from backend response (wrapped in ApiResponse)
      const authData = response.data.data; // response.data.data because of ApiResponse wrapper
      const { token, user: userData } = authData;

      if (!token || !userData) {
        throw new Error('Invalid response from server');
      }

      // Map backend user data to frontend format
      const authenticatedUser = {
        id: userData.id,
        name: userData.fullName || userData.name,
        email: userData.email,
        mobile: userData.mobileNumber || userData.mobile,
        role: userData.role.toLowerCase() // Convert ADMIN -> admin, USER -> user
      };

      console.log('[Login] User authenticated:', authenticatedUser);
      
      // Store token and login user
      login(authenticatedUser, token);
      toast.success(`Welcome back, ${authenticatedUser.name}!`);

      // Redirect based on role
      if (authenticatedUser.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/apply');
      }
    } catch (error) {
      console.error('[Login] Authentication failed:', error);
      
      if (error.response) {
        // Backend returned an error response
        const errorData = error.response.data;
        const errorMessage = errorData?.message || 'Invalid credentials';
        toast.error(errorMessage);
        console.error('[Login] Backend error:', {
          status: error.response.status,
          message: errorMessage,
          errors: errorData?.errors
        });
      } else if (error.request) {
        // Request was made but no response received
        toast.error('Cannot connect to server. Please ensure backend is running on port 8083.');
        console.error('[Login] No response from backend. Is Spring Boot running?');
      } else {
        // Something else happened
        toast.error('Login failed. Please try again.');
        console.error('[Login] Error:', error.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout 
      title="Join Our Team" 
      subtitle="Build your future with us. Apply for exciting opportunities and grow your career."
    >
      <GlassCard>
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-slate-600">Sign in to continue to your account</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm text-slate-600">Remember me</span>
            </label>
            <Link
              to="/forgot-password"
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              Forgot password?
            </Link>
          </div>

          <GradientButton
            type="submit"
            fullWidth
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Signing in...
              </div>
            ) : (
              'Sign In'
            )}
          </GradientButton>
        </form>

        <div className="mt-6 text-center">
          <p className="text-slate-600">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Sign up
            </Link>
          </p>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200">
          <div className="text-xs text-slate-600 space-y-2">
            <p className="font-semibold text-center text-slate-700 mb-3">🔐 Default Login Credentials</p>
            <div className="bg-slate-50 rounded-lg p-3 space-y-2">
              <div>
                <p className="font-medium text-slate-700">Admin Account:</p>
                <p className="font-mono text-primary-600">admin@jobportal.com / admin123</p>
              </div>
              <div>
                <p className="font-medium text-slate-700">Test User:</p>
                <p className="font-mono text-primary-600">test@jobportal.com / test123</p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </AuthLayout>
  );
};

export default Login;
