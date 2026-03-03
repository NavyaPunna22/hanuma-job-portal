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
import * as authService from '../services/authService';
import { handleError } from '../utils/errorHandler';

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
    console.log('  Email: admin1@company.com');
    console.log('  Password: password123');
    console.log('');
    console.log('Test User Account:');
    console.log('  Email: user1@gmail.com');
    console.log('  Password: password123');
    console.log('');
    console.log('⚠️  Backend must be running on http://localhost:8083');
    console.log('='.repeat(60));
  }, []);

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      // Delegate authentication to service layer
      const { user, token } = await authService.login(data.email, data.password);

      // Store auth data in context
      login(user, token);
      toast.success(`Welcome back, ${user.name}!`);

      // Redirect based on role (logic in service)
      navigate(authService.getRedirectPath(user.role));
    } catch (error) {
      // Use global error handler
      handleError(error);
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
                <p className="font-mono text-primary-600">admin1@company.com / password123</p>
              </div>
              <div>
                <p className="font-medium text-slate-700">Test User:</p>
                <p className="font-mono text-primary-600">user1@gmail.com / password123</p>
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </AuthLayout>
  );
};

export default Login;
