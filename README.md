# Pokémon Name Game 💡

## Overview

The Pokémon Name Game is a classic, browser-based **Hangman-style word game** built using HTML, CSS, and JavaScript. The objective is to guess the name of a randomly selected, hidden Pokémon before running out of time.

## How It Works

- When you press the "Start Game" button, the game begins by selecting a **random Pokémon name** and displaying it as a set of underscores.
- Use your keyboard to **guess a letter**.
- **Correct Guess:** The letter is revealed in all its correct positions in the hidden name.
- **Incorrect Guess:** Nothing happens.
- **Goal:** Guess the full Pokémon name before the time runs out.
- **Game End:**
  - If you guess the name, your **Wins** counter increases.
  - If you run out of time, your **Losses** counter increases.
- Click start game when the round ends to play again

## Running the Game Locally

1. Download or clone the repository: `git clone github.com:wandybarringer/pokemon-name-game.git`
2. Navigate to the project folder.
3. Open the `index.html` file in any modern web browser (e.g., Chrome, Firefox).
4. The application runs entirely client-side—no server or build tools are necessary.

## Project Structure

pokemon-name-game/
├── index.html ← main HTML page structure
├── style.css ← application styling
├── script.js ← game logic: word selection, letter checking, win/loss tracking
└── README.md ← documentation

## Features

- **Random Word Selection:** Automatically chooses a Pokémon name from a predefined list.
- **Stat Tracking:** Records total Wins and Losses across sessions (using local storage).

## Possible Future Improvements

- Display list of letters, and grey any letter already selected
- Connect to a pokemon API with images (if exists)
- Add a graphical "Hangman" visual representation that diminishes per incorrect word.
- Implement sound effect and/or image of the pokemon for correct and incorrect guesses.
- Add user options for Pokemon game generations.
- Store high scores based on the total number of consecutive wins.

---

Gotta guess 'em all! Good luck on the hunt!
