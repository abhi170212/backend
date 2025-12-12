const sequelize = require('../config/database');
const Keypoint = require('../models/Keypoint');

const runMigrations = async () => {
  try {
    console.log('Running database migrations...');
    
    await sequelize.sync({ alter: true });
    
    console.log('Database migrations completed successfully!');
  } catch (error) {
    console.error('Database migration failed:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  runMigrations().then(() => {
    process.exit(0);
  });
}

module.exports = runMigrations;