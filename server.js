const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/activities', require('./routes/activities'));
app.use('/skills', require('./routes/skills'));
app.use('/goals', require('./routes/goals'));

app.get('/health', (req, res) => res.json({ status: 'UP' }));

const PORT = 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/student-hub';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Seed Skills if empty
    const Skill = require('./models/Skill');
    if ((await Skill.countDocuments()) === 0) {
      await Skill.insertMany([
        { name: 'Python', level: 'Intermediate', percentage: 65, color: 'var(--primary)' },
        { name: 'Communication', level: 'Advanced', percentage: 90, color: 'var(--success)' },
        { name: 'Aptitude', level: 'Beginner', percentage: 30, color: 'var(--warning)' }
      ]);
    }

    // Seed Goals if empty
    const Goal = require('./models/Goal');
    if ((await Goal.countDocuments()) === 0) {
      await Goal.insertMany([
        { title: 'Build Portfolio Project', target: 'Weekly', progress: 80, color: 'var(--primary)' },
        { title: 'Read 2 Books', target: 'Monthly', progress: 45, color: 'var(--warning)' }
      ]);
    }
  })
  .catch((err) => console.error('Error connecting to MongoDB:', err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
