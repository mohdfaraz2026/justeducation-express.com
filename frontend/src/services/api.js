import axios from 'axios';

// Create axios instance with base configuration
const baseURL = import.meta.env.VITE_API_URL ||
    (window.location.hostname === 'localhost' ? 'http://localhost:5000/api' : `http://${window.location.hostname}:5000/api`);

const api = axios.create({
    baseURL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add auth token to requests if available
api.interceptors.request.use(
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

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Don't redirect on 401 - listing page is public
            // Only clear tokens if they exist
            if (localStorage.getItem('adminToken')) {
                localStorage.removeItem('adminToken');
                localStorage.removeItem('adminUser');
            }
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    login: (credentials) => api.post('/admin/login', credentials),
    register: (data) => api.post('/admin/register', data),
    getMe: () => api.get('/admin/me')
};

// Streams API
export const streamsAPI = {
    // Public endpoints
    getAll: () => api.get('/streams'),
    getById: (id) => api.get(`/streams/${id}`),

    // Admin endpoints
    getAllAdmin: () => api.get('/admin/streams'),
    create: (data) => api.post('/admin/streams', data),
    update: (id, data) => api.put(`/admin/streams/${id}`, data),
    delete: (id) => api.delete(`/admin/streams/${id}`)
};

// Colleges API
export const collegesAPI = {
    // Public endpoints
    getAll: (params) => api.get('/colleges', { params }),
    getById: (id) => api.get(`/colleges/${id}`),
    getFilters: () => api.get('/colleges/filters'),

    // Admin endpoints
    getAllAdmin: () => api.get('/admin/colleges'),
    create: (data) => api.post('/admin/colleges', data),
    update: (id, data) => api.put(`/admin/colleges/${id}`, data),
    delete: (id) => api.delete(`/admin/colleges/${id}`)
};

// Upload API
export const uploadAPI = {
    // Upload single image
    uploadImage: (file, collegeId, category = 'gallery', onProgress) => {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('collegeId', collegeId);
        formData.append('category', category);

        return api.post('/upload/image', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            onUploadProgress: (progressEvent) => {
                if (onProgress && progressEvent.total) {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onProgress(percentCompleted);
                }
            }
        });
    },

    // Upload single video
    uploadVideo: (file, collegeId, category = 'gallery', onProgress) => {
        const formData = new FormData();
        formData.append('video', file);
        formData.append('collegeId', collegeId);
        formData.append('category', category);

        return api.post('/upload/video', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            onUploadProgress: (progressEvent) => {
                if (onProgress && progressEvent.total) {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onProgress(percentCompleted);
                }
            }
        });
    },

    // Upload multiple media files
    uploadMedia: (files, collegeId, category = 'gallery', onProgress) => {
        const formData = new FormData();
        files.forEach(file => {
            formData.append('media', file);
        });
        formData.append('collegeId', collegeId);
        formData.append('category', category);

        return api.post('/upload/media', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            },
            onUploadProgress: (progressEvent) => {
                if (onProgress && progressEvent.total) {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                    onProgress(percentCompleted);
                }
            }
        });
    },

    // Delete uploaded media
    deleteMedia: (filename, collegeId) => {
        return api.delete(`/upload/${filename}`, {
            params: { collegeId }
        });
    },

    // Initialize college directory
    initCollegeDirectory: (collegeId) => {
        return api.post(`/upload/college/${collegeId}/init`);
    },

    // Get storage statistics
    getStorageStats: (collegeId) => {
        return api.get(`/upload/college/${collegeId}/stats`);
    }
};


export default api;

