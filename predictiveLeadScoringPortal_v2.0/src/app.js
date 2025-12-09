const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const config = require('./config/environment');
const errorHandler = require('./utils/errorHandler');
const authRoutes = require('./api/auth'); 
const leadsRoutes = require('./api/leads');
const scoringRoutes = require('./api/scoring');
const rankingRoutes = require('./api/ranking');
const outcomesRoutes = require('./api/outcomes'); 
const app = express();

app.use(helmet());
app.use(cors({ 
  origin: true, 
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], 
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);       
app.use('/api/leads', leadsRoutes);     
app.use('/api/scoring', scoringRoutes); 
app.use('/api/ranking', rankingRoutes); 
app.use('/api/outcomes', outcomesRoutes); 
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route not found: ${req.originalUrl}`,
  });
});
app.use(errorHandler);

module.exports = app;