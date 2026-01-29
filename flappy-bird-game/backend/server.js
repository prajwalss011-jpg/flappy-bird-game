const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://github.com/prajwalss011-jpg/flappy-bird-game'
  ]
}));


const DATA_FILE = path.join(__dirname, 'leaderboard.json');

// Initialize leaderboard file if it doesn't exist
async function initializeData() {
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify({ scores: [] }));
  }
}

// Get leaderboard
app.get('/api/leaderboard', async (req, res) => {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    const leaderboard = JSON.parse(data);
    const topScores = leaderboard.scores
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    res.json(topScores);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// Submit score
app.post('/api/score', async (req, res) => {
  try {
    const { name, score } = req.body;
    
    if (!name || typeof score !== 'number') {
      return res.status(400).json({ error: 'Invalid data' });
    }

    const data = await fs.readFile(DATA_FILE, 'utf8');
    const leaderboard = JSON.parse(data);
    
    leaderboard.scores.push({
      name,
      score,
      timestamp: new Date().toISOString()
    });

    await fs.writeFile(DATA_FILE, JSON.stringify(leaderboard, null, 2));
    
    res.json({ success: true, message: 'Score submitted!' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit score' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

initializeData().then(() => {const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

  
 
});
