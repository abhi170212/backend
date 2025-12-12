const Keypoint = require('../models/Keypoint');
const { logger } = require('../utils/logger');

const createKeypoint = async (req, res) => {
  try {
    const { image_id, keypoints, timestamp } = req.body;
    
    const existingKeypoint = await Keypoint.findOne({ where: { image_id } });
    if (existingKeypoint) {
      return res.status(409).json({ error: 'Keypoint with this image_id already exists' });
    }
    
    const newKeypoint = await Keypoint.create({
      image_id,
      keypoints,
      timestamp
    });
    
    logger.info(`Created new keypoint record with ID: ${newKeypoint.id}`);
    res.status(201).json(newKeypoint);
  } catch (error) {
    logger.error('Error creating keypoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getKeypointById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const keypoint = await Keypoint.findByPk(id);
    if (!keypoint) {
      return res.status(404).json({ error: 'Keypoint not found' });
    }
    
    res.status(200).json(keypoint);
  } catch (error) {
    logger.error('Error fetching keypoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateKeypoint = async (req, res) => {
  try {
    const { id } = req.params;
    const { keypoints, timestamp } = req.body;
    
    const keypoint = await Keypoint.findByPk(id);
    if (!keypoint) {
      return res.status(404).json({ error: 'Keypoint not found' });
    }
    
    keypoint.keypoints = keypoints || keypoint.keypoints;
    keypoint.timestamp = timestamp || keypoint.timestamp;
    
    await keypoint.save();
    
    logger.info(`Updated keypoint record with ID: ${id}`);
    res.status(200).json(keypoint);
  } catch (error) {
    logger.error('Error updating keypoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteKeypoint = async (req, res) => {
  try {
    const { id } = req.params;
    
    const keypoint = await Keypoint.findByPk(id);
    if (!keypoint) {
      return res.status(404).json({ error: 'Keypoint not found' });
    }
    
    await keypoint.destroy();
    
    logger.info(`Deleted keypoint record with ID: ${id}`);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting keypoint:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getAllKeypoints = async (req, res) => {
  try {
    const keypoints = await Keypoint.findAll({
      order: [['createdAt', 'DESC']]
    });
    
    res.status(200).json(keypoints);
  } catch (error) {
    logger.error('Error fetching keypoints:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  createKeypoint,
  getKeypointById,
  updateKeypoint,
  deleteKeypoint,
  getAllKeypoints
};