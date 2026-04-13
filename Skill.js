const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  percentage: { type: Number, default: 0 },
  color: { type: String, default: 'var(--primary)' }
});

module.exports = mongoose.model('Skill', SkillSchema);
