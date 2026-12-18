import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https:///v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optional: Add interceptors for authentication or error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Centralized error logging
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default apiClient;
