const express = require('express');
const router = express.Router();
const keypointController = require('../controllers/keypointController');
const { validateKeypoint, validateId } = require('../middleware/validation');

router.post('/keypoints', validateKeypoint, keypointController.createKeypoint);
router.get('/keypoints', keypointController.getAllKeypoints);
router.get('/keypoints/:id', validateId, keypointController.getKeypointById);
router.put('/keypoints/:id', validateId, validateKeypoint, keypointController.updateKeypoint);
router.delete('/keypoints/:id', validateId, keypointController.deleteKeypoint);

module.exports = router;