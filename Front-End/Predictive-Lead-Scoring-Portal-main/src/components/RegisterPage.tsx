import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { UserPlus, User, Lock, CreditCard, ArrowLeft, Building2, Loader2, CheckCircle, Mail } from 'lucide-react';
import { registerAPI } from '../services/api';

interface RegisterPageProps {
  onSwitchToLogin: () => void;
}

export function RegisterPage({ onSwitchToLogin }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    username: '',
    fullname: '',
    email: '', // State Email Kembali
    password: ''
  });
  
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);
    
    // Validasi Frontend
    if (formData.username.length < 3) {
        setErrorMsg("Username minimal 3 karakter");
        setIsLoading(false);
        return;
    }
    if (!formData.email || !formData.email.includes('@')) {
        setErrorMsg("Email tidak valid");
        setIsLoading(false);
        return;
    }
    if (formData.password.length < 6) {
        setErrorMsg("Password minimal 6 karakter");
        setIsLoading(false);
        return;
    }

    try {
      await registerAPI(formData);
      setIsSuccess(true);
    } catch (error: any) {
      console.error("Register Error:", error);
      const msg = error.response?.data?.message || "Gagal mendaftar.";
      setErrorMsg("❌ " + msg);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center p-6 shadow-xl border-green-100">
          <CardContent className="pt-6 space-y-6">
            <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Registrasi Berhasil!</h2>
              <p className="text-gray-600">
                Akun Anda telah dibuat. Silakan masuk untuk mulai menggunakan dashboard.
              </p>
            </div>

            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg" 
              onClick={onSwitchToLogin}
            >
              Masuk ke Aplikasi
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-600 rounded-xl mb-4 shadow-sm">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-gray-900 font-bold text-2xl">Bergabung Tim Sales</h1>
          <p className="text-gray-600">Buat akun untuk akses Lead Scoring Portal</p>
        </div>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Daftar Akun Baru</CardTitle>
            <CardDescription>Isi data diri Anda dengan lengkap</CardDescription>
          </CardHeader>
          <CardContent>
            {errorMsg && (
              <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-md border border-red-200 flex items-center animate-pulse">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="space-y-2">
                <Label>Nama Lengkap</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <Input 
                    required 
                    placeholder="Contoh: Budi Santoso" 
                    className="pl-10 h-10"
                    value={formData.fullname}
                    onChange={e => setFormData({...formData, fullname: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <Input 
                    required 
                    placeholder="budi123" 
                    className="pl-10 h-10"
                    value={formData.username}
                    onChange={e => setFormData({...formData, username: e.target.value})}
                  />
                </div>
              </div>

              {/* INPUT EMAIL DIKEMBALIKAN */}
              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <Input 
                    required 
                    type="email"
                    placeholder="budi@bank.com" 
                    className="pl-10 h-10"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                  <Input 
                    required 
                    type="password" 
                    placeholder="******" 
                    className="pl-10 h-10"
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                  />
                </div>
                <p className="text-xs text-gray-500">Minimal 6 karakter.</p>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 h-10 mt-2" disabled={isLoading}>
                {isLoading ? (
                    <>
                        <Loader2 className="animate-spin mr-2 h-4 w-4"/> Memproses...
                    </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" /> Daftar Sekarang
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 pt-4 border-t text-center">
              <p className="text-sm text-gray-600 mb-2">Sudah punya akun?</p>
              <Button variant="outline" className="w-full" onClick={onSwitchToLogin}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Kembali ke Login
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}