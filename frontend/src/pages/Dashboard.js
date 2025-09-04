import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, DollarSign, FileText, Package, Plus, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { billsAPI, itemsAPI } from '../services/api';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState({
    totalBills: 0,
    totalItems: 0,
    recentBills: [],
    loading: true,
  });

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [billsResponse, itemsResponse] = await Promise.all([
        billsAPI.getAll(),
        isAdmin ? itemsAPI.getAll({ size: 5 }) : Promise.resolve({ data: { content: [] } }),
      ]);

      const bills = billsResponse.data;
      const items = itemsResponse.data;

      setStats({
        totalBills: bills.length,
        totalItems: items.content ? items.content.length : 0,
        recentBills: bills.slice(0, 5),
        loading: false,
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      setStats(prev => ({ ...prev, loading: false }));
    }
  };

  const calculateTotal = (bill) => {
    return bill.billItems?.reduce((total, item) => {
      return total + (item.quantity * item.unitPrice);
    }, 0) || 0;
  };

  if (stats.loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  const totalRevenue = stats.recentBills.reduce((total, bill) => {
    return total + calculateTotal(bill);
  }, 0);

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome back, {user?.username}!</h1>
          <p>Here's what's happening with your billing system today.</p>
        </div>

        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">
              <FileText size={24} />
            </div>
            <div className="stat-content">
              <h3>{stats.totalBills}</h3>
              <p>Total Bills</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <DollarSign size={24} />
            </div>
            <div className="stat-content">
              <h3>${totalRevenue.toFixed(2)}</h3>
              <p>Total Revenue</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Users size={24} />
            </div>
            <div className="stat-content">
              <h3>{user?.role || 'USER'}</h3>
              <p>Account Type</p>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="recent-bills">
            <div className="section-header">
              <h2>My Recent Orders</h2>
              <Link to="/bills" className="btn btn-primary btn-sm">
                View All Orders
              </Link>
            </div>

            {stats.loading ? (
              <div className="empty-state">
                <div className="spinner"></div>
                <p>Loading orders...</p>
              </div>
            ) : stats.recentBills.length > 0 ? (
              <div className="bills-list">
                {stats.recentBills.map((bill) => (
                  <div key={bill.id} className="bill-item">
                    <div className="bill-info">
                      <h4>Order #{bill.id}</h4>
                      <p>Ordered: {new Date(bill.createdAt).toLocaleDateString()}</p>
                      <p>Items: {bill.billItems?.length || 0}</p>
                    </div>
                    <div className="bill-total">
                      <span className="amount">${calculateTotal(bill).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <FileText size={48} />
                <h3>No orders yet</h3>
                <p>Start shopping to see your orders here</p>
                <Link to="/items" className="btn btn-primary">
                  Shop Items
                </Link>
              </div>
            )}
          </div>

          <div className="quick-actions">
            <div className="section-header">
              <h2>Quick Actions</h2>
            </div>
            <div className="actions-grid">
              <Link to="/items" className="action-card">
                <Package size={24} />
                <span>Shop Items</span>
              </Link>
              <Link to="/bills" className="action-card">
                <FileText size={24} />
                <span>My Orders</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
