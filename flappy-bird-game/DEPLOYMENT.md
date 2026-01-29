# 🚀 Deployment Guide for Flappy Bird Game

This guide will help you deploy your Flappy Bird game to GitHub Pages (frontend) and a free hosting service (backend).

## Part 1: Deploy Backend (Choose One Option)

### Option A: Deploy Backend to Render (Recommended - Free)

1. **Create an account** at [render.com](https://render.com)

2. **Create a new Web Service**:
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Set the following:
     - **Name**: flappy-bird-backend
     - **Root Directory**: `backend`
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Instance Type**: Free

3. **Note your backend URL** (e.g., `https://flappy-bird-backend.onrender.com`)

### Option B: Deploy Backend to Railway

1. **Create an account** at [railway.app](https://railway.app)

2. **Deploy**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Select the `backend` folder
   - Railway will auto-detect and deploy

3. **Note your backend URL**

### Option C: Deploy Backend to Cyclic

1. **Create an account** at [cyclic.sh](https://cyclic.sh)

2. **Deploy**:
   - Connect your GitHub repository
   - Select the backend folder
   - Deploy automatically

3. **Note your backend URL**

## Part 2: Update Frontend with Backend URL

1. **Edit** `frontend/src/components/Game.js`

2. **Find these lines** (around line 37 and 49):
```javascript
const response = await fetch('http://localhost:3001/api/leaderboard');
```
and
```javascript
await fetch('http://localhost:3001/api/score', {
```

3. **Replace** `http://localhost:3001` with your deployed backend URL:
```javascript
const response = await fetch('https://your-backend-url.com/api/leaderboard');
```
and
```javascript
await fetch('https://your-backend-url.com/api/score', {
```

4. **Update CORS in backend**: Edit `backend/server.js` and update the cors configuration:
```javascript
app.use(cors({
  origin: ['https://yourusername.github.io', 'http://localhost:3000'],
  credentials: true
}));
```

## Part 3: Deploy Frontend to GitHub Pages

### Step 1: Prepare Repository

1. **Create a new repository** on GitHub:
   - Go to github.com
   - Click "+" → "New repository"
   - Name it (e.g., "flappy-bird-game")
   - Don't initialize with README
   - Click "Create repository"

### Step 2: Push Code to GitHub

```bash
# In your flappy-bird-game directory
git init
git add .
git commit -m "Initial commit: Flappy Bird game"
git branch -M main
git remote add origin https://github.com/yourusername/flappy-bird-game.git
git push -u origin main
```

### Step 3: Configure Frontend for GitHub Pages

1. **Install gh-pages**:
```bash
cd frontend
npm install --save-dev gh-pages
```

2. **Update** `frontend/package.json`:
```json
{
  "name": "flappy-bird-frontend",
  "version": "1.0.0",
  "homepage": "https://yourusername.github.io/flappy-bird-game",
  "private": true,
  "dependencies": {
    ...
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  },
  ...
}
```

Replace `yourusername` and `flappy-bird-game` with your actual GitHub username and repository name.

### Step 4: Deploy Frontend

```bash
cd frontend
npm run deploy
```

This will:
- Build your React app
- Create a `gh-pages` branch
- Deploy your built app to GitHub Pages

### Step 5: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click "Settings"
3. Scroll to "Pages" section
4. Under "Source", select "gh-pages" branch
5. Click "Save"

Your game will be live at: `https://yourusername.github.io/flappy-bird-game`

## Quick Commands Summary

```bash
# 1. Backend: Deploy to Render/Railway/Cyclic (via their web interface)

# 2. Update frontend with backend URL
# Edit frontend/src/components/Game.js

# 3. Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/flappy-bird-game.git
git push -u origin main

# 4. Deploy frontend
cd frontend
npm install --save-dev gh-pages
# Update package.json with homepage
npm run deploy
```

## Troubleshooting

### CORS Errors
- Make sure your backend allows your GitHub Pages domain in CORS settings
- Check browser console for specific errors

### Backend Not Responding
- Check if backend service is running
- Verify the URL is correct (https, not http)
- Check backend logs on hosting platform

### Frontend Not Loading
- Wait a few minutes after deployment
- Clear browser cache
- Check GitHub Pages settings

### Game Not Connecting to Backend
- Verify backend URL in Game.js
- Check browser network tab for failed requests
- Ensure backend is accessible (visit /api/health endpoint)

## Environment-Specific Configuration (Advanced)

For better configuration management, you can use environment variables:

1. Create `.env` files:
   - `frontend/.env.development`: `REACT_APP_API_URL=http://localhost:3001`
   - `frontend/.env.production`: `REACT_APP_API_URL=https://your-backend-url.com`

2. Update Game.js:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';
const response = await fetch(`${API_URL}/api/leaderboard`);
```

## Testing Your Deployment

1. **Test backend**: Visit `https://your-backend-url.com/api/health`
2. **Test frontend**: Visit `https://yourusername.github.io/flappy-bird-game`
3. **Play the game**: Try to submit a score
4. **Check leaderboard**: View the leaderboard

---

🎉 **Congratulations!** Your Flappy Bird game is now live and accessible to everyone!

Share your game URL with friends and see who can get the highest score! 🐦🏆
