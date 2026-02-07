import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth APIs
export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getProfile: () => api.get('/auth/me'),
    updateProfile: (data) => api.put('/auth/updateprofile', data),
};

// Courses APIs
export const coursesAPI = {
    getAll: (params) => api.get('/courses', { params }),
    getById: (id) => api.get(`/courses/${id}`),
    create: (data) => api.post('/courses', data),
    update: (id, data) => api.put(`/courses/${id}`, data),
    delete: (id) => api.delete(`/courses/${id}`),
};

// Coaches APIs
export const coachesAPI = {
    getAll: (params) => api.get('/coaches', { params }),
    getById: (id) => api.get(`/coaches/${id}`),
    create: (data) => api.post('/coaches', data),
    update: (id, data) => api.put(`/coaches/${id}`, data),
    delete: (id) => api.delete(`/coaches/${id}`),
};

// Bookings APIs
export const bookingsAPI = {
    getAll: (params) => api.get('/bookings', { params }),
    getMyBookings: () => api.get('/bookings/my-bookings'),
    getById: (id) => api.get(`/bookings/${id}`),
    create: (data) => api.post('/bookings', data),
    cancel: (id) => api.put(`/bookings/${id}/cancel`),
    updateStatus: (id, data) => api.put(`/bookings/${id}/status`, data),
};

// Enquiries APIs
export const enquiriesAPI = {
    submit: (data) => api.post('/enquiries', data),
    getAll: (params) => api.get('/enquiries', { params }),
    getById: (id) => api.get(`/enquiries/${id}`),
    update: (id, data) => api.put(`/enquiries/${id}`, data),
    delete: (id) => api.delete(`/enquiries/${id}`),
};

// Testimonials APIs
export const testimonialsAPI = {
    getAll: (params) => api.get('/testimonials', { params }),
    submit: (data) => api.post('/testimonials', data),
    approve: (id, approved) => api.put(`/testimonials/${id}/approve`, { approved }),
    delete: (id) => api.delete(`/testimonials/${id}`),
};

// Blogs APIs
export const blogsAPI = {
    getAll: (params) => api.get('/blogs', { params }),
    getBySlug: (slug) => api.get(`/blogs/slug/${slug}`),
    getById: (id) => api.get(`/blogs/${id}`),
    create: (data) => api.post('/blogs', data),
    update: (id, data) => api.put(`/blogs/${id}`, data),
    delete: (id) => api.delete(`/blogs/${id}`),
    getCategories: () => api.get('/blogs/categories/list'),
};

// Payments APIs
export const paymentsAPI = {
    createOrder: (data) => api.post('/payments/create-order', data),
    verify: (data) => api.post('/payments/verify', data),
    getMyPayments: () => api.get('/payments/my-payments'),
    getAll: (params) => api.get('/payments', { params }),
    getKey: () => api.get('/payments/key'),
};

export default api;
