import React, { useState, useEffect } from 'react';
import { Search, Plus, Eye, Download, Trash2, X, ShoppingCart, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { billsAPI, itemsAPI } from '../services/api';
import toast from 'react-hot-toast';

const Bills = () => {
  const { user, isAdmin } = useAuth();
  const [bills, setBills] = useState([]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadBills();
    loadItems();
  }, []);

  const loadBills = async () => {
    try {
      const response = await billsAPI.getAll();
      setBills(response.data);
    } catch (error) {
      toast.error('Failed to load bills');
    } finally {
      setLoading(false);
    }
  };

  const loadItems = async () => {
    try {
      const response = await itemsAPI.getAll({ size: 100 });
      setItems(response.data.content || []);
    } catch (error) {
      console.error('Failed to load items:', error);
    }
  };

  const handleDeleteBill = async (billId) => {
    if (!window.confirm('Are you sure you want to delete this bill?')) return;

    try {
      await billsAPI.delete(billId);
      setBills(bills.filter(bill => bill.id !== billId));
      toast.success('Bill deleted successfully');
    } catch (error) {
      toast.error('Failed to delete bill');
    }
  };

  const handleDownloadPdf = async (billId) => {
    try {
      const response = await billsAPI.downloadPdf(billId);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bill_${billId}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast.success('PDF downloaded successfully');
    } catch (error) {
      toast.error('Failed to download PDF');
    }
  };

  const calculateTotal = (bill) => {
    return bill.billItems?.reduce((total, item) => {
      return total + (item.quantity * item.unitPrice);
    }, 0) || 0;
  };

  const filteredBills = bills.filter(bill =>
    bill.id.toString().includes(searchTerm) ||
    bill.user?.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="bills-page">
      <div className="page-header">
        <div>
          <h1>{isAdmin ? 'Bills Management' : 'My Orders'}</h1>
          <p>{isAdmin ? 'Manage and track all billing transactions' : 'View your order history and details'}</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowCreateModal(true)}
            className="btn btn-primary"
          >
            <Plus size={18} />
            Create Bill
          </button>
        )}
      </div>

      <div className="page-controls">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search bills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
          />
        </div>
      </div>

      {filteredBills.length > 0 ? (
        <div className="bills-grid">
          {filteredBills.map((bill) => (
            <div key={bill.id} className="bill-card">
              <div className="bill-header">
                <h3>Bill #{bill.id}</h3>
                <div className="bill-actions">
                  <button
                    onClick={() => setSelectedBill(bill)}
                    className="btn btn-secondary btn-sm"
                    title="View Details"
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => handleDownloadPdf(bill.id)}
                    className="btn btn-secondary btn-sm"
                    title="Download PDF"
                  >
                    <Download size={16} />
                  </button>
                  {(isAdmin || bill.user?.id === user?.id) && (
                    <button
                      onClick={() => handleDeleteBill(bill.id)}
                      className="btn btn-danger btn-sm"
                      title="Delete Bill"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
              
              <div className="bill-info">
                <p><strong>Customer:</strong> {bill.customerName || bill.user?.fullName || bill.user?.username}</p>
                <p><strong>Email:</strong> {bill.customerEmail || bill.user?.email}</p>
                <p><strong>Phone:</strong> {bill.customerPhone || 'N/A'}</p>
                <p><strong>Date:</strong> {new Date(bill.billDate).toLocaleDateString()} at {new Date(bill.billDate).toLocaleTimeString()}</p>
                <p><strong>Status:</strong> <span className={`status ${bill.status?.toLowerCase()}`}>{bill.status || 'PENDING'}</span></p>
                <div className="bill-items-summary">
                  <strong>Items ({bill.items?.length || 0}):</strong>
                  {bill.items?.slice(0, 3).map((item, idx) => (
                    <div key={idx} className="item-summary">
                      • {item.item?.name || `Item ${item.item?.id}`} x{item.quantity} - ${(item.unitPrice * item.quantity).toFixed(2)}
                    </div>
                  ))}
                  {bill.items?.length > 3 && (
                    <div className="more-items">... and {bill.items.length - 3} more items</div>
                  )}
                </div>
                <p className="bill-total">
                  <strong>Total: ${bill.totalAmount?.toFixed(2) || calculateTotal(bill).toFixed(2)}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <ShoppingCart size={64} />
          <h3>{isAdmin ? 'No bills found' : 'No orders yet'}</h3>
          <p>{isAdmin ? 'Create your first bill to get started' : 'Start shopping to see your orders here'}</p>
          {isAdmin ? (
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn btn-primary"
            >
              <Plus size={18} />
              Create First Bill
            </button>
          ) : (
            <Link to="/items" className="btn btn-primary">
              <Package size={18} />
              Shop Items
            </Link>
          )}
        </div>
      )}

      {showCreateModal && (
        <CreateBillModal
          items={items}
          user={user}
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false);
            loadBills();
          }}
        />
      )}

      {selectedBill && (
        <BillDetailsModal
          bill={selectedBill}
          onClose={() => setSelectedBill(null)}
        />
      )}
    </div>
  );
};

const CreateBillModal = ({ items, user, onClose, onSuccess }) => {
  const [billItems, setBillItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const addItem = () => {
    setBillItems([...billItems, { itemId: '', quantity: 1 }]);
  };

  const removeItem = (index) => {
    setBillItems(billItems.filter((_, i) => i !== index));
  };

  const updateItem = (index, field, value) => {
    const updated = [...billItems];
    updated[index][field] = value;
    setBillItems(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (billItems.length === 0) {
      toast.error('Please add at least one item');
      return;
    }

    setLoading(true);
    try {
      const billData = {
        userId: user.id,
        items: billItems.filter(item => item.itemId && item.quantity > 0)
      };
      
      await billsAPI.create(billData);
      toast.success('Bill created successfully');
      onSuccess();
    } catch (error) {
      toast.error('Failed to create bill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Create New Bill</h2>
          <button onClick={onClose} className="modal-close">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label className="form-label">Customer: {user?.fullName || user?.username}</label>
          </div>

          <div className="bill-items">
            <div className="section-header">
              <h3>Items</h3>
              <button type="button" onClick={addItem} className="btn btn-secondary btn-sm">
                <Plus size={16} />
                Add Item
              </button>
            </div>

            {billItems.map((billItem, index) => (
              <div key={index} className="bill-item-row">
                <select
                  value={billItem.itemId}
                  onChange={(e) => updateItem(index, 'itemId', parseInt(e.target.value))}
                  className="form-select"
                  required
                >
                  <option value="">Select Item</option>
                  {items.map(item => (
                    <option key={item.id} value={item.id}>
                      {item.name} - ${item.price}
                    </option>
                  ))}
                </select>
                
                <input
                  type="number"
                  min="1"
                  value={billItem.quantity}
                  onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value))}
                  className="form-input"
                  placeholder="Qty"
                  required
                />
                
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="btn btn-danger btn-sm"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {billItems.length === 0 && (
              <p className="text-center">No items added yet</p>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? <div className="spinner-sm"></div> : 'Create Bill'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const BillDetailsModal = ({ bill, onClose }) => {
  const calculateTotal = () => {
    return bill.billItems?.reduce((total, item) => {
      return total + (item.quantity * item.unitPrice);
    }, 0) || 0;
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>Bill #{bill.id} Details</h2>
          <button onClick={onClose} className="modal-close">&times;</button>
        </div>
        
        <div className="modal-body">
          <div className="bill-details">
            <div className="detail-row">
              <strong>Customer:</strong> {bill.user?.fullName || bill.user?.username}
            </div>
            <div className="detail-row">
              <strong>Date:</strong> {new Date(bill.createdAt).toLocaleDateString()}
            </div>
            <div className="detail-row">
              <strong>Items:</strong>
            </div>
            
            <table className="table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {bill.billItems?.map((item, index) => (
                  <tr key={index}>
                    <td>{item.item?.name || 'Unknown Item'}</td>
                    <td>{item.quantity}</td>
                    <td>${item.unitPrice?.toFixed(2)}</td>
                    <td>${(item.quantity * item.unitPrice).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            <div className="bill-total">
              <h3>Total: ${calculateTotal().toFixed(2)}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bills;
