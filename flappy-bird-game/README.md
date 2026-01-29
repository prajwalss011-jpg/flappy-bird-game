# 🐦 Flappy Bird Game

A full-stack Flappy Bird game with a React frontend and Node.js backend, featuring a leaderboard system and smooth gameplay.

## 🎮 Features

- **Classic Flappy Bird Gameplay**: Jump through pipes and try to get the highest score!
- **Leaderboard System**: Submit your scores and compete with other players
- **Smooth Controls**: Use spacebar or click to jump
- **Responsive Design**: Works on different screen sizes
- **High Score Tracking**: Local high score persistence
- **Beautiful UI**: Modern gradient design with smooth animations

## 🛠️ Tech Stack

### Frontend
- React 18
- CSS3 with modern gradients and animations
- LocalStorage for high score persistence

### Backend
- Node.js with Express
- File-based JSON storage for leaderboard
- RESTful API endpoints

## 📁 Project Structure

```
flappy-bird-game/
├── backend/
│   ├── server.js           # Express server with API endpoints
│   ├── package.json
│   └── leaderboard.json    # Auto-generated score storage
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Game.js     # Main game component
│   │   │   └── Game.css    # Game styling
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd flappy-bird-game
```

2. **Install backend dependencies**
```bash
cd backend
npm install
```

3. **Install frontend dependencies**
```bash
cd ../frontend
npm install
```

### Running Locally

1. **Start the backend server** (in the backend directory)
```bash
cd backend
npm start
```
The backend will run on `http://localhost:3001`

2. **Start the frontend** (in a new terminal, in the frontend directory)
```bash
cd frontend
npm start
```
The game will open in your browser at `http://localhost:3000`

## 🎯 How to Play

1. Click anywhere or press **SPACE** to start the game
2. Click or press **SPACE** to make the bird jump
3. Avoid the pipes and the ground
4. Try to get the highest score!
5. Submit your score to the leaderboard

## 🌐 Deploying to GitHub Pages

### Frontend Deployment

1. **Update package.json** in the frontend directory:
```json
{
  "homepage": "https://<your-username>.github.io/<repository-name>",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

2. **Install gh-pages**:
```bash
cd frontend
npm install --save-dev gh-pages
```

3. **Update API endpoint** in `frontend/src/components/Game.js`:
   - Change `http://localhost:3001` to your deployed backend URL (see backend deployment below)

4. **Deploy**:
```bash
npm run deploy
```

### Backend Deployment Options

#### Option 1: Heroku

1. **Install Heroku CLI** and login:
```bash
heroku login
```

2. **Create a new Heroku app** (in the backend directory):
```bash
cd backend
heroku create your-flappy-bird-api
```

3. **Add a `Procfile`** in the backend directory:
```
web: node server.js
```

4. **Deploy**:
```bash
git init
git add .
git commit -m "Initial commit"
git push heroku main
```

5. **Update frontend** to use the Heroku URL:
   - In `Game.js`, replace `http://localhost:3001` with `https://your-flappy-bird-api.herokuapp.com`

#### Option 2: Vercel

1. **Install Vercel CLI**:
```bash
npm install -g vercel
```

2. **Deploy backend** (in the backend directory):
```bash
cd backend
vercel
```

3. **Update frontend** to use the Vercel URL

#### Option 3: Railway

1. Visit [Railway.app](https://railway.app)
2. Create a new project
3. Connect your GitHub repository
4. Deploy the backend folder
5. Update frontend with the Railway URL

### Important: Update CORS Settings

After deploying the backend, update `backend/server.js` to allow your frontend domain:

```javascript
app.use(cors({
  origin: ['https://<your-username>.github.io', 'http://localhost:3000']
}));
```

## 📝 API Endpoints

### GET `/api/leaderboard`
Returns the top 10 scores

### POST `/api/score`
Submit a new score
```json
{
  "name": "Player Name",
  "score": 42
}
```

### GET `/api/health`
Health check endpoint

## 🎨 Customization

### Changing Colors
Edit `frontend/src/components/Game.css` to customize colors, gradients, and styles.

### Adjusting Difficulty
In `frontend/src/components/Game.js`, modify:
- `GRAVITY`: Bird fall speed
- `JUMP_STRENGTH`: Jump height
- `PIPE_GAP`: Space between pipes
- `PIPE_SPEED`: How fast pipes move

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure the backend is running on port 3001
- Check CORS settings if deployed
- Verify the API URL in the frontend code

### Game Performance
- Close other browser tabs
- Try a different browser
- Check for JavaScript errors in the console

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Created with ❤️ for gaming enthusiasts

---

**Enjoy the game! Try to beat your high score! 🎮🐦**
