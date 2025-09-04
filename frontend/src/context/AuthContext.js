import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    // Add a timeout to prevent infinite loading
    const timeout = setTimeout(() => {
      console.log('Auth check timeout, setting loading to false');
      setLoading(false);
    }, 3000);

    try {
      console.log('Checking authentication...');
      const response = await authAPI.me();
      console.log('Auth check response:', response.data);
      setUser(response.data);
      clearTimeout(timeout);
    } catch (error) {
      console.log('Auth check failed:', error);
      setUser(null);
      clearTimeout(timeout);
    } finally {
      console.log('Setting loading to false');
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      console.log('Attempting login with:', credentials);
      console.log('Request URL:', 'http://localhost:8080/api/v1/auth/login');
      console.log('Request payload:', JSON.stringify(credentials));
      
      const response = await authAPI.login(credentials);
      console.log('Login response status:', response.status);
      console.log('Login response headers:', response.headers);
      console.log('Login response data:', response.data);
      
      setUser(response.data);
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      console.error('Login error details:');
      console.error('Error object:', error);
      console.error('Error response:', error.response);
      console.error('Error request:', error.request);
      console.error('Error config:', error.config);
      
      let message = 'Login failed';
      
      if (error.response) {
        console.log('Response status:', error.response.status);
        console.log('Response data:', error.response.data);
        console.log('Response headers:', error.response.headers);
        
        if (error.response.data) {
          if (typeof error.response.data === 'string') {
            message = error.response.data;
          } else if (error.response.data.message) {
            message = error.response.data.message;
          } else if (error.response.data.error) {
            message = error.response.data.error;
          }
        }
      } else if (error.request) {
        console.log('No response received:', error.request);
        message = 'Cannot connect to server. Please check if the backend is running on port 8080.';
      } else {
        console.log('Request setup error:', error.message);
        message = error.message;
      }
      
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      setUser(response.data);
      toast.success('Registration successful!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed';
      toast.error(message);
      return { success: false, error: message };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
      setUser(null);
      toast.success('Logged out successfully');
    } catch (error) {
      // Even if logout fails on server, clear local state
      setUser(null);
    }
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN',
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
