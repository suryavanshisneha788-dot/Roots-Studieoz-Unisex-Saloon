/**
 * Centralized API client utility for ROOTS STUDIOS
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('roots_customer_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const getAdminAuthHeaders = () => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('roots_admin_token') : null;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const apiClient = {
  async get(endpoint) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          ...getAuthHeaders(),
        },
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const err = new Error(errorData.message || `API error: ${response.status}`);
        err.statusCode = response.status;
        throw err;
      }
      return response.json();
    } catch (err) {
      console.warn(`[API Client GET Warning] ${endpoint}:`, err.message);
      throw err;
    }
  },

  async post(endpoint, data) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(data),
      });
      const responseData = await response.json().catch(() => ({}));
      if (!response.ok) {
        const err = new Error(responseData.message || `API error: ${response.status}`);
        err.statusCode = response.status;
        throw err;
      }
      return responseData;
    } catch (err) {
      console.warn(`[API Client POST Warning] ${endpoint}:`, err.message);
      throw err;
    }
  },

  async put(endpoint, data) {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify(data),
      });
      const responseData = await response.json().catch(() => ({}));
      if (!response.ok) {
        const err = new Error(responseData.message || `API error: ${response.status}`);
        err.statusCode = response.status;
        throw err;
      }
      return responseData;
    } catch (err) {
      console.warn(`[API Client PUT Warning] ${endpoint}:`, err.message);
      throw err;
    }
  },

  async patch(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  },
};

export const bookingApi = {
  getStylists: (category) => apiClient.get(`/appointments/stylists${category ? `?category=${category}` : ''}`),
  getAvailability: (date, stylistId) => apiClient.get(`/appointments/availability?date=${date}${stylistId ? `&stylistId=${stylistId}` : ''}`),
  createAppointment: (data) => apiClient.post('/appointments', data),
  getAppointment: (reference) => apiClient.get(`/appointments/reference/${reference}`),
};

export const paymentApi = {
  getServicePrice: (serviceName) => apiClient.get(`/payments/price/${encodeURIComponent(serviceName)}`),
  createOrder: (payload) => apiClient.post('/payments/create-order', payload),
  verifyPayment: (payload) => apiClient.post('/payments/verify', payload),
  getPaymentReceipt: (transactionRef) => apiClient.get(`/payments/receipt/${encodeURIComponent(transactionRef)}`),
};

export const customerApi = {
  register: (data) => apiClient.post('/customer/register', data),
  login: (data) => apiClient.post('/customer/login', data),
  getProfile: () => apiClient.get('/customer/profile'),
  updateProfile: (data) => apiClient.put('/customer/profile', data),
  getDashboard: () => apiClient.get('/customer/dashboard'),
  getAppointments: (params = {}) => {
    const query = new URLSearchParams();
    if (params.filter) query.append('filter', params.filter);
    if (params.search) query.append('search', params.search);
    const qs = query.toString();
    return apiClient.get(`/customer/appointments${qs ? `?${qs}` : ''}`);
  },
  cancelAppointment: (bookingRef, reason) =>
    apiClient.post(`/customer/appointments/${encodeURIComponent(bookingRef)}/cancel`, { reason }),
  getPayments: () => apiClient.get('/customer/payments'),
};

export const adminApiClient = {
  async get(endpoint) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: { ...getAdminAuthHeaders() },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const err = new Error(data.message || `Admin API error: ${response.status}`);
      err.statusCode = response.status;
      throw err;
    }
    return data;
  },

  async post(endpoint, body) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const err = new Error(data.message || `Admin API error: ${response.status}`);
      err.statusCode = response.status;
      throw err;
    }
    return data;
  },

  async put(endpoint, body) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const err = new Error(data.message || `Admin API error: ${response.status}`);
      err.statusCode = response.status;
      throw err;
    }
    return data;
  },

  async patch(endpoint, body = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...getAdminAuthHeaders(),
      },
      body: JSON.stringify(body),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const err = new Error(data.message || `Admin API error: ${response.status}`);
      err.statusCode = response.status;
      throw err;
    }
    return data;
  },

  async delete(endpoint) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: { ...getAdminAuthHeaders() },
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const err = new Error(data.message || `Admin API error: ${response.status}`);
      err.statusCode = response.status;
      throw err;
    }
    return data;
  },
};

const buildQueryString = (params = {}) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== '') {
      query.append(key, val);
    }
  });
  const qs = query.toString();
  return qs ? `?${qs}` : '';
};

export const adminApi = {
  login: (credentials) => adminApiClient.post('/admin/login', credentials),
  getProfile: () => adminApiClient.get('/admin/me'),
  getDashboardStats: () => adminApiClient.get('/admin/dashboard'),
  getAppointments: (params = {}) => adminApiClient.get(`/admin/appointments${buildQueryString(params)}`),
  updateAppointmentStatus: (reference, data) =>
    adminApiClient.put(`/admin/appointments/${encodeURIComponent(reference)}/status`, data),
  getCustomers: (params = {}) => adminApiClient.get(`/admin/customers${buildQueryString(params)}`),
  getCustomerDetails: (id) => adminApiClient.get(`/admin/customers/${id}`),
  getServices: (params = {}) => adminApiClient.get(`/admin/services${buildQueryString(params)}`),
  createService: (data) => adminApiClient.post('/admin/services', data),
  updateService: (id, data) => adminApiClient.put(`/admin/services/${id}`, data),
  toggleServiceStatus: (id) => adminApiClient.patch(`/admin/services/${id}/toggle`),
  deleteService: (id) => adminApiClient.delete(`/admin/services/${id}`),
  getStylists: () => adminApiClient.get('/admin/stylists'),
  createStylist: (data) => adminApiClient.post('/admin/stylists', data),
  updateStylist: (id, data) => adminApiClient.put(`/admin/stylists/${id}`, data),
  toggleStylistAvailability: (id) => adminApiClient.patch(`/admin/stylists/${id}/availability`),
  getPayments: (params = {}) => adminApiClient.get(`/admin/payments${buildQueryString(params)}`),
  getAnalytics: (range = '30d') => adminApiClient.get(`/admin/analytics?range=${range}`),
};

