// src/App.tsx
import { useState, useEffect } from 'react'; // Tambah useEffect
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { Dashboard } from './components/Dashboard';
import { loginAPI, logoutAPI } from './services/api';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [showRegister, setShowRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Cek login status saat aplikasi dibuka
  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    if (token) setIsLoggedIn(true);
  }, []);

  const handleLogin = async (username: string, password: string) => {
    try {
      setIsLoading(true);
      const result = await loginAPI(username, password);
      
      // --- DEBUGGING LOG (Cek Console Browser nanti) ---
      console.log("🔥 LOGIN SUCCESS! Full Response:", result);
      console.log("🔥 Isi result.data:", result.data);
      console.log("🔥 Isi result.data.user:", result.data?.user);
      // ------------------------------------------------
      
      // Simpan Token
      localStorage.setItem('accessToken', result.data.accessToken);
      localStorage.setItem('refreshToken', result.data.refreshToken);
      
      // LOGIKA PENYIMPANAN DATA USER (Kita perkuat di sini)
      // Cek di mana data user sebenarnya berada
      const userData = result.data.user || result.data; // Coba cari di .user atau di root data
      
      if (userData && (userData.username || userData.email)) {
        localStorage.setItem('user_profile', JSON.stringify(userData));
        console.log("✅ Data User Tersimpan di LocalStorage:", userData);
      } else {
        console.error("❌ Gagal menemukan data user di respons backend!");
      }
      
      setIsLoggedIn(true);
    } catch (error: any) {
      console.error("Login Error:", error);
      alert(error.response?.data?.message || "Login Gagal");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAPI();
    } catch (error) {
      console.error("Logout error", error);
    } finally {
      // Hapus semua data saat logout
      localStorage.clear(); 
      setIsLoggedIn(false);
    }
  };

  if (isLoggedIn) {
    return <Dashboard onLogout={handleLogout} />;
  }

  if (showRegister) {
    return <RegisterPage onSwitchToLogin={() => setShowRegister(false)} />;
  }

  return (
    <LoginPage 
      onLogin={handleLogin} 
      isLoading={isLoading} 
      onRegisterClick={() => setShowRegister(true)} 
    />
  );
}