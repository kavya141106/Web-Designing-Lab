/**
 * MERN Task Model for MongoDB
 * Author: Kavya Agarwal (https://github.com/kavya141106)
 */

let mongoose;
try {
  mongoose = require('mongoose');
} catch (e) {
  mongoose = null;
}

if (mongoose) {
  const taskSchema = new mongoose.Schema({
    title: {
      type: String,
      required: true,
      trim: true
    },
    priority: {
      type: String,
      enum: ['High', 'Normal', 'Low'],
      default: 'Normal'
    },
    completed: {
      type: Boolean,
      default: false
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  });

  module.exports = mongoose.models.Task || mongoose.model('Task', taskSchema);
} else {
  module.exports = null;
}
