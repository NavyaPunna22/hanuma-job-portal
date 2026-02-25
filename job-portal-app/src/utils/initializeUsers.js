/**
 * Initialize Default Users
 * Creates default admin and test users on first app load
 * Uses localStorage flag to run only once
 */

const DEFAULT_USERS = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@company.com',
    mobile: '9999999999',
    password: 'admin123',
    role: 'admin',
    createdAt: new Date().toISOString(),
    isDefault: true
  },
  {
    id: 2,
    name: 'Test User',
    email: 'user@test.com',
    mobile: '8888888888',
    password: 'user123',
    role: 'user',
    createdAt: new Date().toISOString(),
    isDefault: true
  }
];

/**
 * Initialize default users if not already initialized
 * This runs once when the app first loads
 */
export const initializeDefaultUsers = () => {
  try {
    // Check if already initialized
    const isInitialized = localStorage.getItem('users_initialized');
    
    if (isInitialized === 'true') {
      console.log('[Init] Default users already initialized');
      return;
    }

    // Get existing users
    const existingUsers = JSON.parse(localStorage.getItem('registered_users') || '[]');
    
    // Check if default users already exist (by email)
    const adminExists = existingUsers.some(u => u.email === 'admin@company.com');
    const testUserExists = existingUsers.some(u => u.email === 'user@test.com');
    
    if (adminExists && testUserExists) {
      console.log('[Init] Default users already exist in database');
      localStorage.setItem('users_initialized', 'true');
      return;
    }

    // Add default users if they don't exist
    const usersToAdd = [];
    
    if (!adminExists) {
      usersToAdd.push(DEFAULT_USERS[0]);
      console.log('[Init] Adding default admin user');
    }
    
    if (!testUserExists) {
      usersToAdd.push(DEFAULT_USERS[1]);
      console.log('[Init] Adding default test user');
    }

    // Merge with existing users
    const allUsers = [...existingUsers, ...usersToAdd];
    
    // Save to localStorage
    localStorage.setItem('registered_users', JSON.stringify(allUsers));
    localStorage.setItem('users_initialized', 'true');
    
    console.log('[Init] Default users initialized successfully:', {
      admin: 'admin@company.com / admin123',
      testUser: 'user@test.com / user123',
      totalUsers: allUsers.length
    });
    
    console.log('='.repeat(60));
    console.log('📝 DEFAULT ACCOUNTS CREATED:');
    console.log('='.repeat(60));
    console.log('🔐 Admin Account:');
    console.log('   Email: admin@company.com');
    console.log('   Password: admin123');
    console.log('');
    console.log('👤 Test User Account:');
    console.log('   Email: user@test.com');
    console.log('   Password: user123');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('[Init] Error initializing default users:', error);
  }
};

/**
 * Get default user credentials (for documentation/testing)
 */
export const getDefaultCredentials = () => {
  return {
    admin: {
      email: 'admin@company.com',
      password: 'admin123'
    },
    testUser: {
      email: 'user@test.com',
      password: 'user123'
    }
  };
};

/**
 * Reset initialization (for testing/debugging)
 * This will re-create default users on next app load
 */
export const resetInitialization = () => {
  localStorage.removeItem('users_initialized');
  console.log('[Init] Initialization reset. Default users will be recreated on reload.');
};

/**
 * Check if default users exist and can authenticate
 */
export const verifyDefaultUsers = () => {
  const users = JSON.parse(localStorage.getItem('registered_users') || '[]');
  
  const admin = users.find(u => u.email === 'admin@company.com');
  const testUser = users.find(u => u.email === 'user@test.com');
  
  console.log('[Verify] Default users status:');
  console.log('Admin:', admin ? '✅ Exists' : '❌ Not Found', admin);
  console.log('Test User:', testUser ? '✅ Exists' : '❌ Not Found', testUser);
  
  return {
    adminExists: !!admin,
    testUserExists: !!testUser,
    admin,
    testUser
  };
};
