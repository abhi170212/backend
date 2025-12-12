const { performBackup } = require('../services/backupService');
const sequelize = require('../config/database');
const connectMongo = require('../config/mongo');
const { logger } = require('../utils/logger');

const runManualBackup = async () => {
  try {
    logger.info('Starting manual backup process...');
    
    await sequelize.authenticate();
    logger.info('PostgreSQL connection established');
    
    await connectMongo();
    logger.info('MongoDB connection established');
    
    await performBackup();
    
    logger.info('Manual backup completed successfully');
    process.exit(0);
  } catch (error) {
    logger.error('Manual backup failed:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  runManualBackup();
}