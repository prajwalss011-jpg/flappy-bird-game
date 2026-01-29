# 🎮 Flappy Bird Game - Quick Start Guide

## 📦 What's Included

A complete full-stack Flappy Bird game with:
- **Frontend**: React-based game with beautiful UI
- **Backend**: Node.js/Express API with leaderboard
- **Features**: Score tracking, leaderboard, smooth gameplay
- **Deployment Ready**: Instructions for GitHub Pages + free hosting

## ⚡ Run Locally (3 Steps)

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Start the Backend

```bash
cd backend
npm start
```
✅ Backend running on http://localhost:3001

### 3. Start the Frontend (new terminal)

```bash
cd frontend
npm start
```
✅ Game opens automatically at http://localhost:3000

## 🎯 How to Play

- **SPACE** or **CLICK** to jump
- Avoid pipes and ground
- Try to beat your high score!
- Submit scores to the leaderboard

## 🌐 Deploy Online

See `DEPLOYMENT.md` for detailed instructions to deploy:
- Frontend → GitHub Pages (FREE)
- Backend → Render/Railway/Cyclic (FREE)

## 📂 Project Structure

```
flappy-bird-game/
├── backend/          # Express server + API
├── frontend/         # React game
├── README.md         # Full documentation
└── DEPLOYMENT.md     # Deployment guide
```

## 🚀 Quick Deploy Commands

```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Flappy Bird game"
git remote add origin https://github.com/yourusername/flappy-bird-game.git
git push -u origin main

# 2. Deploy frontend to GitHub Pages
cd frontend
npm install --save-dev gh-pages
npm run deploy
```

## 🛠️ Tech Stack

- **Frontend**: React 18, CSS3, LocalStorage
- **Backend**: Node.js, Express, JSON storage
- **Game**: Pure JavaScript with 60fps animation

## 🐛 Troubleshooting

**Backend won't start?**
- Check Node.js is installed: `node --version`
- Try: `cd backend && npm install`

**Frontend won't start?**
- Try: `cd frontend && npm install`
- Clear node_modules: `rm -rf node_modules && npm install`

**Can't connect to backend?**
- Ensure backend is running on port 3001
- Check for error messages in terminal

## 📝 Next Steps

1. ✅ Run locally to test
2. 🎨 Customize colors in `frontend/src/components/Game.css`
3. ⚙️ Adjust difficulty in `frontend/src/components/Game.js`
4. 🚀 Deploy to share with friends!

## 🎨 Customization Ideas

- Change bird emoji in `Game.js`
- Adjust colors in `Game.css`
- Modify game physics (gravity, jump strength)
- Add sound effects
- Create themes (night mode, space theme, etc.)

## 📚 Documentation

- `README.md` - Complete documentation
- `DEPLOYMENT.md` - Step-by-step deployment guide
- Code comments - Inline documentation

---

**Have fun and good luck getting the high score! 🐦🏆**

Need help? Check the full README.md or DEPLOYMENT.md files!
