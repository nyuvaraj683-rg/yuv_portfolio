const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    school: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    year: { type: String, required: true, trim: true },
    details: { type: String, trim: true },
  },
  { timestamps: true }
);

const { createModelWithFallback } = require('../utils/memoryStore');

module.exports = createModelWithFallback(mongoose.model('Education', educationSchema), 'education');
