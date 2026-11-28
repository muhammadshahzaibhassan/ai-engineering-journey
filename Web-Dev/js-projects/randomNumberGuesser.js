const prompt = require("prompt-sync")();

const target = 10 + Math.round(Math.random() * 90)
let guesses = 0;

while(true){
    guesses++;
    const guess = Number(prompt("Guess a number between 10 and 100: "));
if (guess > target){
    console.log("Too high! Try again.");
    continue;
} else if (guess < target){
    console.log("Too low! Try again.");
    continue;
} else {
    console.log("Congratulations! You guessed the number!");
    break
}
}
console.log("You guessed number in", guesses," tries!")