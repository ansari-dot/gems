const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const makeRequest = async (url, options = {}) => {
  const isFormData = options.body instanceof FormData;
  const defaultHeaders = isFormData ? {} : {
    'Content-Type': 'application/json',
  };

  const token = localStorage.getItem('token') || document.cookie
    .split('; ')
    .find(row => row.startsWith('token='))
    ?.split('=')[1];

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    credentials: 'include',
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.message || `HTTP error! status: ${response.status}`
      );
    }

    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return await response.json();
    } else {
      return await response.text();
    }
  } catch (error) {
    console.error('API request failed:', error);
    
    if (error.message.includes('401') || error.message.includes('Unauthorized')) {
      localStorage.removeItem('token');
      localStorage.removeItem('cartItems');
      window.dispatchEvent(new CustomEvent('auth:logout'));
    }
    
    throw error;
  }
};

// Product API functions
export const productAPI = {
  // Get all products
  getAllProducts: () => makeRequest('/product/all'),
  
  // Get product by ID
  getProductById: (id) => makeRequest(`/product/${id}`),
  
  // Search products by name
  searchProductsByName: (name) => makeRequest(`/product/search/name/${name}`),
  
  // Get products by category
  getProductsByCategory: (category) => makeRequest(`/product/search/category/${category}`),
  
  // Search products by price range
  searchProductsByPrice: (minPrice, maxPrice) => 
    makeRequest(`/product/search/price?minPrice=${minPrice}&maxPrice=${maxPrice}`),
};

// User API functions
export const userAPI = {
  // Register new user
  register: (userData) => makeRequest('/user/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  
  // Login user
  login: (credentials) => makeRequest('/user/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  
  // Logout user
  logout: () => makeRequest('/user/logout', {
    method: 'POST',
  }),
  
  // Get user profile
  getProfile: () => makeRequest('/user/profile'),
  
  // Update user profile
  updateProfile: (userData) => makeRequest('/user/update', {
    method: 'PUT',
    body: JSON.stringify(userData),
  }),
};

// Cart API functions
export const cartAPI = {
  // Add item to cart
  addToCart: (productId, quantity = 1) => makeRequest('/cart/add', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  }),
  
  // Remove item from cart
  removeFromCart: (productId) => makeRequest('/cart/remove', {
    method: 'POST',
    body: JSON.stringify({ productId }),
  }),
  
  // Increase item quantity
  increaseQuantity: (productId) => makeRequest('/cart/increase', {
    method: 'POST',
    body: JSON.stringify({ productId }),
  }),
  
  // Decrease item quantity
  decreaseQuantity: (productId) => makeRequest('/cart/decrease', {
    method: 'POST',
    body: JSON.stringify({ productId }),
  }),
  
  // Get cart items
  getCart: () => makeRequest('/cart'),
  
  // Clear cart
  clearCart: () => makeRequest('/cart/clear', {
    method: 'POST',
  }),
};

// Payment API functions
export const paymentAPI = {
  initiatePayfast: (payload) => makeRequest('/payment/payfast/initiate', {
    method: 'POST',
    body: JSON.stringify(payload || {}),
  }),
};

// Order API functions
export const orderAPI = {
  getMyOrders: () => makeRequest('/order/my-orders'),
  getById: (id) => makeRequest(`/order/${id}`),
  cancel: (id) => makeRequest(`/order/cancel/${id}`, { method: 'PUT' }),
};

export default makeRequest;