const LeadsService = require('./services/LeadsService');
const ScoringService = require('./services/ScoringService');
const pool = require('./config/db'); 

const dummyLeads = [
  {
    customer_id: 'CUST-001',
    age: 58,
    job: 'management',
    marital: 'married',
    education: 'tertiary',
    default_credit: false,
    balance: 2143,
    housing_loan: true,
    personal_loan: false,
    contact_type: 'cellular',
    day_of_month: 5,
    month: 'may',
    duration: 261,
    campaign: 1,
    pdays: -1,
    previous: 0,
    poutcome: 'unknown'
  },
  {
    customer_id: 'CUST-002',
    age: 35,
    job: 'technician',
    marital: 'single',
    education: 'secondary',
    default_credit: false,
    balance: 5000,
    housing_loan: false,
    personal_loan: false,
    contact_type: 'cellular',
    day_of_month: 12,
    month: 'aug',
    duration: 500,
    campaign: 1,
    pdays: -1,
    previous: 0,
    poutcome: 'unknown'
  },
  {
    customer_id: 'CUST-003',
    age: 28,
    job: 'student',
    marital: 'single',
    education: 'secondary',
    default_credit: true,
    balance: 0,
    housing_loan: false,
    personal_loan: true,
    contact_type: 'telephone',
    day_of_month: 20,
    month: 'jul',
    duration: 50,
    campaign: 5,
    pdays: -1,
    previous: 0,
    poutcome: 'unknown'
  },
  {
    customer_id: 'CUST-004',
    age: 45,
    job: 'blue-collar',
    marital: 'married',
    education: 'primary',
    default_credit: false,
    balance: 150,
    housing_loan: true,
    personal_loan: true,
    contact_type: 'unknown',
    day_of_month: 5,
    month: 'may',
    duration: 100,
    campaign: 1,
    pdays: -1,
    previous: 0,
    poutcome: 'unknown'
  },
  {
    customer_id: 'CUST-005',
    age: 32,
    job: 'admin',
    marital: 'married',
    education: 'university.degree',
    default_credit: false,
    balance: 12000,
    housing_loan: false,
    personal_loan: false,
    contact_type: 'cellular',
    day_of_month: 15,
    month: 'jun',
    duration: 800,
    campaign: 1,
    pdays: 100,
    previous: 2,
    poutcome: 'success'
  }
];

async function runSimulation() {
  console.log("MEMULAI SIMULASI (VERSION 2)...");
  
  try {
    for (const leadData of dummyLeads) {
      console.log(`\n---------------------------------------------`);
      console.log(`Memproses Nasabah: ${leadData.customer_id} (${leadData.job})`);
      
      let leadId;
      try {
        const lead = await LeadsService.createLead(leadData);
        leadId = lead.id;
        console.log(` Database: Data tersimpan (ID: ${leadId})`);
      } catch (error) {
        if (error.code === '23505') { 
             console.log(` Database: Nasabah sudah ada, melewati insert...`);
             const existing = await LeadsService.getLeadByCustomerId(leadData.customer_id);
             leadId = existing.id;
        } else {
            throw error;
        }
      }
      console.log(`   🤖 AI Brain: Sedang menghitung probabilitas...`);     
      const prediction = await ScoringService.calculateScoreWithExplanation({ leadId: leadId }, true);      
      console.log(`   🎯 HASIL PREDIKSI:`);
      console.log(`      - Skor: ${(prediction.probability * 100).toFixed(2)}%`);
      console.log(`      - Label: ${prediction.label}`);
    }

    console.log(`\n SIMULASI SELESAI! Cek Dashboard Frontend.`);

  } catch (error) {
    console.error("Terjadi Kesalahan:", error);
  } finally {
    if(pool) await pool.end();
    process.exit(0);
  }
}

runSimulation();