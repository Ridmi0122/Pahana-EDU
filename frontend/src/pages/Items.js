import React, { useState, useEffect } from 'react';
import { itemsAPI } from '../services/api';
import { Plus, Search, Edit, Trash2, Package, ShoppingCart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Items = () => {
  const { isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [cart, setCart] = useState([]);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 12,
    totalPages: 0,
    totalElements: 0
  });

  useEffect(() => {
    loadItems();
    // Load cart from localStorage on component mount
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, [pagination.page, searchTerm, categoryFilter]);

  const loadItems = async () => {
    try {
      const params = {
        page: pagination.page,
        size: pagination.size,
        q: searchTerm,
        category: categoryFilter || undefined
      };
      
      const response = await itemsAPI.getAll(params);
      setItems(response.data.content || []);
      setPagination(prev => ({
        ...prev,
        totalPages: response.data.totalPages || 0,
        totalElements: response.data.totalElements || 0
      }));
    } catch (error) {
      toast.error('Failed to load items');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;

    try {
      await itemsAPI.delete(itemId);
      loadItems();
      toast.success('Item deleted successfully');
    } catch (error) {
      toast.error('Failed to delete item');
    }
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setShowModal(true);
  };

  const handleCreateItem = () => {
    setEditingItem(null);
    setShowModal(true);
  };

  const addToCart = (item) => {
    // Check if item has sufficient stock
    if (item.stock === 0) {
      toast.error('Item is out of stock');
      return;
    }

    // Get existing cart from localStorage
    const savedCart = localStorage.getItem('cart');
    const currentCart = savedCart ? JSON.parse(savedCart) : [];
    
    const existingItem = currentCart.find(cartItem => cartItem.id === item.id);
    let updatedCart;
    
    if (existingItem) {
      // Check if adding one more would exceed stock
      if (existingItem.quantity >= item.stock) {
        toast.error(`Cannot add more. Only ${item.stock} in stock`);
        return;
      }
      updatedCart = currentCart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      updatedCart = [...currentCart, { ...item, quantity: 1 }];
    }
    
    // Save to localStorage and update state
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCart(updatedCart);
    toast.success(`${item.name} added to cart`);
  };

  const categories = [...new Set(items.map(item => item.category).filter(Boolean))];

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="items-page">
      <div className="page-header">
        <div>
          <h1>{isAdmin ? 'Items Management' : 'Shop Items'}</h1>
          <p>{isAdmin ? 'Manage your inventory items' : 'Browse and purchase items'}</p>
        </div>
        {isAdmin && (
          <button onClick={handleCreateItem} className="btn btn-primary">
            <Plus size={18} />
            Add Item
          </button>
        )}
        {!isAdmin && (
          <div className="cart-summary">
            <ShoppingCart size={18} />
            <span>{cart.reduce((total, item) => total + item.quantity, 0)} items in cart</span>
            {cart.length > 0 && (
              <button 
                onClick={() => window.location.href = '/cart'} 
                className="btn btn-primary btn-sm"
              >
                View Cart & Checkout
              </button>
            )}
          </div>
        )}
      </div>

      <div className="page-controls">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
          />
        </div>
        
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="form-select"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {items.length > 0 ? (
        <>
          <div className="items-grid">
            {items.map((item) => (
              <div key={item.id} className="item-card">
                <div className="item-image">
                  {item.imageUrl ? (
                    <img 
                      src={item.imageUrl} 
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '120px',
                        objectFit: 'cover',
                        borderRadius: '8px'
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div style={{display: item.imageUrl ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', height: '120px'}}>
                    <Package size={48} />
                  </div>
                </div>
                <div className="item-header">
                  <h3>{item.name}</h3>
                  <div className="item-actions">
                    {isAdmin ? (
                      <>
                        <button
                          onClick={() => handleEditItem(item)}
                          className="btn btn-secondary btn-sm"
                          title="Edit Item"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id)}
                          className="btn btn-danger btn-sm"
                          title="Delete Item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => addToCart(item)}
                        className="btn btn-primary btn-sm"
                        title="Add to Cart"
                        disabled={item.stock === 0}
                      >
                        <ShoppingCart size={16} />
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="item-info">
                  <p className="item-description">{item.description}</p>
                  <div className="item-details">
                    <span className="item-price">${item.price?.toFixed(2)}</span>
                    <span className={`item-stock ${item.stock === 0 ? 'out-of-stock' : ''}`}>
                      {item.stock === 0 ? 'Out of Stock' : `Stock: ${item.stock}`}
                    </span>
                    {item.category && (
                      <span className="item-category">{item.category}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                disabled={pagination.page === 0}
                className="btn btn-secondary"
              >
                Previous
              </button>
              
              <span className="pagination-info">
                Page {pagination.page + 1} of {pagination.totalPages}
              </span>
              
              <button
                onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                disabled={pagination.page >= pagination.totalPages - 1}
                className="btn btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="empty-state">
          <Package size={64} />
          <h3>No items available</h3>
          <p>Check back later for new items to shop</p>
        </div>
      )}

      {showModal && (
        <ItemModal
          item={editingItem}
          onClose={() => setShowModal(false)}
          onSave={() => {
            setShowModal(false);
            loadItems();
          }}
        />
      )}
    </div>
  );
};

const ItemModal = ({ item, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: item?.name || '',
    description: item?.description || '',
    price: item?.price || '',
    stock: item?.stock || '',
    category: item?.category || '',
    imageUrl: item?.imageUrl || ''
  });
  const [uploading, setUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState(item?.imageUrl || '');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch('http://localhost:8080/api/v1/upload/image', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      const result = await response.json();
      const imageUrl = `http://localhost:8080${result.url}`;
      
      setFormData(prev => ({ ...prev, imageUrl }));
      setImagePreview(imageUrl);
      toast.success('Image uploaded successfully');
    } catch (error) {
      toast.error('Failed to upload image');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const itemData = {
        ...formData,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock) || 0
      };

      if (item) {
        await itemsAPI.update(item.id, itemData);
        toast.success('Item updated successfully');
      } else {
        await itemsAPI.create(itemData);
        toast.success('Item created successfully');
      }
      
      onSave();
    } catch (error) {
      toast.error(item ? 'Failed to update item' : 'Failed to create item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>{item ? 'Edit Item' : 'Create New Item'}</h2>
          <button onClick={onClose} className="modal-close">&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label htmlFor="name" className="form-label">Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              required
              placeholder="Enter item name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input"
              rows="3"
              placeholder="Enter item description"
            />
          </div>

          <div className="form-group">
            <label htmlFor="price" className="form-label">Price *</label>
            <input
              type="number"
              step="0.01"
              min="0"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="form-input"
              required
              placeholder="0.00"
            />
          </div>

          <div className="form-group">
            <label htmlFor="image" className="form-label">Product Image</label>
            <div className="image-upload-container">
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageUpload}
                className="form-input"
                disabled={uploading}
              />
              {uploading && <div className="upload-spinner">Uploading...</div>}
              {imagePreview && (
                <div className="image-preview">
                  <img src={imagePreview} alt="Preview" style={{maxWidth: '200px', maxHeight: '200px', objectFit: 'cover'}} />
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="stock" className="form-label">Stock Quantity</label>
            <input
              type="number"
              min="0"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="form-input"
              placeholder="0"
            />
          </div>

          <div className="form-group">
            <label htmlFor="category" className="form-label">Category</label>
            <input
              type="text"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter category"
            />
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? <div className="spinner-sm"></div> : (item ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Items;
