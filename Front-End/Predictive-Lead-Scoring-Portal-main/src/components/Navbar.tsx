import { useState, useEffect } from 'react';
import { Building2, LogOut, User } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';

interface NavbarProps {
  onLogout: () => void;
}

export function Navbar({ onLogout }: NavbarProps) {
  const [userData, setUserData] = useState({
    name: 'Sales Agent',
    email: 'user@bank.com',
    initial: 'S'
  });

  useEffect(() => {
    // Coba ambil data dari LocalStorage
    const userStr = localStorage.getItem('user_profile');
    console.log("🔍 Navbar membaca LocalStorage:", userStr); // Debug

    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        
        // --- LOGIKA PINTAR DETEKSI NAMA ---
        // Cek berbagai kemungkinan nama field dari backend
        const name = user.fullname || user.full_name || user.fullName || user.username || 'Sales Agent';
        const email = user.email || `${user.username || 'user'}@bank.com`;
        
        setUserData({
          name: name,
          email: email,
          initial: name.charAt(0).toUpperCase()
        });
      } catch (error) {
        console.error("Gagal parsing data user", error);
      }
    }
  }, []);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg shadow-sm">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900 font-bold leading-tight">Lead Scoring Portal</h1>
              <p className="text-xs text-gray-500">Bank Marketing System</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-gray-900">{userData.name}</p>
                <p className="text-xs text-gray-500">{userData.email}</p>
              </div>
              <Avatar>
                <AvatarFallback className="bg-blue-100 text-blue-700 font-bold border border-blue-200">
                  {userData.initial}
                </AvatarFallback>
              </Avatar>
            </div>
            
            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Keluar
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}