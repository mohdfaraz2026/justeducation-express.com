import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add request interceptor to attach token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor to handle errors
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Unauthorized - clear token and redirect to login
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
            window.location.href = '/admin/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: (credentials) => apiClient.post('/admin/login', credentials),
    register: (userData) => apiClient.post('/admin/register', userData)
};

// Streams API
export const streamsAPI = {
    getAll: () => apiClient.get('/admin/streams'),
    getById: (id) => apiClient.get(`/admin/streams/${id}`),
    create: (data) => apiClient.post('/admin/streams', data),
    update: (id, data) => apiClient.put(`/admin/streams/${id}`, data),
    delete: (id) => apiClient.delete(`/admin/streams/${id}`)
};

// Colleges API
export const collegesAPI = {
    getAll: (params) => apiClient.get('/admin/colleges', { params }),
    getById: (id) => apiClient.get(`/admin/colleges/${id}`),
    create: (data) => apiClient.post('/admin/colleges', data),
    update: (id, data) => apiClient.put(`/admin/colleges/${id}`, data),
    delete: (id) => apiClient.delete(`/admin/colleges/${id}`)
};

export default apiClient;
