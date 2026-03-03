import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log('[AuthContext] Initializing, checking localStorage...');

    // Check if user is logged in
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    console.log('[AuthContext] Token exists:', !!token);
    console.log('[AuthContext] SavedUser exists:', !!savedUser);

    if (savedUser && token) {
      try {
        const parsedUser = JSON.parse(savedUser);
        console.log('[AuthContext] Parsed user:', parsedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error('[AuthContext] Error parsing user from localStorage:', error);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }

    setLoading(false);
    console.log('[AuthContext] Loading complete');
  }, []);

  const login = (userData, token) => {
    console.log('[AuthContext] Login called with:', { userData, token: token ? 'present' : 'missing' });
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
    setUser(userData);
  };

  const logout = () => {
    console.log('[AuthContext] Logout called');
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
  };

  const updateUser = (userData) => {
    const updatedUser = { ...user, ...userData };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
