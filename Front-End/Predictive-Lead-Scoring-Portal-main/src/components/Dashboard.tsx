import { useState, useMemo, useEffect } from 'react';
import { Customer } from '../types/customer';
// Import API Lengkap
import { getLeadsAPI, createLeadAPI, updateLeadAPI, deleteLeadAPI } from '../services/api';
import { Navbar } from './Navbar';
import { StatsCards } from './StatsCards';
import { FilterPanel } from './FilterPanel';
import { CustomerTable } from './CustomerTable';
import { CustomerDetail } from './CustomerDetail';
import { LeadFormDialog } from './LeadFormDialog';
import { Button } from './ui/button';
import { Plus } from 'lucide-react';

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [scoreFilter, setScoreFilter] = useState('all');
  const [jobFilter, setJobFilter] = useState('all');
  
  // Selection States
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  
  // CRUD States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // --- FETCH DATA ---
  const fetchData = async () => {
    try {
      setIsLoading(true);
      const result = await getLeadsAPI();

      let rawData = [];
      if (Array.isArray(result)) rawData = result;
      else if (result.data && Array.isArray(result.data)) rawData = result.data;
      else if (result.data && result.data.leads) rawData = result.data.leads;

      const mappedData: Customer[] = rawData.map((item: any) => {
        // Parsing Score & Category
        const rawScore = item.score !== undefined ? item.score : (item.probability || 0);
        const scoreDecimal = parseFloat(String(rawScore)); 
        const scorePercent = isNaN(scoreDecimal) ? 0 : Math.round(scoreDecimal * 100);
        
        let category = 'Low';
        if (scorePercent >= 70) category = 'High';
        else if (scorePercent >= 40) category = 'Medium';

        return {
          id: item.id, 
          name: item.notes ? item.notes : (item.customer_id || `Nasabah #${item.id}`),
          email: item.email || `user.${item.id}@bank.com`,
          phone: '0812-xxxx-xxxx',
          
          age: parseInt(item.age) || 0, 
          job: item.job || '-',
          education: item.education || '-', 
          maritalStatus: item.marital || '-', 
          
          balance: parseFloat(item.balance) || 0,
          housingLoan: (item.housing_loan === true || item.housing_loan === 'yes'),
          personalLoan: (item.personal_loan === true || item.personal_loan === 'yes'),

          contactMethod: item.contact_type || '-',
          campaignCount: parseInt(item.campaign) || 0,
          daysSinceLastContact: parseInt(item.pdays) || -1,
          previousContacts: parseInt(item.previous) || 0,
          poutcome: item.poutcome || 'unknown',
          
          lastContactDay: item.day_of_month || 1,
          lastContactMonth: item.month || '-',
          duration: parseInt(item.duration) || 0,

          score: scorePercent,
          scoreCategory: category,
          status: item.status || 'Active',
          joinDate: item.created_at || new Date().toISOString()
        };
      });

      setCustomers(mappedData);
    } catch (error) {
      console.error("Gagal mengambil data leads:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- CRUD HANDLERS ---

  // 1. Handle Submit (Create/Update)
  const handleFormSubmit = async (data: any) => {
    try {
      if (editingCustomer) {
        // Mode Edit
        await updateLeadAPI(editingCustomer.id, data);
        alert('✅ Data berhasil diperbarui!');
      } else {
        // Mode Create
        await createLeadAPI(data);
        alert('✅ Nasabah baru berhasil ditambahkan!');
      }
      fetchData(); // Refresh Data
      setIsFormOpen(false);
      setEditingCustomer(null);
    } catch (error: any) {
      console.error("Form Error:", error);
      alert('❌ Gagal menyimpan data: ' + (error.response?.data?.message || 'Error Server'));
    }
  };

  // 2. Handle Delete
  const handleDelete = async (id: number) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus data nasabah ini?')) return;

    try {
      await deleteLeadAPI(id);
      alert('🗑️ Data berhasil dihapus.');
      fetchData(); // Refresh Data
    } catch (error) {
      console.error("Delete Error:", error);
      alert('❌ Gagal menghapus data.');
    }
  };

  // --- FILTER LOGIC (Improved) ---
  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const matchesSearch = 
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        String(customer.id).toLowerCase().includes(searchQuery.toLowerCase());
        
      // Filter Score Category (Case Insensitive)
      const matchesScore = 
        scoreFilter === 'all' || 
        customer.scoreCategory.toLowerCase() === scoreFilter.toLowerCase();
        
      // Filter Job
      const matchesJob = 
        jobFilter === 'all' || 
        customer.job.toLowerCase() === jobFilter.toLowerCase();
        
      return matchesSearch && matchesScore && matchesJob;
    });
  }, [searchQuery, scoreFilter, jobFilter, customers]);

  const stats = useMemo(() => {
    const high = filteredCustomers.filter(c => c.scoreCategory === 'High').length;
    const medium = filteredCustomers.filter(c => c.scoreCategory === 'Medium').length;
    const low = filteredCustomers.filter(c => c.scoreCategory === 'Low').length;
    return { total: filteredCustomers.length, high, medium, low };
  }, [filteredCustomers]);

  const handleReset = () => {
    setSearchQuery('');
    setScoreFilter('all');
    setJobFilter('all');
  };

  // --- RENDER ---
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onLogout={onLogout} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header Dashboard & Tombol Tambah */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <h1 className="text-gray-900 mb-2 font-bold text-2xl">Dashboard Lead Scoring</h1>
            <p className="text-gray-600">
              Daftar nasabah potensial untuk kampanye deposito (Real-Time Data)
            </p>
          </div>
          <Button 
            onClick={() => { setEditingCustomer(null); setIsFormOpen(true); }} 
            className="bg-blue-600 hover:bg-blue-700 shadow-sm"
          >
            <Plus className="w-4 h-4 mr-2" /> Tambah Nasabah
          </Button>
        </div>

        <div className="space-y-6">
          <StatsCards totalLeads={stats.total} highScoreLeads={stats.high} mediumScoreLeads={stats.medium} lowScoreLeads={stats.low} />
          
          <FilterPanel 
            searchQuery={searchQuery} onSearchChange={setSearchQuery} 
            scoreFilter={scoreFilter} onScoreFilterChange={setScoreFilter} 
            jobFilter={jobFilter} onJobFilterChange={setJobFilter} 
            onReset={handleReset} 
          />
          
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-gray-600 font-medium">
                Menampilkan {filteredCustomers.length} dari {customers.length} nasabah
              </p>
            </div>
            
            {/* TABLE DENGAN CRUD PROPS */}
            <CustomerTable 
              customers={filteredCustomers} 
              onViewDetails={setSelectedCustomer}
              onEdit={(c) => { setEditingCustomer(c); setIsFormOpen(true); }}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </main>

      {/* DIALOG FORM (CREATE/EDIT) */}
      <LeadFormDialog 
        open={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
        onSubmit={handleFormSubmit}
        initialData={editingCustomer}
      />

      {/* DIALOG DETAIL */}
      <CustomerDetail 
        customer={selectedCustomer} 
        open={!!selectedCustomer} 
        onClose={() => setSelectedCustomer(null)} 
      />
    </div>
  );
}