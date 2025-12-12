const nodemailer = require('nodemailer');
require('dotenv').config();
const { logger } = require('../utils/logger');

const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const sendEmailWithAttachment = async (to, subject, text, attachmentPath) => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to,
      subject,
      text,
      attachments: [
        {
          path: attachmentPath
        }
      ]
    };
    
    await transporter.sendMail(mailOptions);
    logger.info(`Email sent successfully to ${to}`);
  } catch (error) {
    logger.error('Error sending email with Nodemailer:', error);
    throw error;
  }
};

module.exports = {
  sendEmailWithAttachment
};