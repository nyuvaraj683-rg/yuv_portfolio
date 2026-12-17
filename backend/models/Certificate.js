const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    credentialId: { type: String, default: '', trim: true },
    pdfUrl: { type: String, default: '', trim: true },
    icon: { type: String, default: 'fa-solid fa-award' },
    status: { type: String, default: 'Verified' },
  },
  { timestamps: true }
);

const { createModelWithFallback } = require('../utils/memoryStore');

module.exports = createModelWithFallback(mongoose.model('Certificate', certificateSchema), 'certificates');
