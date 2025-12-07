import axios from 'axios';

// Use the proxy setting from package.json or fall back to explicit backend URL
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api/products';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false,
});

// Add a request interceptor to handle CORS
apiClient.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const productAPI = {
  // Get all products
  getAllProducts: () => {
    return apiClient.get('/');
  },

  // Get product by ID
  getProductById: (id) => {
    return apiClient.get(`/${id}`);
  },

  // Create a new product
  createProduct: (productData) => {
    return apiClient.post('/', productData);
  },

  // Update product
  updateProduct: (id, productData) => {
    return apiClient.put(`/${id}`, productData);
  },

  // Delete product
  deleteProduct: (id) => {
    return apiClient.delete(`/${id}`);
  },

  // Search products by name
  searchByName: (name) => {
    return apiClient.get('/search', {
      params: { name },
    });
  },
};

export default apiClient;

