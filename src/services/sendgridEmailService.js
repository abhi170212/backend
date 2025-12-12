const sgMail = require('@sendgrid/mail');
require('dotenv').config();
const { logger } = require('../utils/logger');

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const sendEmailWithAttachment = async (to, subject, text, attachmentPath) => {
  try {
    const fs = require('fs').promises;
    const attachmentData = await fs.readFile(attachmentPath);
    
    const msg = {
      to,
      from: process.env.SENDGRID_VERIFIED_SENDER || 'noreply@example.com',
      subject,
      text,
      attachments: [
        {
          content: attachmentData.toString('base64'),
          filename: require('path').basename(attachmentPath),
          type: 'application/zip',
          disposition: 'attachment'
        }
      ]
    };
    
    await sgMail.send(msg);
    logger.info(`Email sent successfully to ${to}`);
  } catch (error) {
    logger.error('Error sending email with SendGrid:', error);
    throw error;
  }
};

module.exports = {
  sendEmailWithAttachment
};