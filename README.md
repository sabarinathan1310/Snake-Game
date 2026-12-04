# Snake Game

A classic Snake game made with HTML, CSS, and vanilla JavaScript. Collect food, grow longer, and see how high you can score.

> **Platform:** This version is designed for desktop browsers and uses keyboard controls. Touch controls for phones and tablets are not supported.

## Play Online

The game is deployed on Netlify. Add your public site URL to this link:

[**Play Snake Game**](https://github.com/sabarinathan1310/Snake-Game.git)

## Screenshot

![Snake Game running in the browser](media/screenshot.png)

The page uses a gray background, a dark blue-gray board, a blue snake, and orange food.

## How to Play

| Key | Action |
| --- | --- |
| Arrow keys | Change the snake's direction |
| Space | Pause or resume |

Press an arrow key to start. Eat the orange food to gain one point and grow by one segment. Avoid the edges of the board; hitting a wall ends the game. Refresh the page to start over.

## Game Details

- The board is **500 × 500 pixels** and movement follows a **25-pixel grid**.
- The game updates every **200 milliseconds**.
- The snake starts with four segments and moves right.
- The score is shown below the board.
- The current game checks for wall collisions; it does not yet detect collisions with the snake's own body.

## Run Locally

Open `index.html` in a modern browser. No installation or build step is required.

## Project Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure and game canvas |
| `style.css` | Page background, typography, and board border |
| `script.js` | Movement, food, scoring, pause, and collision logic |
| `screenshot.png` | Screenshot shown above |
