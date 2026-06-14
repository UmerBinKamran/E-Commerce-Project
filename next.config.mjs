// API Utility Module
const api = (() => {
  const BASE_URL = 'http://localhost:5000/api';

  const request = async (method, endpoint, body = null) => {
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include', // Include cookies for session
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, options);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `Error: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error(`API Error (${method} ${endpoint}):`, error.message);
      throw error;
    }
  };

  return {
    // Authentication
    register: (username, email, password, confirmPassword) =>
      request('POST', '/auth/register', { username, email, password, confirmPassword }),

    login: (email, password) =>
      request('POST', '/auth/login', { email, password }),

    logout: () =>
      request('POST', '/auth/logout'),

    getCurrentUser: () =>
      request('GET', '/auth/user'),

    // Products
    getProducts: () =>
      request('GET', '/products'),

    getProduct: (id) =>
      request('GET', `/products/${id}`),

    // Orders
    createOrder: (items, totalAmount, shippingAddress) =>
      request('POST', '/orders', { items, totalAmount, shippingAddress }),

    getOrders: () =>
      request('GET', '/orders'),

    getOrder: (id) =>
      request('GET', `/orders/${id}`),

    // Seed data (for testing)
    seedDatabase: () =>
      request('POST', '/seed'),
  };
})();
