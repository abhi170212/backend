const mongoose = require('mongoose');

const imageSchema = new mongoose.Schema({
  image_id: {
    type: String,
    required: true,
    unique: true
  },
  image_data: {
    type: Buffer,
    required: true
  },
  metadata: {
    type: Map,
    of: String
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Image', imageSchema);