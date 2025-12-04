var wordH2El = document.querySelector('#name-stage');
var startBtnEl = document.querySelector('#start');
var winsSpanEl = document.querySelector('#wins-span');
var lossesSpanEl = document.querySelector('#losses-span');
var resetBtnEl = document.querySelector('#reset-btn');
var timeLeftEl = document.querySelector('#time-left');
var resultEl = document.querySelector('#result');

var pokemonArray = ['bulbasaur', 'charmander', 'squirtle', 'pikachu', 'jigglypuff', 'meowth', 'psyduck', 'machop', 'magnemite', 'gastly', 'onix', 'cubone', 'hitmonlee', 'hitmonchan', 'chansey', 'tangela', 'kangaskhan', 'horsea', 'staryu', 'scyther', 'electabuzz', 'magmar', 'pinsir', 'tauros', 'lapras', 'ditto', 'eevee', 'vaporeon', 'jolteon', 'flareon', 'snorlax', 'articuno', 'zapdos', 'moltres', 'dratini', 'dragonair', 'dragonite', 'mewtwo', 'mew', 'chikorita', 'cyndaquil', 'totodile', 'mareep', 'sudowoodo', 'hoppip', 'aipom', 'wooper', 'murkrow', 'misdreavus', 'wobbuffet'];
var randomPokemon;
var guessedLetters = [];
var countdownTimer;
var timeLeft = 10;
var isPlaying = false;

var wins = localStorage.getItem('wins') || 0;
var losses = localStorage.getItem('losses') || 0;

resultEl.style.display = 'none';

lossesSpanEl.textContent = losses;
winsSpanEl.textContent = wins;

function startGame() {
  if (isPlaying) {
    return;
  }
  // Start timer
  timeLeft = 10;
  timeLeftEl.textContent = timeLeft;
  isPlaying = true;
  // Reset the guessed letters
  guessedLetters = [];
  countdownTimer = setInterval(function () {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;
    console.log(timeLeft);
    if (timeLeft <= 0) {
      // If timer runs out, lose the game
      clearInterval(countdownTimer);
      resultEl.style.display = 'block';
      resultEl.textContent = 'You Lost';
      // Save losses
      losses++;
      localStorage.setItem('losses', losses);
      lossesSpanEl.textContent = losses;
      isPlaying = false;
    }
  }, 1000);
  // Generate random word
  randomPokemon = pokemonArray[Math.floor(Math.random() * pokemonArray.length)];
  console.log(randomPokemon);
  // Generate a "_" for each character in the random word
  for (i = 0; i < randomPokemon.length; i++) {
    guessedLetters.push('_');
  }
  console.log(guessedLetters);
  wordH2El.textContent = guessedLetters.join('');
}

// Listen for keystrokes
document.addEventListener('keyup', function (event) {
  if (!isPlaying) {
    return;
  }
  // If letter is in word, replace "_" with the letter
  if (randomPokemon.includes(event.key)) {
    console.log('correct letter');
    for (i = 0; i < randomPokemon.length; i++) {
      if (randomPokemon[i] === event.key) {
        guessedLetters[i] = event.key;
      }
    }
    wordH2El.textContent = guessedLetters.join('');
    // If all letters guessed, win the game
    if (guessedLetters.join('') === randomPokemon) {
      clearInterval(countdownTimer);
      resultEl.style.display = 'block';
      resultEl.textContent = 'You Won!';
      // Save wins
      wins++;
      localStorage.setItem('wins', wins);
      winsSpanEl.textContent = wins;
      isPlaying = false;
    }
  }
});

startBtnEl.addEventListener('click', startGame);
resetBtnEl.addEventListener('click', function () {
  localStorage.clear();
  wins = 0;
  losses = 0;
  lossesSpanEl.textContent = wins;
  winsSpanEl.textContent = losses;
});
