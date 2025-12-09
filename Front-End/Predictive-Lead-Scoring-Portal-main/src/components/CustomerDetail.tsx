import { Customer } from '../types/customer';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { Phone, Briefcase, GraduationCap, Home, CreditCard, Calendar, TrendingUp, DollarSign, MessageSquare } from 'lucide-react';

interface CustomerDetailProps {
  customer: Customer | null;
  open: boolean;
  onClose: () => void;
}

export function CustomerDetail({ customer, open, onClose }: CustomerDetailProps) {
  if (!customer) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  // Helper untuk menampilkan tanggal kontak terakhir
  const getLastContactDisplay = () => {
    if (customer.lastContactDay && customer.lastContactMonth) {
      // Capitalize month first letter
      const month = customer.lastContactMonth.charAt(0).toUpperCase() + customer.lastContactMonth.slice(1);
      return `${customer.lastContactDay} ${month}`;
    }
    return 'Belum dikontak';
  };

  const getScoreColor = (category: string) => {
    if (category === 'High') return 'bg-green-600';
    if (category === 'Medium') return 'bg-yellow-600';
    return 'bg-gray-600';
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Detail Nasabah</span>
            <Badge className={`${getScoreColor(customer.scoreCategory)} hover:${getScoreColor(customer.scoreCategory)} text-white border-none`}>
              {customer.scoreCategory} Priority
            </Badge>
          </DialogTitle>
          <DialogDescription>
            Informasi lengkap untuk proses outbound call
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Lead Score Section */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6 border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1 font-medium">Lead Score</p>
                {/* PERBAIKAN: Gunakan customer.score */}
                <p className="text-4xl font-bold text-gray-900">{customer.score}%</p>
                <p className="text-sm text-gray-600 mt-1">
                  Probabilitas berlangganan deposito
                </p>
              </div>
              <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-md">
                <TrendingUp className="w-10 h-10 text-white" />
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-3">Informasi Pribadi</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Briefcase className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Nama Lengkap</p>
                  <p className="text-gray-900 font-medium">{customer.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Calendar className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Usia</p>
                  <p className="text-gray-900 font-medium">{customer.age} tahun</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Briefcase className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pekerjaan</p>
                  <p className="text-gray-900 font-medium capitalize">{customer.job}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <GraduationCap className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pendidikan</p>
                  <p className="text-gray-900 font-medium capitalize">{customer.education}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Home className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Status Pernikahan</p>
                  {/* PERBAIKAN: Gunakan maritalStatus */}
                  <p className="text-gray-900 font-medium capitalize">{customer.maritalStatus}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <DollarSign className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Saldo Rekening</p>
                  <p className="text-gray-900 font-medium">{formatCurrency(customer.balance)}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Financial Information */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-3">Informasi Finansial</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Home className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Kredit Perumahan</p>
                  {/* PERBAIKAN: Gunakan housingLoan boolean */}
                  <Badge variant={customer.housingLoan ? 'default' : 'secondary'} className="mt-1">
                    {customer.housingLoan ? 'Ya' : 'Tidak'}
                  </Badge>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <CreditCard className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pinjaman Pribadi</p>
                  {/* PERBAIKAN: Gunakan personalLoan boolean */}
                  <Badge variant={customer.personalLoan ? 'default' : 'secondary'} className="mt-1">
                    {customer.personalLoan ? 'Ya' : 'Tidak'}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Campaign History */}
          <div>
            <h3 className="text-gray-900 font-semibold mb-3">Riwayat Kampanye</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <MessageSquare className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Jumlah Kontak</p>
                  {/* PERBAIKAN: Gunakan campaignCount */}
                  <p className="text-gray-900 font-medium">{customer.campaignCount}x kampanye ini</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Calendar className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Kontak Sebelumnya</p>
                  {/* PERBAIKAN: Gunakan previousContacts */}
                  <p className="text-gray-900 font-medium">{customer.previousContacts}x total</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <Calendar className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Kontak Terakhir</p>
                  {/* PERBAIKAN: Gunakan Helper Tanggal */}
                  <p className="text-gray-900 font-medium">{getLastContactDisplay()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button 
              className="flex-1 bg-blue-600 hover:bg-blue-700"
              onClick={() => window.open(`tel:${customer.phone}`)}
            >
              <Phone className="w-4 h-4 mr-2" />
              Hubungi Nasabah
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={onClose}
            >
              Tutup
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}