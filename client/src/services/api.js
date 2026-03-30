import axios from 'axios';

const baseURL = (import.meta.env.VITE_API_URL || 'https://votersub-bck.vercel.app').replace(/\/+$/, '');

const api = axios.create({
  baseURL,
  withCredentials: true,
});

// Attach JWT token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('guestpod_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
