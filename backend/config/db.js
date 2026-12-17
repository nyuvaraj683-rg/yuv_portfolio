const mongoose = require('mongoose');

mongoose.set('bufferCommands', false);

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.warn('[AI Studio] MONGO_URI not configured — running with in-memory data store');
    return false;
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
    console.log('MongoDB connected');
    return true;
  } catch (error) {
    console.warn('[AI Studio] MongoDB not connected — running with in-memory data store:', error.message);
    return false;
  }
};

module.exports = connectDB;
