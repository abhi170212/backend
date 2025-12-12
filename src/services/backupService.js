const cron = require('node-cron');
const { exec } = require('child_process');
const fs = require('fs').promises;
const path = require('path');
const archiver = require('archiver');
const { Sequelize } = require('sequelize');
const mongoose = require('mongoose');
const Keypoint = require('../models/Keypoint');
require('dotenv').config();
const { logger } = require('../utils/logger');

let emailService;
if (process.env.EMAIL_SERVICE === 'SendGrid') {
  emailService = require('./sendgridEmailService');
} else {
  emailService = require('./nodemailerEmailService');
}

const exportPostgreSQL = async () => {
  const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
  const filename = `postgresql-backup-${timestamp}.sql`;
  const filepath = path.join('temp', filename);
  
  try {
    await fs.mkdir('temp', { recursive: true });
    
    const keypoints = await Keypoint.findAll();
    
    const sqlData = {
      table: 'keypoints',
      data: keypoints.map(k => ({
        id: k.id,
        image_id: k.image_id,
        keypoints: k.keypoints,
        timestamp: k.timestamp,
        createdAt: k.createdAt,
        updatedAt: k.updatedAt
      }))
    };
    
    await fs.writeFile(filepath, JSON.stringify(sqlData, null, 2));
    logger.info(`PostgreSQL data exported to ${filepath}`);
    return filepath;
  } catch (error) {
    logger.error('Error exporting PostgreSQL data:', error);
    throw error;
  }
};

const exportMongoDB = async () => {
  const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
  const filename = `mongodb-backup-${timestamp}.json`;
  const filepath = path.join('temp', filename);
  
  try {
    await fs.mkdir('temp', { recursive: true });
    
    const images = await mongoose.connection.db.collection('images').find({}, { 
      projection: { image_data: 0 } 
    }).toArray();
    
    await fs.writeFile(filepath, JSON.stringify(images, null, 2));
    logger.info(`MongoDB data exported to ${filepath}`);
    return filepath;
  } catch (error) {
    logger.error('Error exporting MongoDB data:', error);
    throw error;
  }
};

const createBackupZip = async (files) => {
  const timestamp = new Date().toISOString().slice(0, 10);
  const zipFilename = `backup-${timestamp}-backup.zip`;
  const zipFilepath = path.join('backups', zipFilename);
  
  try {
    await fs.mkdir('backups', { recursive: true });
    
    const output = await fs.open(zipFilepath, 'w');
    const writeStream = await output.createWriteStream();
    
    const archive = archiver('zip', {
      zlib: { level: 9 }
    });
    
    archive.on('warning', (err) => {
      if (err.code === 'ENOENT') {
        logger.warn('Archive warning:', err);
      } else {
        throw err;
      }
    });
    
    archive.on('error', (err) => {
      throw err;
    });
    
    archive.pipe(writeStream);
    
    for (const file of files) {
      const fileName = path.basename(file);
      archive.file(file, { name: fileName });
    }
    
    await archive.finalize();
    
    logger.info(`Backup ZIP created at ${zipFilepath}`);
    return zipFilepath;
  } catch (error) {
    logger.error('Error creating backup ZIP:', error);
    throw error;
  }
};

const cleanupTempFiles = async (files) => {
  try {
    for (const file of files) {
      try {
        await fs.unlink(file);
        logger.info(`Cleaned up temporary file: ${file}`);
      } catch (unlinkError) {
        logger.warn(`Could not delete temporary file ${file}:`, unlinkError);
      }
    }
  } catch (error) {
    logger.error('Error cleaning up temporary files:', error);
  }
};

const performBackup = async () => {
  logger.info('Starting database backup process...');
  
  const tempFiles = [];
  
  try {
    const pgFile = await exportPostgreSQL();
    tempFiles.push(pgFile);
    
    const mongoFile = await exportMongoDB();
    tempFiles.push(mongoFile);
    
    const zipFile = await createBackupZip(tempFiles);
    
    const timestamp = new Date().toISOString().slice(0, 10);
    const subject = `Daily DB Backup - ${timestamp}`;
    const text = `Database backup for ${timestamp} is attached.`;
    
    await emailService.sendEmailWithAttachment(
      process.env.BACKUP_EMAIL_RECIPIENT,
      subject,
      text,
      zipFile
    );
    
    logger.info('Database backup completed and email sent successfully');
    
    await cleanupTempFiles(tempFiles);
  } catch (error) {
    logger.error('Database backup failed:', error);
    
    await cleanupTempFiles(tempFiles);
    
    throw error;
  }
};

const startBackupJob = () => {
  const cronSchedule = process.env.CRON_SCHEDULE || '0 59 23 * * *';
  
  logger.info(`Scheduling backup job with cron: ${cronSchedule}`);
  
  cron.schedule(cronSchedule, async () => {
    try {
      await performBackup();
    } catch (error) {
      logger.error('Scheduled backup job failed:', error);
    }
  });
  
  logger.info('Backup cron job scheduled successfully');
};

module.exports = {
  startBackupJob,
  performBackup
};