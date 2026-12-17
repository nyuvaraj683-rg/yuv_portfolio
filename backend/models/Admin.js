const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const adminSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
    email: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true }
);

adminSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

adminSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const { createModelWithFallback } = require('../utils/memoryStore');

const AdminModel = mongoose.model('Admin', adminSchema);

module.exports = createModelWithFallback(AdminModel, 'admins', {
  async prepareDoc(doc) {
    const hashedPassword = await bcrypt.hash(doc.password, 10);
    return {
      ...doc,
      password: hashedPassword,
      async comparePassword(candidatePassword) {
        return bcrypt.compare(candidatePassword, this.password);
      },
    };
  },
});
