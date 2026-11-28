import axios from 'axios';

export const TOKEN_KEY = 'devtrack_token';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Send the saved token with every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
