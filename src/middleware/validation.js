const Joi = require('joi');

const keypointSchema = Joi.object({
  image_id: Joi.string().required(),
  keypoints: Joi.array().items(Joi.object({
    x: Joi.number().required(),
    y: Joi.number().required(),
    z: Joi.number().optional(),
    visibility: Joi.number().optional()
  })).required(),
  timestamp: Joi.date().optional()
});

const imageSchema = Joi.object({
  image_id: Joi.string().required(),
  image_data: Joi.binary().required(),
  metadata: Joi.object().optional()
});

const idSchema = Joi.object({
  id: Joi.string().guid().required()
});

const validateKeypoint = (req, res, next) => {
  const { error } = keypointSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

const validateImage = (req, res, next) => {
  const { error } = imageSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

const validateId = (req, res, next) => {
  const { error } = idSchema.validate(req.params);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }
  next();
};

module.exports = {
  validateKeypoint,
  validateImage,
  validateId
};