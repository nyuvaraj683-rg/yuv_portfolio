const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, enum: ['ui-ux', 'saas', 'other'], default: 'other' },
    tags: [{ type: String }],
    link: { type: String, default: '#' },
    icon: { type: String, default: 'fa-solid fa-circle-nodes' },
    graphicClass: { type: String, default: 'p-saas-billing' },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const { createModelWithFallback } = require('../utils/memoryStore');

module.exports = createModelWithFallback(mongoose.model('Project', projectSchema), 'projects');
