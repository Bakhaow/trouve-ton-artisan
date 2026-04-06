import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Artisans endpoints
export const artisansAPI = {
  getAll: () => api.get('/artisans'),
  getById: (id) => api.get(`/artisans/${id}`),
  getByQuery: (query) => api.get('/artisans', { params: query }),
  create: (data) => api.post('/artisans', data),
  update: (id, data) => api.put(`/artisans/${id}`, data),
  delete: (id) => api.delete(`/artisans/${id}`),
};

// Categories endpoints
export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
};

// Contact endpoints
export const contactAPI = {
  getAll: () => api.get('/contact'),
  getById: (id) => api.get(`/contact/${id}`),
  create: (data) => api.post('/contact', data),
};

export default api;
