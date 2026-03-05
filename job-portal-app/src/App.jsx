import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/ErrorBoundary';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import JobApplication from './pages/JobApplication';
import AdminDashboard from './pages/AdminDashboard';
import QualifiedApplications from './pages/QualifiedApplications';
import QualifiedApplicantsForRole from './pages/QualifiedApplicantsForRole';
import ReviewedApplications from './pages/ReviewedApplications';
import ReviewedApplicantsForRole from './pages/ReviewedApplicantsForRole';

console.log('[App] Module loaded');
console.log('[App] Components imported:', {
  Login: !!Login,
  Signup: !!Signup,
  JobApplication: !!JobApplication,
  AdminDashboard: !!AdminDashboard,
  ProtectedRoute: !!ProtectedRoute
});

function App() {
  console.log('[App] App component rendering...');

  return (
    <ErrorBoundary>
      <AuthProvider>
      <Router>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#1e293b',
              padding: '16px',
              borderRadius: '12px',
              boxShadow: '0 8px 32px rgba(99, 102, 241, 0.15)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route
            path="/apply"
            element={
              <ProtectedRoute>
                <JobApplication />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/qualified-applications"
            element={
              <ProtectedRoute adminOnly>
                <QualifiedApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/qualified/:roleTitle"
            element={
              <ProtectedRoute adminOnly>
                <QualifiedApplicantsForRole />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/reviewed-applications"
            element={
              <ProtectedRoute adminOnly>
                <ReviewedApplications />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/reviewed/:roleTitle"
            element={
              <ProtectedRoute adminOnly>
                <ReviewedApplicantsForRole />
              </ProtectedRoute>
            }
          />

          {/* Default Redirect */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
