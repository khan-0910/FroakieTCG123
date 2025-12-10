// API Configuration for Froakie_TCG Store
// This file connects your frontend to the backend server

// IMPORTANT: After deploying backend, replace this URL with your actual backend URL
const API_CONFIG = {
    // Replace this with your Render.com backend URL after deployment
    baseURL: 'https://froakie-tcg-backend.onrender.com/api',
    timeout: 30000 // 30 seconds
};

// API Helper Function - Makes requests to backend
async function apiRequest(endpoint, options = {}) {
    try {
        const url = `${API_CONFIG.baseURL}${endpoint}`;
        const response = await fetch(url, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            }
        });
        
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error || 'API request failed');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Product API - All product-related operations
const ProductAPI = {
    // Get all products from backend
    getAll: () => apiRequest('/products'),
    
    // Get single product by ID
    getById: (id) => apiRequest(`/products/${id}`),
    
    // Create new product (Admin only)
    create: (product) => apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify(product)
    }),
    
    // Update existing product (Admin only)
    update: (id, product) => apiRequest(`/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(product)
    }),
    
    // Delete product (Admin only)
    delete: (id) => apiRequest(`/products/${id}`, {
        method: 'DELETE'
    })
};

// Order API - All order-related operations
const OrderAPI = {
    // Create new order and get Razorpay order ID
    create: (orderData) => apiRequest('/create-order', {
        method: 'POST',
        body: JSON.stringify(orderData)
    }),
    
    // Verify payment after customer pays
    verify: (paymentData) => apiRequest('/verify-payment', {
        method: 'POST',
        body: JSON.stringify(paymentData)
    }),
    
    // Get all orders (Admin only)
    getAll: () => apiRequest('/orders'),
    
    // Get single order by ID
    getById: (id) => apiRequest(`/orders/${id}`)
};

console.log('✅ API Configuration loaded');
console.log('Backend URL:', API_CONFIG.baseURL);
