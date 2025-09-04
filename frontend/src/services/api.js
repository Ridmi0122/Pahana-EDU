import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:8080',
  withCredentials: true, // Important for session-based auth
  timeout: 5000, // 5 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.log('API Error:', error.response?.status, error.response?.data);
    console.log('Full error object:', error);
    
    // Don't auto-redirect on login page to avoid infinite loops
    if (error.response?.status === 401 && !window.location.pathname.includes('/login')) {
      console.log('Unauthorized access, redirecting to login');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/api/v1/auth/login', credentials),
  register: (userData) => api.post('/api/v1/auth/register', userData),
  logout: () => api.post('/api/v1/auth/logout'),
  me: () => api.get('/api/v1/auth/me'),
  check: () => api.get('/api/v1/auth/check'),
};

// Bills API
export const billsAPI = {
  getAll: () => api.get('/api/bills'),
  getById: (id) => api.get(`/api/bills/${id}`),
  create: (billData) => api.post('/api/bills', billData),
  delete: (id) => api.delete(`/api/bills/${id}`),
  downloadPdf: (id) => api.get(`/api/bills/download-pdf/${id}`, { responseType: 'blob' }),
  print: (id) => api.get(`/api/bills/print/${id}`),
};

// Items API
export const itemsAPI = {
  getAll: (params = {}) => api.get('/api/v1/items', { params }),
  getById: (id) => api.get(`/api/v1/items/${id}`),
  create: (itemData) => api.post('/api/v1/items', itemData),
  update: (id, itemData) => api.put(`/api/v1/items/${id}`, itemData),
  delete: (id) => api.delete(`/api/v1/items/${id}`),
};

export default api;
