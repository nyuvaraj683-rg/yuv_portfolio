const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

const { createModelWithFallback } = require('../utils/memoryStore');

module.exports = createModelWithFallback(mongoose.model('Experience', experienceSchema), 'experiences');
