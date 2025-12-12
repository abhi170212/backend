const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Keypoint = sequelize.define('Keypoint', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  image_id: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  keypoints: {
    type: DataTypes.JSONB,
    allowNull: false
  },
  timestamp: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'keypoints',
  timestamps: true
});

module.exports = Keypoint;