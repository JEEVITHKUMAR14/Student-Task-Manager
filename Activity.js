const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
  category: { type: String, required: true },
  hours: { type: Number, required: true },
  desc: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activity', ActivitySchema);
