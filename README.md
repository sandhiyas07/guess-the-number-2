# guess-the-number-2
# Guess the Number — Web App

A beginner-friendly browser game built with plain HTML, CSS, and JavaScript. No frameworks, no installs — just open and play.

---

## How the three files work together

| File | Role |
|---|---|
| `index.html` | The skeleton — defines every button, input, and text area |
| `style.css` | The skin — colours, fonts, spacing, animations |
| `script.js` | The brain — all game logic lives here |

HTML links the other two: `<link rel="stylesheet" href="style.css">` pulls in the CSS, and `<script src="script.js">` pulls in the JS.

---

## How to run it locally

1. Download all three files into one folder (e.g. `guess-the-number/`)
2. Make sure they are named exactly `index.html`, `style.css`, and `script.js`
3. Double-click `index.html` — it opens in your browser and works instantly
4. No server, no install, no framework needed ✅

---

## How the logic works

1. `resetGame()` runs on page load — picks a secret number with `Math.random()` and resets all counters
2. `checkGuess()` runs on every button click (or Enter key press)
3. It reads the input, increments the attempt counter, then compares the guess to the secret number with a simple `if / else if / else`
4. `showFeedback()` is a small helper that updates the message and changes its colour class
5. An **Enter key listener** on the input box calls `checkGuess()` so the player does not have to click

---

## Suggested improvements to try next

### 1. Add a guess limit (e.g. 7 tries)
Declare `const MAX_GUESSES = 7;` and after incrementing `attemptCount`, check `if (attemptCount >= MAX_GUESSES)` — if the player runs out, reveal the answer and disable input. This makes the game more tense!

### 2. Show a visual hint bar
Add a `<div id="hintBar">` in the HTML and use JavaScript to narrow its width based on how close the guess is (e.g. `Math.abs(playerGuess - secretNumber)` as a percentage). Visual proximity feedback feels very satisfying to build.
