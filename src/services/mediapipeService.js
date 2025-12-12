const { spawn } = require('child_process');
const path = require('path');
require('dotenv').config();
const { logger } = require('../utils/logger');

const extractPoseFromImage = (imagePath) => {
  return new Promise((resolve, reject) => {
    const scriptPath = process.env.MEDIAPIPE_SCRIPT_PATH || './mediapipe_pose.py';
    
    const pythonProcess = spawn('python', [scriptPath, imagePath]);
    
    let stdoutData = '';
    let stderrData = '';
    
    pythonProcess.stdout.on('data', (data) => {
      stdoutData += data.toString();
    });
    
    pythonProcess.stderr.on('data', (data) => {
      stderrData += data.toString();
    });
    
    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        logger.error(`Python script exited with code ${code}`);
        logger.error(`stderr: ${stderrData}`);
        reject(new Error(`MediaPipe processing failed: ${stderrData}`));
        return;
      }
      
      try {
        const keypoints = JSON.parse(stdoutData);
        resolve(keypoints);
      } catch (parseError) {
        logger.error('Failed to parse MediaPipe output:', stdoutData);
        reject(new Error('Failed to parse MediaPipe output'));
      }
    });
    
    pythonProcess.on('error', (error) => {
      logger.error('Failed to start Python process:', error);
      reject(new Error('Failed to start MediaPipe processing'));
    });
  });
};

module.exports = {
  extractPoseFromImage
};