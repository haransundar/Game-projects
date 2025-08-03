# Ping Pong Game

A fully functional Ping Pong game built with HTML5 Canvas, CSS3, and JavaScript. Features both single-player (vs AI) and two-player modes with smooth gameplay and modern styling.

## Features

### Game Modes
- **Single Player**: Play against an intelligent AI opponent
- **Two Player**: Local multiplayer for two human players

### Game Features
- Smooth ball physics with realistic paddle collisions
- Intelligent AI with adjustable difficulty
- Real-time scoring system
- Pause/Resume functionality
- Game over detection with winner announcement
- Responsive design for different screen sizes
- Modern glassmorphism UI design

### Controls

#### Player 1
- **W** - Move paddle up
- **S** - Move paddle down

#### Player 2 (Two Player Mode)
- **↑ Arrow Key** - Move paddle up
- **↓ Arrow Key** - Move paddle down

#### Game Controls
- **Start Game** - Begin a new game
- **Pause/Resume** - Pause or resume the current game
- **Reset** - Reset the game to initial state

## How to Play

1. **Choose Game Mode**: Select either "Single Player" (vs Computer) or "Two Players" (human vs human)

2. **Start the Game**: Click the "Start Game" button to begin

3. **Control Your Paddle**: Use the keyboard controls to move your paddle up and down

4. **Score Points**: Hit the ball past your opponent's paddle to score

5. **Win the Game**: First player to reach 5 points wins!

## Game Mechanics

### Ball Physics
- Ball speed increases slightly with each paddle hit
- Ball angle changes based on where it hits the paddle
- Maximum speed limit prevents the game from becoming unplayable

### AI Behavior
- AI predicts ball trajectory for realistic gameplay
- Includes slight randomness to make it beatable
- Adjustable difficulty level (currently set to 85% accuracy)

### Collision Detection
- Precise collision detection between ball and paddles
- Wall bouncing for top and bottom boundaries
- Smooth paddle collision with angle-based ball direction

## Technical Details

### Files Structure
```
ping-pong-game/
├── index.html      # Game structure and layout
├── style.css       # Styling and responsive design
├── script.js       # Game logic and mechanics
└── README.md       # This file
```

### Technologies Used
- **HTML5 Canvas** - For game rendering
- **CSS3** - Modern styling with gradients and animations
- **JavaScript ES6** - Game logic and event handling
- **RequestAnimationFrame** - Smooth 60fps gameplay

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (with touch controls)

## Customization

You can easily customize the game by modifying variables in `script.js`:

```javascript
// Game difficulty
const ai = {
    difficulty: 0.85, // AI reaction speed (0-1)
    predictionOffset: 20, // AI prediction accuracy
};

// Game settings
const gameState = {
    maxScore: 5, // Points needed to win
};

// Ball properties
ball: {
    maxSpeed: 12, // Maximum ball speed
    speedX: 5,    // Initial horizontal speed
    speedY: 3,    // Initial vertical speed
}

// Paddle properties
paddle: {
    speed: 6,     // Paddle movement speed
    height: 80,   // Paddle height
    width: 12,    // Paddle width
}
```

## Installation

1. Download all files to a folder
2. Open `index.html` in a web browser
3. Start playing!

No additional setup or dependencies required.

## Future Enhancements

Potential improvements that could be added:
- Sound effects and background music
- Power-ups and special effects
- Tournament mode with multiple rounds
- Online multiplayer support
- Customizable themes and colors
- Mobile touch controls
- Difficulty level selection
- Statistics tracking

## License

This project is open source and available under the MIT License.

---

Enjoy playing Ping Pong! 🏓