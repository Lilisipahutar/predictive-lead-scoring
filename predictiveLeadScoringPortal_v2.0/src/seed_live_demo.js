const LeadsService = require('./services/LeadsService');
const ScoringService = require('./services/ScoringService');
const pool = require('./config/db');
const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

async function runLiveDemo() {
  console.log("MEMULAI LIVE DEMO: MENGHASILKAN DATA BARU...");
  
  const jobs = ['admin', 'technician', 'management', 'student', 'blue-collar'];
  const educations = ['tertiary', 'secondary', 'primary', 'university.degree'];
  const maritals = ['married', 'single', 'divorced'];

  try {
    for (let i = 1; i <= 3; i++) {
      const uniqueId = `LIVE-${Date.now()}-${i}`; 
      const job = getRandom(jobs);
      const balance = getRandomInt(100, 20000); 
      
      const newLead = {
        customer_id: uniqueId,
        age: getRandomInt(20, 60),
        job: job,
        marital: getRandom(maritals),
        education: getRandom(educations),
        default_credit: false,
        balance: balance,
        housing_loan: Math.random() < 0.5,
        personal_loan: Math.random() < 0.5,
        contact_type: 'cellular',
        day_of_month: getRandomInt(1, 28),
        month: 'nov',
        duration: getRandomInt(50, 1000),
        campaign: 1,
        pdays: -1,
        previous: 0,
        poutcome: 'nonexistent'
      };

      console.log(`\n---------------------------------------------`);
      console.log(`Incoming Lead #${i}: ${uniqueId} | Job: ${job} | Saldo: ${balance}`);

      const lead = await LeadsService.createLead(newLead);
      console.log(`DB: Data tersimpan. ID Database: ${lead.id}`);

      console.log(`AI: Mengirim data ke model Machine Learning...`);
      const prediction = await ScoringService.calculateScoreWithExplanation({ leadId: lead.id }, true);
      
      console.log(`HASIL PREDIKSI:`);
      console.log(` - Skor: ${(prediction.probability * 100).toFixed(1)}%`);
      console.log(` - Kategori: ${prediction.probability >= 0.7 ? '🔥 HIGH' : '❄️ LOW'}`);
    }

    console.log(`\n DEMO SELESAI! Silakan Refresh Dashboard.`);

  } catch (error) {
    console.error("Error:", error);
  } finally {
    process.exit(0);
  }
}

runLiveDemo();