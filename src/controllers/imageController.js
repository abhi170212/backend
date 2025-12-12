const fs = require('fs').promises;
const path = require('path');
const Image = require('../models/Image');
const { extractPoseFromImage } = require('../services/mediapipeService');
const Keypoint = require('../models/Keypoint');
const { logger } = require('../utils/logger');

const uploadImageAndExtractPose = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    const imagePath = req.file.path;
    const imageId = req.file.filename;
    
    const keypoints = await extractPoseFromImage(imagePath);
    
    const imageData = await fs.readFile(imagePath);
    
    const imageRecord = new Image({
      image_id: imageId,
      image_data: imageData,
      metadata: {
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: req.file.size.toString()
      }
    });
    
    await imageRecord.save();
    
    const keypointRecord = await Keypoint.create({
      image_id: imageId,
      keypoints: keypoints
    });
    
    await fs.unlink(imagePath);
    
    logger.info(`Processed image and extracted keypoints for ID: ${imageId}`);
    
    res.status(201).json({
      message: 'Image processed successfully',
      image_id: imageId,
      keypoints: keypoints
    });
  } catch (error) {
    logger.error('Error processing image:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getImageById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const image = await Image.findOne({ image_id: id });
    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }
    
    res.set('Content-Type', 'image/jpeg');
    res.send(image.image_data);
  } catch (error) {
    logger.error('Error fetching image:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateImage = async (req, res) => {
  try {
    const { id } = req.params;
    
    const image = await Image.findOne({ image_id: id });
    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }
    
    if (req.body.metadata) {
      image.metadata = { ...image.metadata, ...req.body.metadata };
    }
    
    await image.save();
    
    logger.info(`Updated image record with ID: ${id}`);
    res.status(200).json(image);
  } catch (error) {
    logger.error('Error updating image:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteImage = async (req, res) => {
  try {
    const { id } = req.params;
    
    const image = await Image.findOne({ image_id: id });
    if (!image) {
      return res.status(404).json({ error: 'Image not found' });
    }
    
    await Image.deleteOne({ image_id: id });
    
    await Keypoint.destroy({ where: { image_id: id } });
    
    logger.info(`Deleted image record with ID: ${id}`);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting image:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getAllImages = async (req, res) => {
  try {
    const images = await Image.find({}, { image_data: 0 }).sort({ created_at: -1 });
    
    res.status(200).json(images);
  } catch (error) {
    logger.error('Error fetching images:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  uploadImageAndExtractPose,
  getImageById,
  updateImage,
  deleteImage,
  getAllImages
};