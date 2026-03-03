import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth();

  // Debug logging
  console.log('[ProtectedRoute] Rendering...', { user, loading, adminOnly });

  if (loading) {
    console.log('[ProtectedRoute] Still loading, showing spinner...');
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    console.log('[ProtectedRoute] No user found, redirecting to login...');
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && user.role !== 'admin') {
    console.log('[ProtectedRoute] User is not admin, redirecting to /apply...');
    return <Navigate to="/apply" replace />;
  }

  console.log('[ProtectedRoute] User authenticated, rendering children...');
  return children;
};

export default ProtectedRoute;
