// ── script.js ─────────────────────────────────────────────────────────────
// This file contains ALL the game logic.
// It runs after the HTML has been loaded (because the <script> tag is at the
// bottom of index.html).
// ──────────────────────────────────────────────────────────────────────────


// ── Step 1: Grab references to HTML elements ──────────────────────────────
// document.getElementById() finds an element by its id="" attribute.
// We store them in variables so we don't have to look them up every time.

const guessInput   = document.getElementById('guessInput');   // the text box
const feedback     = document.getElementById('feedback');      // hint message
const attemptsText = document.getElementById('attempts');      // attempt count


// ── Step 2: Declare game-state variables ──────────────────────────────────
// These two variables track what's happening in the game.

let secretNumber;   // the random number the player must find
let attemptCount;   // how many guesses the player has made so far


// ── Step 3: Start (or restart) the game ───────────────────────────────────
// Math.random() produces a decimal between 0 and 1 (e.g. 0.742).
// Multiply by 100 → 0–99.99…, then Math.floor() drops the decimal → 0–99.
// Add 1 → 1–100. Perfect!

function resetGame() {
  secretNumber  = Math.floor(Math.random() * 100) + 1;
  attemptCount  = 0;

  // Clear the input box so the player can type a new guess
  guessInput.value = '';

  // Clear any old feedback message and remove colour classes
  feedback.textContent = '';
  feedback.className   = 'feedback';

  // Reset the attempt counter display
  attemptsText.textContent = 'Attempts: 0';

  // Put the cursor back in the input box so the player can type immediately
  guessInput.focus();
}


// ── Step 4: Check the player's guess ──────────────────────────────────────
// This function runs every time the player clicks "Guess!" (or presses Enter).

function checkGuess() {
  // parseInt() converts the text in the input box to a whole number (integer)
  const playerGuess = parseInt(guessInput.value);

  // Guard clause: if the input is empty or not a number, remind the player
  if (isNaN(playerGuess) || playerGuess < 1 || playerGuess > 100) {
    showFeedback('⚠️ Please enter a number between 1 and 100.', '');
    return;   // stop the function here — nothing else should happen
  }

  // Count this as an attempt
  attemptCount++;
  attemptsText.textContent = `Attempts: ${attemptCount}`;

  // Compare the guess to the secret number
  if (playerGuess > secretNumber) {
    // Guess is too big
    showFeedback('📈 Too high! Try a smaller number.', 'high');

  } else if (playerGuess < secretNumber) {
    // Guess is too small
    showFeedback('📉 Too low! Try a larger number.', 'low');

  } else {
    // Exact match — player wins!
    const word = attemptCount === 1 ? 'attempt' : 'attempts';   // grammar :)
    showFeedback(
      `🎉 Correct! You got it in ${attemptCount} ${word}!`,
      'correct'
    );

    // Disable the input and button so the player can't keep guessing
    guessInput.disabled   = true;
    document.getElementById('guessBtn').disabled = true;
  }

  // Clear the input box so the player can type the next guess easily
  guessInput.value = '';
  guessInput.focus();
}


// ── Helper: update the feedback message ───────────────────────────────────
// Instead of repeating three lines of code every time, we wrap them in a
// small helper function.  'message' is what to display; 'type' picks the
// CSS colour class (high / low / correct / empty string).

function showFeedback(message, type) {
  feedback.textContent = message;
  // Reset to the base class, then add the colour class if there is one
  feedback.className   = type ? `feedback ${type}` : 'feedback';
}


// ── Step 5: Allow pressing Enter to submit a guess ────────────────────────
// 'keydown' fires whenever a key is pressed while the input is focused.
// event.key tells us which key it was.

guessInput.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    checkGuess();
  }
});


// ── Step 6: Kick off the first game when the page loads ───────────────────
resetGame();
