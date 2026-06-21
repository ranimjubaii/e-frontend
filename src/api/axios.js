import axios from 'axios';
import { BASE_URL } from './config';

const API = axios.create({
  baseURL: BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    if (config.url && !config.url.startsWith('/') && !config.url.startsWith('http')) {
      config.url = `/${config.url}`;
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);


API.interceptors.response.use(
  (response) => response,
  (error) => {
   
    const originalRequest = error.config || { url: 'unknown' };
    console.error(`[API Error] URL: ${originalRequest.url} | Status: ${error.response?.status}`);

    if (error.response && error.response.status === 401) {
      const isCriticalRoute = 
        originalRequest.url.includes('/auth/profile') || 
        originalRequest.url.includes('/users/me') ||
        originalRequest.url.includes('/admin'); // Added admin as critical

      if (isCriticalRoute && !window.location.pathname.includes('/login')) {
        console.warn("Session expired on critical route. Redirecting to login...");
        localStorage.clear(); // Clear all to be safe
        window.location.href = '/login';
      }
    }

    
    if (error.response?.status === 404) {
      console.error(`The path "${originalRequest.url}" was not found on the server. Check if your PHP file exists!`);
    }

    return Promise.reject(error);
  }
);

export default API;