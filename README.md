# guess-the-number-2
Simple Guess the number game web app.
Great concept for a beginner project! Let me build all 3 files with a clean, polished UI and beginner-friendly comments throughout.Created 3 files, read a fileCreated 3 files, read a fileHere are all three files — download them and put them in the same folder. Here's everything you need to know:

📁 How the three files work together
FileRoleindex.htmlThe skeleton — defines every button, input, and text areastyle.cssThe skin — colours, fonts, spacing, animationsscript.jsThe brain — all game logic lives here
HTML links the other two: <link rel="stylesheet" href="style.css"> pulls in the CSS, and <script src="script.js"> pulls in the JS.

▶️ How to run it locally

Download all three files into one folder (e.g. guess-the-number/)
Make sure they're named exactly index.html, style.css, and script.js
Double-click index.html — it opens in your browser and works instantly
No server, no install, no framework needed ✅


🧠 How the logic works (in plain English)

resetGame() runs on page load — picks a secret number with Math.random() and resets all counters
checkGuess() runs on every button click (or Enter key press)
It reads the input, increments the attempt counter, then compares your guess to the secret number with simple if / else if / else
showFeedback() is a tiny helper that updates the message and changes its colour class
An Enter key listener on the input box calls checkGuess() so you don't have to click


💡 Two improvements to try next
1. Add a guess limit (e.g. 7 tries)
Declare const MAX_GUESSES = 7; and after incrementing attemptCount, check if (attemptCount >= MAX_GUESSES) — if the player runs out, reveal the answer and disable input. This makes the game more tense!
2. Show a visual hint bar
Add a <div id="hintBar"> in the HTML and use JavaScript to narrow its width based on how close the guess is (e.g. Math.abs(playerGuess - secretNumber) as a percentage). Visual proximity feedback feels very satisfying to build.IndexCode · HTML DownloadStyleCode · CSS DownloadScriptJS DownloadDownload all
