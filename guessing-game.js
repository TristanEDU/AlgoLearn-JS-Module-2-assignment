const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function getRandomIntInclusive(min, max) {
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);
}

const num = getRandomIntInclusive(1, 100);
let lastGuess = null;
let guessCount = 0;

rl.question(`Welcome to 7 questions! What is your name? `, (name) => {
  console.log(`Nice to meet you ${name}!`);
  rl.question(`I am thinking of a number between 1 and 100 can you guess it? `, (guess) => {
    lastGuess = guess;
    guessCount = guessCount + 1;
    guessing();
    function guessing() {
      if (Number(lastGuess) === num) {
        console.log(`Congradulations 🥳 the correct number is ${num}!!! It took you ${guessCount} guesses to reach this point.`);
        rl.close();
      } else {
        if (lastGuess < num) {
          rl.question(`${lastGuess} is too low. Try again: `, (lowGuess) => {
            lastGuess = lowGuess;
            guessCount = guessCount + 1;
            guessing();
          });
        } else if (lastGuess > num) {
          rl.question(`${lastGuess} is too high. Guess again: `, (highGuess) => {
            lastGuess = highGuess;
            guessCount = guessCount + 1;
            guessing();
          });
        }
      }
    }
  });
});

rl.on("close", () => {
  console.log("Goodbye!");
  process.exit(0);
});
