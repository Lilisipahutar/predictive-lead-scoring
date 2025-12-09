import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Loader2 } from 'lucide-react';
import { Customer } from '../types/customer';

interface LeadFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: any) => Promise<void>;
  initialData?: Customer | null;
}

export function LeadFormDialog({ open, onClose, onSubmit, initialData }: LeadFormDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  // State Form (UI State)
  const [formData, setFormData] = useState({
    customer_id: '',
    usia: '',
    job: 'admin.',
    marital: 'single',
    education: 'university.degree',
    balance: '',
    housing: 'no',
    loan: 'no',
    contact_type: 'cellular',
    // Hidden Fields
    month: 'may',
    day_of_month: '1',
    duration: '100', 
    campaign: '1',
    pdays: '-1',
    previous: '0',
    poutcome: 'nonexistent'
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        ...formData,
        customer_id: initialData.customer_id || initialData.name,
        usia: String(initialData.age),
        job: initialData.job,
        marital: initialData.maritalStatus ? initialData.maritalStatus.toLowerCase() : 'single',
        education: initialData.education ? initialData.education.toLowerCase() : 'university.degree',
        balance: String(initialData.balance),
        housing: initialData.housingLoan ? 'yes' : 'no',
        loan: initialData.personalLoan ? 'yes' : 'no',
        contact_type: initialData.contactMethod ? initialData.contactMethod.toLowerCase() : 'cellular',
      });
    } else {
      setFormData({
        ...formData,
        customer_id: '',
        usia: '',
        job: 'admin.',
        marital: 'single',
        education: 'university.degree',
        balance: '',
        housing: 'no',
        loan: 'no',
        contact_type: 'cellular'
      });
    }
  }, [initialData, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // --- SANITASI DATA KONTAK (FIX ERROR 400) ---
      const validContacts = ['cellular', 'telephone', 'unknown'];
      let safeContact = formData.contact_type.toLowerCase();
      if (!validContacts.includes(safeContact)) {
          safeContact = 'unknown'; // Fallback aman
      }
      // --------------------------------------------

      // Base Payload (Data Bersih)
      const cleanPayload: any = {
        // Data Utama
        age: parseInt(formData.usia) || 0,
        balance: parseFloat(formData.balance) || 0,
        job: formData.job,
        marital: formData.marital,
        education: formData.education,
        
        // Boolean
        housing_loan: formData.housing === 'yes',
        personal_loan: formData.loan === 'yes',
        
        // Contact Type (Yang sudah diperbaiki)
        contact_type: safeContact,

        // Identitas & ML
        customer_id: formData.custom_id,
        notes: formData.real_name,
        day_of_month: 1,
        month: 'may',
        duration: parseInt(formData.duration),
        campaign: 1,
        pdays: -1,
        previous: 0,
        poutcome: 'nonexistent'
      };

      // Payload Khusus Create (Jika perlu field alias)
      if (!initialData) {
         cleanPayload.usia = parseInt(formData.usia);
         cleanPayload.housing = formData.housing === 'yes';
         cleanPayload.loan = formData.loan === 'yes';
         cleanPayload.contact_method = safeContact; // Gunakan yang aman
      }
      
      console.log("📤 Sending Payload:", cleanPayload);
      await onSubmit(cleanPayload);
      onClose();
    } catch (error: any) {
      console.error(error);
      const msg = error.response?.data?.message || error.response?.data?.errors?.[0]?.message || 'Gagal menyimpan data.';
      alert('❌ ' + msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-white max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Edit Nasabah' : 'Tambah Nasabah Baru'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          
          {/* UI ASLI ANDA (KEMBALI KE AWAL) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2">
              <Label>ID Nasabah / Nama</Label>
              <Input 
                name="customer_id" 
                required 
                placeholder="Contoh: CUST-999" 
                value={formData.customer_id} 
                onChange={handleChange} 
                disabled={!!initialData} 
              />
            </div>
            <div className="space-y-2">
              <Label>Usia</Label>
              <Input name="usia" type="number" required value={formData.usia} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label>Saldo (Rp)</Label>
              <Input name="balance" type="number" required value={formData.balance} onChange={handleChange} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Pekerjaan</Label>
              <select name="job" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.job} onChange={handleChange}>
                <option value="admin.">Admin</option>
                <option value="blue-collar">Blue Collar</option>
                <option value="technician">Technician</option>
                <option value="management">Management</option>
                <option value="student">Student</option>
                <option value="services">Services</option>
                <option value="retired">Retired</option>
                <option value="entrepreneur">Entrepreneur</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Pendidikan</Label>
              <select name="education" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.education} onChange={handleChange}>
                <option value="university.degree">University</option>
                <option value="high.school">High School</option>
                <option value="basic.9y">Basic</option>
                <option value="professional.course">Professional</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Status Pernikahan</Label>
              <select name="marital" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.marital} onChange={handleChange}>
                <option value="single">Single</option>
                <option value="married">Married</option>
                <option value="divorced">Divorced</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Tipe Kontak</Label>
              <select name="contact_type" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.contact_type} onChange={handleChange}>
                <option value="cellular">Cellular</option>
                <option value="telephone">Telephone</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Kredit Rumah?</Label>
              <select name="housing" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.housing} onChange={handleChange}>
                <option value="no">Tidak</option>
                <option value="yes">Ya</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>Pinjaman Pribadi?</Label>
              <select name="loan" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={formData.loan} onChange={handleChange}>
                <option value="no">Tidak</option>
                <option value="yes">Ya</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex justify-end gap-2 border-t mt-4">
            <Button type="button" variant="outline" onClick={onClose}>Batal</Button>
            <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700">
              {isLoading ? <Loader2 className="animate-spin h-4 w-4 mr-2"/> : 'Simpan Data'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}