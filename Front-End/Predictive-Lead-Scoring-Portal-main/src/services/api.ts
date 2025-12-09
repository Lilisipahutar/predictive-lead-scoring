import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Interceptor untuk Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor untuk Auto Refresh Token (Biarkan kode lama Anda di sini)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // ... (logika refresh token tetap sama, tidak perlu diubah)
    return Promise.reject(error);
  }
);

// --- AUTH ---
export const loginAPI = async (u: string, p: string) => (await api.post('/auth/login', { username: u, password: p })).data;
export const registerAPI = async (data: any) => {
  const payload = {
    username: data.username,
    password: data.password,
    fullname: data.fullname,
    email: data.email, 
    
    role: 'sales'
  };
  const res = await api.post('/auth/register', payload);
  return res.data;
};

export const logoutAPI = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  return await api.delete('/auth/logout', { 
    data: { refreshToken } 
  });
};
  
// --- LEADS (IMPLEMENTASI SESUAI README) ---

// 1. GET /api/leads (Ambil Semua Data)
export const getLeadsAPI = async () => (await api.get('/leads')).data;

// 2. GET /api/leads/:id (Ambil Detail Satu Nasabah)
export const getLeadByIdAPI = async (id: number) => {
  const response = await api.get(`/leads/${id}`);
  return response.data;
};

// 3. POST /api/leads (Tambah Nasabah Baru)
export const createLeadAPI = async (data: any) => {
  const response = await api.post('/leads', data);
  return response.data;
};

// 4. PUT /api/leads/:id (Update Data Nasabah)
export const updateLeadAPI = async (id: number, data: any) => {
  const response = await api.put(`/leads/${id}`, data);
  return response.data;
};

// 5. DELETE /api/leads/:id (Hapus Nasabah)
export const deleteLeadAPI = async (id: number) => {
  const response = await api.delete(`/leads/${id}`);
  return response.data;
};

// 6. GET /api/leads/status/:status (Filter Status - Opsional)
export const getLeadsByStatusAPI = async (status: string) => {
  const response = await api.get(`/leads/status/${status}`);
  return response.data;
};

// --- SCORING ---
export const calculateScoreAPI = async (leadId: number) => (await api.post(`/scoring/calculate/${leadId}`)).data;

export default api;