const mongoose = require('mongoose');

const GoalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  target: { type: String, enum: ['Daily', 'Weekly', 'Monthly'], default: 'Weekly' },
  progress: { type: Number, default: 0 },
  color: { type: String, default: 'var(--primary)' }
});

module.exports = mongoose.model('Goal', GoalSchema);
