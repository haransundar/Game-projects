// Game state and configuration
const gameState = {
    isRunning: false,
    isPaused: false,
    gameMode: 'single', // 'single' or 'two'
    player1Score: 0,
    player2Score: 0,
    maxScore: 5,
    animationId: null
};

// Game objects
const game = {
    canvas: null,
    ctx: null,
    width: 800,
    height: 400,
    
    // Ball properties
    ball: {
        x: 400,
        y: 200,
        radius: 8,
        speedX: 5,
        speedY: 3,
        maxSpeed: 12,
        color: '#ffffff'
    },
    
    // Paddle properties
    paddle: {
        width: 12,
        height: 80,
        speed: 6,
        color: '#ffffff'
    },
    
    // Player paddles
    player1: {
        x: 20,
        y: 160,
        upPressed: false,
        downPressed: false
    },
    
    player2: {
        x: 768,
        y: 160,
        upPressed: false,
        downPressed: false
    }
};

// AI configuration
const ai = {
    difficulty: 0.85, // AI reaction speed (0-1, where 1 is perfect)
    predictionOffset: 20, // How far ahead the AI tries to predict
    reactionDelay: 0 // Frames to delay AI reaction
};

// DOM elements
const elements = {
    canvas: document.getElementById('gameCanvas'),
    player1Score: document.getElementById('player1Score'),
    player2Score: document.getElementById('player2Score'),
    player2Label: document.getElementById('player2Label'),
    player2Controls: document.getElementById('player2Controls'),
    singlePlayerBtn: document.getElementById('singlePlayerBtn'),
    twoPlayerBtn: document.getElementById('twoPlayerBtn'),
    startBtn: document.getElementById('startBtn'),
    pauseBtn: document.getElementById('pauseBtn'),
    resetBtn: document.getElementById('resetBtn'),
    gameOverModal: document.getElementById('gameOverModal'),
    winnerText: document.getElementById('winnerText'),
    finalScore: document.getElementById('finalScore'),
    playAgainBtn: document.getElementById('playAgainBtn')
};

// Initialize the game
function init() {
    game.canvas = elements.canvas;
    game.ctx = game.canvas.getContext('2d');
    
    // Set up event listeners
    setupEventListeners();
    
    // Initial render
    render();
    
    console.log('Ping Pong Game initialized successfully!');
}

// Set up all event listeners
function setupEventListeners() {
    // Game mode buttons
    elements.singlePlayerBtn.addEventListener('click', () => setGameMode('single'));
    elements.twoPlayerBtn.addEventListener('click', () => setGameMode('two'));
    
    // Game control buttons
    elements.startBtn.addEventListener('click', startGame);
    elements.pauseBtn.addEventListener('click', togglePause);
    elements.resetBtn.addEventListener('click', resetGame);
    elements.playAgainBtn.addEventListener('click', playAgain);
    
    // Keyboard controls
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);
    
    // Prevent context menu on canvas
    game.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

// Set game mode (single or two player)
function setGameMode(mode) {
    if (gameState.isRunning) return;
    
    gameState.gameMode = mode;
    
    // Update UI
    elements.singlePlayerBtn.classList.toggle('active', mode === 'single');
    elements.twoPlayerBtn.classList.toggle('active', mode === 'two');
    
    if (mode === 'single') {
        elements.player2Label.textContent = 'Computer';
        elements.player2Controls.innerHTML = '<h3>Computer</h3><p>AI Controlled</p>';
    } else {
        elements.player2Label.textContent = 'Player 2';
        elements.player2Controls.innerHTML = '<h3>Player 2 Controls</h3><p>↑ - Move Up</p><p>↓ - Move Down</p>';
    }
}

// Handle keyboard input
function handleKeyDown(e) {
    if (!gameState.isRunning || gameState.isPaused) return;
    
    switch(e.key.toLowerCase()) {
        case 'w':
            game.player1.upPressed = true;
            break;
        case 's':
            game.player1.downPressed = true;
            break;
        case 'arrowup':
            if (gameState.gameMode === 'two') {
                game.player2.upPressed = true;
                e.preventDefault();
            }
            break;
        case 'arrowdown':
            if (gameState.gameMode === 'two') {
                game.player2.downPressed = true;
                e.preventDefault();
            }
            break;
    }
}

function handleKeyUp(e) {
    switch(e.key.toLowerCase()) {
        case 'w':
            game.player1.upPressed = false;
            break;
        case 's':
            game.player1.downPressed = false;
            break;
        case 'arrowup':
            if (gameState.gameMode === 'two') {
                game.player2.upPressed = false;
                e.preventDefault();
            }
            break;
        case 'arrowdown':
            if (gameState.gameMode === 'two') {
                game.player2.downPressed = false;
                e.preventDefault();
            }
            break;
    }
}

// Start the game
function startGame() {
    if (gameState.isRunning) return;
    
    gameState.isRunning = true;
    gameState.isPaused = false;
    
    // Update UI
    elements.startBtn.disabled = true;
    elements.pauseBtn.disabled = false;
    
    // Start game loop
    gameLoop();
}

// Toggle pause
function togglePause() {
    if (!gameState.isRunning) return;
    
    gameState.isPaused = !gameState.isPaused;
    elements.pauseBtn.textContent = gameState.isPaused ? 'Resume' : 'Pause';
    
    if (!gameState.isPaused) {
        gameLoop();
    }
}

// Reset the game
function resetGame() {
    // Stop the game
    gameState.isRunning = false;
    gameState.isPaused = false;
    if (gameState.animationId) {
        cancelAnimationFrame(gameState.animationId);
    }
    
    // Reset scores
    gameState.player1Score = 0;
    gameState.player2Score = 0;
    updateScoreDisplay();
    
    // Reset positions
    resetPositions();
    
    // Update UI
    elements.startBtn.disabled = false;
    elements.pauseBtn.disabled = true;
    elements.pauseBtn.textContent = 'Pause';
    elements.gameOverModal.classList.add('hidden');
    
    // Render the reset state
    render();
}

// Play again after game over
function playAgain() {
    resetGame();
    startGame();
}

// Reset ball and paddle positions
function resetPositions() {
    // Reset ball to center
    game.ball.x = game.width / 2;
    game.ball.y = game.height / 2;
    game.ball.speedX = (Math.random() > 0.5 ? 1 : -1) * 5;
    game.ball.speedY = (Math.random() - 0.5) * 6;
    
    // Reset paddles to center
    game.player1.y = (game.height - game.paddle.height) / 2;
    game.player2.y = (game.height - game.paddle.height) / 2;
    
    // Reset key states
    game.player1.upPressed = false;
    game.player1.downPressed = false;
    game.player2.upPressed = false;
    game.player2.downPressed = false;
}

// Main game loop
function gameLoop() {
    if (!gameState.isRunning || gameState.isPaused) return;
    
    update();
    render();
    
    gameState.animationId = requestAnimationFrame(gameLoop);
}

// Update game logic
function update() {
    updatePaddles();
    updateBall();
    checkCollisions();
    checkScore();
}

// Update paddle positions
function updatePaddles() {
    // Player 1 controls
    if (game.player1.upPressed && game.player1.y > 0) {
        game.player1.y -= game.paddle.speed;
    }
    if (game.player1.downPressed && game.player1.y < game.height - game.paddle.height) {
        game.player1.y += game.paddle.speed;
    }
    
    // Player 2 controls (human or AI)
    if (gameState.gameMode === 'single') {
        updateAI();
    } else {
        // Two player mode
        if (game.player2.upPressed && game.player2.y > 0) {
            game.player2.y -= game.paddle.speed;
        }
        if (game.player2.downPressed && game.player2.y < game.height - game.paddle.height) {
            game.player2.y += game.paddle.speed;
        }
    }
    
    // Keep paddles within bounds
    game.player1.y = Math.max(0, Math.min(game.player1.y, game.height - game.paddle.height));
    game.player2.y = Math.max(0, Math.min(game.player2.y, game.height - game.paddle.height));
}

// AI logic for single player mode
function updateAI() {
    const paddleCenter = game.player2.y + game.paddle.height / 2;
    const ballY = game.ball.y;
    
    // Predict where the ball will be
    let targetY = ballY;
    if (game.ball.speedX > 0) { // Ball moving towards AI
        const timeToReach = (game.player2.x - game.ball.x) / game.ball.speedX;
        targetY = game.ball.y + (game.ball.speedY * timeToReach);
    }
    
    // Add some randomness to make AI less perfect
    const randomOffset = (Math.random() - 0.5) * ai.predictionOffset;
    targetY += randomOffset;
    
    // AI movement with difficulty adjustment
    const difference = targetY - paddleCenter;
    const moveSpeed = game.paddle.speed * ai.difficulty;
    
    if (Math.abs(difference) > 10) { // Dead zone to prevent jittering
        if (difference > 0 && game.player2.y < game.height - game.paddle.height) {
            game.player2.y += moveSpeed;
        } else if (difference < 0 && game.player2.y > 0) {
            game.player2.y -= moveSpeed;
        }
    }
}

// Update ball position and physics
function updateBall() {
    game.ball.x += game.ball.speedX;
    game.ball.y += game.ball.speedY;
    
    // Ball collision with top and bottom walls
    if (game.ball.y <= game.ball.radius || game.ball.y >= game.height - game.ball.radius) {
        game.ball.speedY = -game.ball.speedY;
        game.ball.y = Math.max(game.ball.radius, Math.min(game.ball.y, game.height - game.ball.radius));
    }
}

// Check collisions between ball and paddles
function checkCollisions() {
    // Player 1 paddle collision
    if (game.ball.x - game.ball.radius <= game.player1.x + game.paddle.width &&
        game.ball.x + game.ball.radius >= game.player1.x &&
        game.ball.y >= game.player1.y &&
        game.ball.y <= game.player1.y + game.paddle.height &&
        game.ball.speedX < 0) {
        
        handlePaddleCollision(game.player1);
    }
    
    // Player 2 paddle collision
    if (game.ball.x + game.ball.radius >= game.player2.x &&
        game.ball.x - game.ball.radius <= game.player2.x + game.paddle.width &&
        game.ball.y >= game.player2.y &&
        game.ball.y <= game.player2.y + game.paddle.height &&
        game.ball.speedX > 0) {
        
        handlePaddleCollision(game.player2);
    }
}

// Handle ball collision with paddle
function handlePaddleCollision(paddle) {
    // Reverse horizontal direction
    game.ball.speedX = -game.ball.speedX;
    
    // Calculate hit position on paddle (0 = top, 1 = bottom)
    const hitPos = (game.ball.y - paddle.y) / game.paddle.height;
    
    // Adjust vertical speed based on hit position
    const maxAngle = Math.PI / 4; // 45 degrees
    const angle = (hitPos - 0.5) * maxAngle;
    
    // Increase speed slightly with each hit (up to max)
    const currentSpeed = Math.sqrt(game.ball.speedX * game.ball.speedX + game.ball.speedY * game.ball.speedY);
    const newSpeed = Math.min(currentSpeed * 1.05, game.ball.maxSpeed);
    
    game.ball.speedX = (game.ball.speedX > 0 ? 1 : -1) * newSpeed * Math.cos(angle);
    game.ball.speedY = newSpeed * Math.sin(angle);
    
    // Ensure ball doesn't get stuck in paddle
    if (paddle === game.player1) {
        game.ball.x = game.player1.x + game.paddle.width + game.ball.radius;
    } else {
        game.ball.x = game.player2.x - game.ball.radius;
    }
}

// Check for scoring
function checkScore() {
    if (game.ball.x < 0) {
        // Player 2 scores
        gameState.player2Score++;
        updateScoreDisplay();
        resetBallAfterScore();
    } else if (game.ball.x > game.width) {
        // Player 1 scores
        gameState.player1Score++;
        updateScoreDisplay();
        resetBallAfterScore();
    }
    
    // Check for game over
    if (gameState.player1Score >= gameState.maxScore || gameState.player2Score >= gameState.maxScore) {
        endGame();
    }
}

// Reset ball position after scoring
function resetBallAfterScore() {
    game.ball.x = game.width / 2;
    game.ball.y = game.height / 2;
    
    // Ball starts moving towards the player who was scored on
    game.ball.speedX = (game.ball.speedX > 0 ? -1 : 1) * 5;
    game.ball.speedY = (Math.random() - 0.5) * 6;
}

// Update score display
function updateScoreDisplay() {
    elements.player1Score.textContent = gameState.player1Score;
    elements.player2Score.textContent = gameState.player2Score;
}

// End the game
function endGame() {
    gameState.isRunning = false;
    
    // Determine winner
    let winner;
    if (gameState.player1Score > gameState.player2Score) {
        winner = 'Player 1 Wins!';
    } else {
        winner = gameState.gameMode === 'single' ? 'Computer Wins!' : 'Player 2 Wins!';
    }
    
    // Show game over modal
    elements.winnerText.textContent = winner;
    elements.finalScore.textContent = `${gameState.player1Score} - ${gameState.player2Score}`;
    elements.gameOverModal.classList.remove('hidden');
    
    // Reset UI
    elements.startBtn.disabled = false;
    elements.pauseBtn.disabled = true;
    elements.pauseBtn.textContent = 'Pause';
}

// Render the game
function render() {
    // Clear canvas
    game.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    game.ctx.fillRect(0, 0, game.width, game.height);
    
    // Draw center line
    drawCenterLine();
    
    // Draw paddles
    drawPaddle(game.player1.x, game.player1.y);
    drawPaddle(game.player2.x, game.player2.y);
    
    // Draw ball
    drawBall();
    
    // Draw pause overlay if paused
    if (gameState.isPaused) {
        drawPauseOverlay();
    }
}

// Draw center line
function drawCenterLine() {
    game.ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
    game.ctx.lineWidth = 2;
    game.ctx.setLineDash([10, 10]);
    game.ctx.beginPath();
    game.ctx.moveTo(game.width / 2, 0);
    game.ctx.lineTo(game.width / 2, game.height);
    game.ctx.stroke();
    game.ctx.setLineDash([]);
}

// Draw paddle
function drawPaddle(x, y) {
    game.ctx.fillStyle = game.paddle.color;
    game.ctx.fillRect(x, y, game.paddle.width, game.paddle.height);
    
    // Add gradient effect
    const gradient = game.ctx.createLinearGradient(x, y, x + game.paddle.width, y);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0.4)');
    game.ctx.fillStyle = gradient;
    game.ctx.fillRect(x, y, game.paddle.width, game.paddle.height);
}

// Draw ball
function drawBall() {
    game.ctx.fillStyle = game.ball.color;
    game.ctx.beginPath();
    game.ctx.arc(game.ball.x, game.ball.y, game.ball.radius, 0, Math.PI * 2);
    game.ctx.fill();
    
    // Add glow effect
    game.ctx.shadowColor = game.ball.color;
    game.ctx.shadowBlur = 10;
    game.ctx.beginPath();
    game.ctx.arc(game.ball.x, game.ball.y, game.ball.radius, 0, Math.PI * 2);
    game.ctx.fill();
    game.ctx.shadowBlur = 0;
}

// Draw pause overlay
function drawPauseOverlay() {
    game.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    game.ctx.fillRect(0, 0, game.width, game.height);
    
    game.ctx.fillStyle = 'white';
    game.ctx.font = '48px Arial';
    game.ctx.textAlign = 'center';
    game.ctx.fillText('PAUSED', game.width / 2, game.height / 2);
    game.ctx.textAlign = 'left';
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', init);