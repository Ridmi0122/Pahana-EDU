import React from 'react';
import Navbar from './Navbar';
import { useAuth } from '../../context/AuthContext';

const Layout = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  console.log('Layout - loading:', loading, 'isAuthenticated:', isAuthenticated);

  // Don't show navbar on auth pages
  const isAuthPage = window.location.pathname === '/login' || window.location.pathname === '/register';

  // Always render children without loading check
  if (!isAuthenticated || isAuthPage) {
    return children;
  }

  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        <div className="container">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
