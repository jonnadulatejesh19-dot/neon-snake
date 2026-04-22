import React, { useState, useEffect, useRef } from 'react';
import { Trophy, RefreshCcw, Gamepad } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED_MS = 150;

const getRandomFood = (snake: {x: number, y: number}[]) => {
  let newFood;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE)
    };
    // eslint-disable-next-line
    if (!snake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
      break;
    }
  }
  return newFood;
};

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const directionRef = useRef(direction);
  const snakeRef = useRef(snake);
  const foodRef = useRef(food);
  const scoreRef = useRef(score);

  // Keep refs up to date to avoid dependency issues in the interval
  useEffect(() => { directionRef.current = direction; }, [direction]);
  useEffect(() => { snakeRef.current = snake; }, [snake]);
  useEffect(() => { foodRef.current = food; }, [food]);
  useEffect(() => { scoreRef.current = score; }, [score]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for arrows and space
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && gameOver) {
        resetGame();
        return;
      }
      if (e.key === ' ') {
        setIsPaused(p => !p);
        return;
      }

      if (gameOver || isPaused) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (currentDir.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
          if (currentDir.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
          if (currentDir.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
          if (currentDir.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isPaused]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      const currentSnake = snakeRef.current;
      const head = currentSnake[0];
      const currentDir = directionRef.current;
      
      const newHead = {
        x: head.x + currentDir.x,
        y: head.y + currentDir.y
      };

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return;
      }

      // Check self collision
      if (currentSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return;
      }

      const newSnake = [newHead, ...currentSnake];
      const currentFood = foodRef.current;

      // Check food collision
      if (newHead.x === currentFood.x && newHead.y === currentFood.y) {
        // Ate food
        setScore(s => {
          const newScore = s + 10;
          if (newScore > highScore) setHighScore(newScore);
          return newScore;
        });
        setFood(getRandomFood(newSnake));
      } else {
        // Did not eat, remove tail
        newSnake.pop();
      }

      setSnake(newSnake);
    };

    const intervalId = setInterval(moveSnake, GAME_SPEED_MS);
    return () => clearInterval(intervalId);
  }, [gameOver, isPaused, highScore]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(getRandomFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  return (
    <div className="flex flex-col items-center bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-[0_0_30px_rgba(34,197,94,0.15)] max-w-full">
      
      {/* Header */}
      <div className="flex w-full justify-between items-center mb-6 px-2">
        <div className="flex items-center gap-2">
          <Gamepad className="text-emerald-400 w-6 h-6 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
          <h2 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent uppercase tracking-wider">
            Neon Snake
          </h2>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-400 uppercase tracking-widest">Score</span>
            <span className="font-mono text-2xl text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]">
              {score.toString().padStart(4, '0')}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Trophy className="w-3 h-3 text-amber-400" /> Best
            </span>
            <span className="font-mono text-2xl text-amber-400 drop-shadow-[0_0_5px_rgba(251,191,36,0.5)]">
              {highScore.toString().padStart(4, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* Game Grid */}
      <div className="relative">
        <div 
          className="grid gap-[1px] bg-slate-800 border-[3px] border-slate-700/50 rounded-lg overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)]"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            width: 'min(400px, 90vw)',
            height: 'min(400px, 90vw)'
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnake = snake.some(s => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;
            
            return (
              <div 
                key={i} 
                className={`
                  w-full h-full
                  ${isHead ? 'bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)] z-10 relative rounded-sm' : ''}
                  ${isSnake && !isHead ? 'bg-emerald-500/80 shadow-[0_0_5px_rgba(16,185,129,0.5)]' : ''}
                  ${isFood ? 'bg-pink-500 shadow-[0_0_12px_rgba(236,72,153,0.9)] rounded-full animate-pulse z-10 relative' : ''}
                  ${!isSnake && !isFood ? 'bg-slate-900/60' : ''}
                `}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center rounded-lg z-20">
            {gameOver ? (
              <>
                <h3 className="text-4xl font-black text-rose-500 mb-2 drop-shadow-[0_0_15px_rgba(244,63,94,0.6)] uppercase tracking-widest">
                  Game Over
                </h3>
                <p className="text-slate-300 mb-6 font-mono">Final Score: {score}</p>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 px-6 py-3 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/50 rounded-full transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] active:scale-95 uppercase font-bold tracking-wider"
                >
                  <RefreshCcw className="w-5 h-5" /> Play Again
                </button>
              </>
            ) : (
              <h3 className="text-3xl font-black text-cyan-400 animate-pulse uppercase tracking-[0.3em] drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">
                Paused
              </h3>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-slate-500 font-mono text-center">
        <p className="flex items-center justify-center gap-2"><span className="px-2 py-1 bg-slate-800 rounded border border-slate-700">W A S D</span> / <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700">Arrows</span> to move</p>
        <p className="flex items-center justify-center gap-2"><span className="px-2 py-1 bg-slate-800 rounded border border-slate-700">Space</span> to pause/resume</p>
      </div>
    </div>
  );
}
