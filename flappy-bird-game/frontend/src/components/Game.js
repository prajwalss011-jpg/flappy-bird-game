import React, { useState, useEffect, useRef, useCallback } from 'react';
import './Game.css';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

const GRAVITY = 0.6;
const JUMP_STRENGTH = -10;
const PIPE_WIDTH = 60;
const PIPE_GAP = 180;
const PIPE_SPEED = 3;
const BIRD_SIZE = 40;
const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;

const Game = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [birdY, setBirdY] = useState(GAME_HEIGHT / 2);
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [pipes, setPipes] = useState([]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const [playerName, setPlayerName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);

  const gameLoopRef = useRef(null);
  const canvasRef = useRef(null);

  // Fetch leaderboard
  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`${API_URL}/api/leaderboard`);

      const data = await response.json();
      setLeaderboard(data);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    }
  };

  // Submit score
  const submitScore = async () => {
    if (!playerName.trim()) {
      alert('Please enter your name!');
      return;
    }

    try {
      await fetch(`${API_URL}/api/score`, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: playerName, score })
      });
      setShowNameInput(false);
      fetchLeaderboard();
      setShowLeaderboard(true);
    } catch (error) {
      console.error('Failed to submit score:', error);
    }
  };

  // Initialize game
  const initializeGame = () => {
    setBirdY(GAME_HEIGHT / 2);
    setBirdVelocity(0);
    setScore(0);
    setPipes([
      { x: GAME_WIDTH, topHeight: Math.random() * (GAME_HEIGHT - PIPE_GAP - 100) + 50 }
    ]);
    setGameOver(false);
    setGameStarted(true);
    setShowNameInput(false);
  };

  // Jump function
  const jump = useCallback(() => {
    if (!gameStarted || gameOver) return;
    setBirdVelocity(JUMP_STRENGTH);
  }, [gameStarted, gameOver]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (!gameStarted) {
          initializeGame();
        } else {
          jump();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [gameStarted, jump]);

  // Game loop
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    gameLoopRef.current = setInterval(() => {
      // Update bird position
      setBirdVelocity(v => v + GRAVITY);
      setBirdY(y => {
        const newY = y + birdVelocity;
        
        // Check ground and ceiling collision
        if (newY <= 0 || newY >= GAME_HEIGHT - BIRD_SIZE) {
          setGameOver(true);
          if (score > highScore) {
            setHighScore(score);
          }
          setShowNameInput(true);
          return y;
        }
        
        return newY;
      });

      // Update pipes
      setPipes(currentPipes => {
        let newPipes = currentPipes.map(pipe => ({
          ...pipe,
          x: pipe.x - PIPE_SPEED
        }));

        // Add new pipe
        if (newPipes.length === 0 || newPipes[newPipes.length - 1].x < GAME_WIDTH - 300) {
          newPipes.push({
            x: GAME_WIDTH,
            topHeight: Math.random() * (GAME_HEIGHT - PIPE_GAP - 100) + 50
          });
        }

        // Remove off-screen pipes and update score
        const pipesBefore = newPipes.length;
        newPipes = newPipes.filter(pipe => pipe.x + PIPE_WIDTH > 0);
        
        if (pipesBefore > newPipes.length) {
          setScore(s => s + 1);
        }

        // Check collision with pipes
        const birdLeft = 100;
        const birdRight = birdLeft + BIRD_SIZE;
        const birdTop = birdY;
        const birdBottom = birdY + BIRD_SIZE;

        for (let pipe of newPipes) {
          const pipeLeft = pipe.x;
          const pipeRight = pipe.x + PIPE_WIDTH;

          if (birdRight > pipeLeft && birdLeft < pipeRight) {
            if (birdTop < pipe.topHeight || birdBottom > pipe.topHeight + PIPE_GAP) {
              setGameOver(true);
              if (score > highScore) {
                setHighScore(score);
              }
              setShowNameInput(true);
            }
          }
        }

        return newPipes;
      });
    }, 1000 / 60);

    return () => clearInterval(gameLoopRef.current);
  }, [gameStarted, gameOver, birdVelocity, birdY, score, highScore]);

  // Load high score
  useEffect(() => {
    const saved = localStorage.getItem('flappyBirdHighScore');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  // Save high score
  useEffect(() => {
    if (highScore > 0) {
      localStorage.setItem('flappyBirdHighScore', highScore.toString());
    }
  }, [highScore]);

  return (
    <div className="game-container">
      <div className="game-header">
        <h1>🐦 Flappy Bird</h1>
        <div className="scores">
          <div className="score-box">Score: {score}</div>
          <div className="score-box">High Score: {highScore}</div>
        </div>
      </div>

      <div 
        className="game-canvas" 
        onClick={gameStarted && !gameOver ? jump : initializeGame}
        style={{ cursor: 'pointer' }}
      >
        {/* Sky background */}
        <div className="sky"></div>

        {/* Bird */}
        <div 
          className={`bird ${gameOver ? 'dead' : ''}`}
          style={{ top: `${birdY}px` }}
        >
          🐦
        </div>

        {/* Pipes */}
        {pipes.map((pipe, index) => (
          <React.Fragment key={index}>
            <div 
              className="pipe pipe-top"
              style={{
                left: `${pipe.x}px`,
                height: `${pipe.topHeight}px`
              }}
            />
            <div 
              className="pipe pipe-bottom"
              style={{
                left: `${pipe.x}px`,
                top: `${pipe.topHeight + PIPE_GAP}px`,
                height: `${GAME_HEIGHT - pipe.topHeight - PIPE_GAP}px`
              }}
            />
          </React.Fragment>
        ))}

        {/* Start screen */}
        {!gameStarted && (
          <div className="overlay">
            <h2>Click or Press Space to Start!</h2>
            <p>Avoid the pipes and stay alive!</p>
          </div>
        )}

        {/* Game over screen */}
        {gameOver && (
          <div className="overlay">
            <h2>Game Over!</h2>
            <p className="final-score">Your Score: {score}</p>
            {score > 0 && (
              <p className="high-score-msg">
                {score === highScore && score > 0 ? '🎉 New High Score!' : `High Score: ${highScore}`}
              </p>
            )}
            <button className="btn" onClick={initializeGame}>
              Play Again
            </button>
            <button className="btn btn-secondary" onClick={() => setShowLeaderboard(true)}>
              View Leaderboard
            </button>
          </div>
        )}

        {/* Ground */}
        <div className="ground"></div>
      </div>

      <div className="game-controls">
        <p>Controls: <strong>SPACE</strong> or <strong>CLICK</strong> to jump</p>
        <button className="btn btn-secondary" onClick={() => {
          fetchLeaderboard();
          setShowLeaderboard(true);
        }}>
          View Leaderboard
        </button>
      </div>

      {/* Name input modal */}
      {showNameInput && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Submit Your Score!</h3>
            <p>Score: {score}</p>
            <input
              type="text"
              placeholder="Enter your name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              maxLength={20}
              onKeyPress={(e) => e.key === 'Enter' && submitScore()}
              autoFocus
            />
            <div className="modal-buttons">
              <button className="btn" onClick={submitScore}>Submit</button>
              <button className="btn btn-secondary" onClick={() => setShowNameInput(false)}>Skip</button>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard modal */}
      {showLeaderboard && (
        <div className="modal-overlay" onClick={() => setShowLeaderboard(false)}>
          <div className="modal leaderboard-modal" onClick={(e) => e.stopPropagation()}>
            <h3>🏆 Leaderboard</h3>
            <div className="leaderboard-list">
              {leaderboard.length > 0 ? (
                leaderboard.map((entry, index) => (
                  <div key={index} className="leaderboard-entry">
                    <span className="rank">#{index + 1}</span>
                    <span className="name">{entry.name}</span>
                    <span className="entry-score">{entry.score}</span>
                  </div>
                ))
              ) : (
                <p>No scores yet. Be the first!</p>
              )}
            </div>
            <button className="btn" onClick={() => setShowLeaderboard(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Game;
