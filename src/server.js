const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./config/database');
const connectMongo = require('./config/mongo');
const keypointRoutes = require('./routes/keypoints');
const imageRoutes = require('./routes/images');
const backupService = require('./services/backupService');
const { logger } = require('./utils/logger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', keypointRoutes);
app.use('/api', imageRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const startServer = async () => {
  try {
    await sequelize.authenticate();
    logger.info('PostgreSQL connection has been established successfully.');
    
    await connectMongo();
    logger.info('MongoDB connection has been established successfully.');
    
    backupService.startBackupJob();
    
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;