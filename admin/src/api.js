const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const handleTokenExpiration = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userRole');
    localStorage.removeItem('adminUser');

    alert('Your session has expired. Please login again.');

    window.location.href = '/admin/login';
};

const getAuthToken = () => {
    const localToken = localStorage.getItem('adminToken');
    return localToken;
};
const isTokenExpired = (token) => {
    if (!token) return true;

    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;

        return payload.exp < (currentTime + 300);
    } catch (error) {
        return true;
    }
};

const makePublicRequest = async(url, options = {}) => {
    const isFormData = options.body instanceof FormData;
    const defaultHeaders = isFormData ? {} : {
        'Content-Type': 'application/json',
    };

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
        throw error;
    }
};

const makeRequest = async(url, options = {}) => {
    const token = getAuthToken();

    if (!token || isTokenExpired(token)) {
        handleTokenExpiration();
        throw new Error('Session expired. Please login again.');
    }

    const isFormData = options.body instanceof FormData;
    const defaultHeaders = isFormData ? {} : {
        'Content-Type': 'application/json',
    };

    if (token) {
        defaultHeaders.Authorization = `Bearer ${token}`;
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

        if (response.status === 401) {
            handleTokenExpiration();
            throw new Error('Session expired. Please login again.');
        }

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
        if (error.message.includes('Session expired') || error.message.includes('Please login')) {
            handleTokenExpiration();
        }
        console.error('API request failed:', error);
        throw error;
    }
};

export const adminProduct = {
    addProduct: (productData) =>
        makeRequest('/product/create', {
            method: 'POST',
            body: productData,
            headers: {},
        }),

    getProduct: () => makeRequest('/product/all'),
    deleteProduct: (productId) =>
        makeRequest(`/product/delete/${productId}`, {
            method: 'DELETE',
        }),
    editProduct: (productData, productId) =>
        makeRequest(`/product/update/${productId}`, {
            method: 'PUT',
            body: productData,
            headers: {},
        }),

}

export const adminOrder = {
    getAllOrders: () => makeRequest('/order/all'),
    updateOrderStatus: (orderId, status) =>
        makeRequest(`/order/update/${orderId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status }),
        }),
    getOrderById: (orderId) => makeRequest(`/order/${orderId}`),
};

export const adminAuth = {
    adminLogin: (formData) =>
        makePublicRequest('/admin/login', {
            method: 'POST',
            body: JSON.stringify(formData),
        }),
    adminRegister: (formData) =>
        makePublicRequest('/admin/create', {
            method: 'POST',
            body: JSON.stringify(formData),
        }),
};