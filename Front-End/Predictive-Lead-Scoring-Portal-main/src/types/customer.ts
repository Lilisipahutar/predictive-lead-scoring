export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  age: number;
  job: string;
  education: string;
  maritalStatus: string;
  
  // Data Finansial
  balance: number;
  housingLoan: boolean;
  personalLoan: boolean;
  
  // Data Kampanye & Kontak
  contactMethod: string;
  campaignCount: number; // Berapa kali dikontak di kampanye ini
  daysSinceLastContact: number; // pdays
  previousContacts: number; // Berapa kali dikontak sebelum kampanye ini
  poutcome: string; // Hasil kampanye sebelumnya
  lastContactMonth: string;
  lastContactDay: number;
  duration: number; // Durasi telepon

  // Data AI
  score: number;
  scoreCategory: string;
  status: string;
  joinDate: string;
}