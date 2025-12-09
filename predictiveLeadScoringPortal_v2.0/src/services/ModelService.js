const ort = require('onnxruntime-node');
const path = require('path');
const fs = require('fs');
const autoBind = require('../utils/autoBind');
const config = require('../config/environment');

class ModelService {
  constructor() {
    this.model = null;
    
    this.modelPath = path.isAbsolute(config.model.path) 
      ? config.model.path 
      : path.join(process.cwd(), config.model.path);

    this.modelVersion = config.model.featureSchemaVersion;

    this.featureColumns = [
      'age', 'balance', 'day_of_week', 'duration', 'campaign', 'pdays', 'previous',
      'job_blue-collar', 'job_entrepreneur', 'job_housemaid', 'job_management', 
      'job_retired', 'job_self-employed', 'job_services', 'job_student', 
      'job_technician', 'job_unemployed', 'marital_married', 'marital_single', 
      'education_secondary', 'education_tertiary', 'default_yes', 'housing_yes', 
      'loan_yes', 'contact_telephone', 'month_aug', 'month_dec', 'month_feb', 
      'month_jan', 'month_jul', 'month_jun', 'month_mar', 'month_may', 
      'month_nov', 'month_oct', 'month_sep', 'poutcome_other', 'poutcome_success'
    ];

    autoBind(this);
  }

  async loadModel() {
    if (this.model) return this.model;

    if (!fs.existsSync(this.modelPath)) {
      throw new Error(`Model file not found at ${this.modelPath}`);
    }

    try {
      this.model = await ort.InferenceSession.create(this.modelPath);
      console.log('Model loaded successfully');
      return this.model;
    } catch (error) {
      throw new Error(`Failed to load model: ${error.message}`);
    }
  }


  prepareFeatureVector(lead) {
    const vector = [];

    this.featureColumns.forEach(col => {
      if (['age', 'balance', 'day_of_week', 'duration', 'campaign', 'pdays', 'previous'].includes(col)) {
        if (col === 'day_of_week') vector.push(lead.day_of_month || 0);
        else vector.push(parseFloat(lead[col]) || 0);
      }

      else if (col.startsWith('job_')) {
        const jobType = col.replace('job_', ''); 
        const leadJob = lead.job ? lead.job.toLowerCase() : '';
        vector.push(leadJob === jobType ? 1 : 0);
      }

      else if (col.startsWith('marital_')) {
        const status = col.replace('marital_', '');
        const leadMarital = lead.marital ? lead.marital.toLowerCase() : '';
        vector.push(leadMarital === status ? 1 : 0);
      }

      else if (col.startsWith('education_')) {
        const edu = col.replace('education_', '');
        const leadEdu = lead.education ? lead.education.toLowerCase() : '';
        vector.push(leadEdu === edu ? 1 : 0);
      }

      else if (col === 'default_yes') vector.push(lead.default_credit ? 1 : 0);
      else if (col === 'housing_yes') vector.push(lead.housing_loan ? 1 : 0);
      else if (col === 'loan_yes') vector.push(lead.personal_loan ? 1 : 0);

      else if (col === 'contact_telephone') {
         const contact = lead.contact_type ? lead.contact_type.toLowerCase() : '';
         vector.push(contact === 'telephone' ? 1 : 0);
      }

      else if (col.startsWith('month_')) {
        const month = col.replace('month_', '');
        const leadMonth = lead.month ? lead.month.toLowerCase() : '';
        vector.push(leadMonth === month ? 1 : 0);
      }

      else if (col.startsWith('poutcome_')) {
        const outcome = col.replace('poutcome_', '');
        const leadOutcome = lead.poutcome ? lead.poutcome.toLowerCase() : '';
        vector.push(leadOutcome === outcome ? 1 : 0);
      }

      else {
        vector.push(0);
      }
    });

    return vector;
  }

  async predict(lead) {
    await this.loadModel();

    const featureVector = this.prepareFeatureVector(lead);
    const inputTensor = new ort.Tensor('float32', Float32Array.from(featureVector), [1, 38]);
    const inputName = this.model.inputNames[0]; 
    const feeds = { [inputName]: inputTensor };   
    const results = await this.model.run(feeds);
    const outputName = this.model.outputNames[0]; 
    const probabilityName = this.model.outputNames[1] || 'output_probability';

    let probability = 0;
    if (results[probabilityName]) {
        probability = results[probabilityName].data[1];
    } else {
        probability = results[outputName].data[0];
    }

    const scoreVal = parseFloat(probability);
    const label = scoreVal >= 0.5 ? 'Potential' : 'Non-Potential';

    return {
      score: scoreVal,
      probability: scoreVal,
      label: label, 
      featureVector,
      modelVersion: this.modelVersion,
    };
  }

  getModelVersion() {
    return this.modelVersion;
  }
}

module.exports = new ModelService();