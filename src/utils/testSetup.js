const sequelize = require('../config/database');
const connectMongo = require('../config/mongo');
const { logger } = require('../utils/logger');

const testConnections = async () => {
  try {
    await sequelize.authenticate();
    logger.info('PostgreSQL connection successful');
    
    await connectMongo();
    logger.info('MongoDB connection successful');
    
    logger.info('All database connections are working properly!');
    process.exit(0);
  } catch (error) {
    logger.error('Database connection test failed:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  testConnections();
}