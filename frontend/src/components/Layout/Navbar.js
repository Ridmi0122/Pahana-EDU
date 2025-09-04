import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BarChart3, FileText, Package, LogOut, User, ShoppingCart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/dashboard" className="navbar-brand">
            <BarChart3 size={24} />
            <span>BillingApp</span>
          </Link>

          <div className="navbar-menu">
            <Link to="/dashboard" className="nav-link">
              <BarChart3 size={18} />
              Dashboard
            </Link>
            
            <Link to="/items" className="nav-link">
              <Package size={18} />
              {isAdmin ? 'Manage Items' : 'Shop Items'}
            </Link>
            
            {!isAdmin && (
              <Link to="/cart" className="nav-link">
                <ShoppingCart size={18} />
                Cart
              </Link>
            )}
            
            <Link to="/bills" className="nav-link">
              <FileText size={18} />
              {isAdmin ? 'All Bills' : 'My Orders'}
            </Link>
          </div>

          <div className="navbar-user">
            <div className="user-info">
              <User size={18} />
              <span>{user?.fullName || user?.username}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <button onClick={handleLogout} className="btn btn-secondary btn-sm">
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
