import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// 1. Request Interceptor (Pasang Token)
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 2. Response Interceptor (Auto Refresh Token)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Jika Error 401 (Unauthorized) dan belum pernah retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');

        // Panggil endpoint Refresh Backend
        const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, { refreshToken });
        
        // Simpan token baru
        localStorage.setItem('accessToken', data.data.accessToken);
        
        // Ulangi request yang gagal tadi dengan token baru
        originalRequest.headers.Authorization = `Bearer ${data.data.accessToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Jika refresh gagal (token hangus), logout paksa
        localStorage.clear();
        window.location.href = '/'; // Redirect ke Login
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

// --- API FUNCTIONS ---

// Login
export const loginAPI = async (username: string, password: string) => {
  const response = await api.post('/auth/login', { username, password });
  return response.data;
};

// Register (Baru)
export const registerAPI = async (payload: any) => {
  // Payload: { username, password, email, fullname }
  const response = await api.post('/auth/register', payload);
  return response.data;
};

// Logout (Baru)
export const logoutAPI = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  // Backend butuh refreshToken untuk dihapus dari DB
  return await api.post('/auth/logout', { refreshToken });
};

// Leads & Scoring
export const getLeadsAPI = async () => {
  const response = await api.get('/ranking');
  return response.data;
};

export const calculateScoreAPI = async (leadId: number) => {
  const response = await api.post(`/scoring/calculate/${leadId}`);
  return response.data;
};

export default api;