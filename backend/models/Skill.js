const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    tags: [{ type: String }],
    category: { type: String, default: 'general' },
    icon: { type: String, default: 'fa-solid fa-star' },
  },
  { timestamps: true }
);

const { createModelWithFallback } = require('../utils/memoryStore');

module.exports = createModelWithFallback(mongoose.model('Skill', skillSchema), 'skills');
