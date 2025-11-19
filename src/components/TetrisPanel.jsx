import React, { useState, useEffect, useCallback } from 'react';

// Tetromino shapes
const TETROMINOS = {
    I: { shape: [[0, 1], [1, 1], [2, 1], [3, 1]], color: '#6366f1' },
    J: { shape: [[0, 0], [0, 1], [1, 1], [2, 1]], color: '#3b82f6' },
    L: { shape: [[2, 0], [0, 1], [1, 1], [2, 1]], color: '#f59e0b' },
    O: { shape: [[1, 0], [2, 0], [1, 1], [2, 1]], color: '#eab308' },
    S: { shape: [[1, 0], [2, 0], [0, 1], [1, 1]], color: '#22c55e' },
    T: { shape: [[1, 0], [0, 1], [1, 1], [2, 1]], color: '#a855f7' },
    Z: { shape: [[0, 0], [1, 0], [1, 1], [2, 1]], color: '#ef4444' },
};

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

const createBoard = () => Array.from(Array(BOARD_HEIGHT), () => Array(BOARD_WIDTH).fill(0));

const TetrisPanel = () => {
    const [grid, setGrid] = useState(createBoard());
    const [activePiece, setActivePiece] = useState(null);
    const [score, setScore] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);

    const spawnPiece = useCallback(() => {
        const keys = Object.keys(TETROMINOS);
        const randKey = keys[Math.floor(Math.random() * keys.length)];
        const piece = TETROMINOS[randKey];
        return {
            shape: piece.shape, // Array of [x, y] relative coordinates
            color: piece.color,
            x: Math.floor(BOARD_WIDTH / 2) - 1,
            y: 0,
            type: randKey
        };
    }, []);

    const checkCollision = (piece, moveX = 0, moveY = 0, rotatedShape = null) => {
        const shape = rotatedShape || piece.shape;
        for (let [px, py] of shape) {
            const newX = piece.x + px + moveX;
            const newY = piece.y + py + moveY;

            if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) return true;
            if (newY >= 0 && grid[newY][newX] !== 0) return true;
        }
        return false;
    };

    const rotate = () => {
        if (!activePiece) return;
        // Rotate 90 degrees clockwise: (x, y) -> (-y, x)
        // But since our shape definition is relative, we need to be careful.
        // Simplified rotation for this implementation:
        // Find center, rotate points around it? 
        // Actually, standard tetris rotation is tricky with this coordinate system.
        // Let's try a simpler approach: map coordinates.
        // (x, y) -> (1 - y, x) for 3x3 roughly?

        // Let's stick to a simpler rotation: swap x and y and mirror x?
        // New (x, y) = (y, -x) relative to pivot?
        // Let's just try rotating the relative coordinates.
        // Pivot is usually around (1,1) for most pieces.

        const newShape = activePiece.shape.map(([x, y]) => [2 - y, x]); // Simple 90 deg rotation attempt

        // Check wall kicks / validity
        // This is a naive rotation, might need adjustment for I block etc.
        if (!checkCollision(activePiece, 0, 0, newShape)) {
            setActivePiece(prev => ({ ...prev, shape: newShape }));
        }
    };

    const move = (dirX, dirY) => {
        if (!activePiece || gameOver || !isPlaying) return;

        if (!checkCollision(activePiece, dirX, dirY)) {
            setActivePiece(prev => ({ ...prev, x: prev.x + dirX, y: prev.y + dirY }));
            return true;
        }
        return false;
    };

    const drop = () => {
        if (!move(0, 1)) {
            // Lock piece
            lockPiece();
        }
    };

    const lockPiece = () => {
        const newGrid = [...grid];
        activePiece.shape.forEach(([px, py]) => {
            const boardY = activePiece.y + py;
            const boardX = activePiece.x + px;
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
                newGrid[boardY][boardX] = activePiece.color;
            }
        });

        // Check lines
        let linesCleared = 0;
        for (let y = BOARD_HEIGHT - 1; y >= 0; y--) {
            if (newGrid[y].every(cell => cell !== 0)) {
                newGrid.splice(y, 1);
                newGrid.unshift(Array(BOARD_WIDTH).fill(0));
                linesCleared++;
                y++; // Check same row again
            }
        }

        setScore(prev => prev + linesCleared * 100);
        setGrid(newGrid);

        // Spawn new piece
        const newPiece = spawnPiece();
        if (checkCollision(newPiece)) {
            setGameOver(true);
            setIsPlaying(false);
        } else {
            setActivePiece(newPiece);
        }
    };

    // Game Loop
    useEffect(() => {
        if (!isPlaying || gameOver) return;
        const interval = setInterval(drop, 1000); // Drop every 1s
        return () => clearInterval(interval);
    }, [isPlaying, gameOver, activePiece, grid]); // Dependencies need to be correct

    // Controls
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isPlaying || gameOver) return;

            if (e.key === 'ArrowLeft') move(-1, 0);
            if (e.key === 'ArrowRight') move(1, 0);
            if (e.key === 'ArrowDown') drop();
            if (e.key === 'ArrowUp') rotate();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isPlaying, gameOver, activePiece, grid]);

    const startGame = () => {
        setGrid(createBoard());
        setScore(0);
        setGameOver(false);
        setIsPlaying(true);
        setActivePiece(spawnPiece());
    };

    // Render helper
    const getCellColor = (x, y) => {
        // Check active piece
        if (activePiece) {
            for (let [px, py] of activePiece.shape) {
                if (activePiece.x + px === x && activePiece.y + py === y) {
                    return activePiece.color;
                }
            }
        }
        // Check grid
        if (grid[y][x] !== 0) return grid[y][x];
        return null;
    };

    return (
        <div className="tetris-panel">
            <h2 className="app-title" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Tetris</h2>

            <div className="tetris-board">
                {grid.map((row, y) => (
                    row.map((_, x) => {
                        const color = getCellColor(x, y);
                        return (
                            <div
                                key={`${x}-${y}`}
                                className={`tetris-cell ${color ? 'filled' : ''}`}
                                style={{ backgroundColor: color || undefined }}
                            />
                        );
                    })
                ))}
            </div>

            <div className="game-controls">
                <div className="score-display">Score: {score}</div>
                {!isPlaying && (
                    <button className="play-button" onClick={startGame}>
                        {gameOver ? 'Try Again' : 'Play'}
                    </button>
                )}
                <div className="instructions">
                    Use Arrow Keys to Move & Rotate
                </div>
            </div>
        </div>
    );
};

export default TetrisPanel;
