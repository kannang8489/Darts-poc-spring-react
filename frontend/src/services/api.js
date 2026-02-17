import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
  
});

// Health Check
export const checkHealth = () => apiClient.get('/health');

// Hello endpoint
export const getHello = () => apiClient.get('/hello');

// Username endpoint
export const getUsername = () => apiClient.get('/username');

// Auth
export const login = (data) => apiClient.post('/auth/login', data);
export const register = (data) => apiClient.post('/auth/register', data);

// Dashboard Stats
export const getDashboardStats = () => apiClient.get('/dashboard/stats');

// Messages
export const getMessages = () => apiClient.get('/messages');
export const getMessageById = (id) => apiClient.get(`/messages/${id}`);
export const createMessage = (data) => apiClient.post('/messages', data);
export const updateMessage = (id, data) => apiClient.put(`/messages/${id}`, data);
export const deleteMessage = (id) => apiClient.delete(`/messages/${id}`);
export const searchMessages = (keyword) => apiClient.get(`/messages/search?keyword=${keyword}`);

// Mock message from backend
export const getMockMessage = () => apiClient.get('/mock-message');

export default apiClient;
