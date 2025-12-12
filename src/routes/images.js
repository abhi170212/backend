const express = require('express');
const router = express.Router();
const imageController = require('../controllers/imageController');
const upload = require('../config/multer');
const { validateImage, validateId } = require('../middleware/validation');

router.post('/extract-pose', upload.single('image'), imageController.uploadImageAndExtractPose);

router.get('/images/:id', validateId, imageController.getImageById);
router.put('/images/:id', validateId, validateImage, imageController.updateImage);
router.delete('/images/:id', validateId, imageController.deleteImage);
router.get('/images', imageController.getAllImages);

module.exports = router;