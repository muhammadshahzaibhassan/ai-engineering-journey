let score = 0; 
const prompt = require("prompt-sync")()

console.log("Welcome to the Quiz Game!")

// Question 1
const answer1 = prompt("What is the brain of the computer? ");
const correctAnswer1 = "CPU";
if (answer1 === correctAnswer1 || correctAnswer1 === answer1.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 2
const answer2 = prompt("What does RAM stand for? ");
const correctAnswer2 = "RANDOM ACCESS MEMORY";
if (answer2 === correctAnswer2 || correctAnswer2 === answer2.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 3
const answer3 = prompt("What does HTML stand for? ");
const correctAnswer3 = "HYPERTEXT MARKUP LANGUAGE";
if (answer3 === correctAnswer3 || correctAnswer3 === answer3.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 4
const answer4 = prompt("Which key deletes characters to the left of the cursor? ");
const correctAnswer4 = "BACKSPACE";
if (answer4 === correctAnswer4 || correctAnswer4 === answer4.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 5
const answer5 = prompt("What does URL stand for? ");
const correctAnswer5 = "UNIFORM RESOURCE LOCATOR";
if (answer5 === correctAnswer5 || correctAnswer5 === answer5.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 6
const answer6 = prompt("What is the permanent memory built into a computer called? ");
const correctAnswer6 = "ROM";
if (answer6 === correctAnswer6 || correctAnswer6 === answer6.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 7
const answer7 = prompt("Which component renders graphics and images on the screen? ");
const correctAnswer7 = "GPU";
if (answer7 === correctAnswer7 || correctAnswer7 === answer7.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 8
const answer8 = prompt("What does OS stand for in computing? ");
const correctAnswer8 = "OPERATING SYSTEM";
if (answer8 === correctAnswer8 || correctAnswer8 === answer8.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 9
const answer9 = prompt("How many bits make up one byte? ");
const correctAnswer9 = "8";
if (answer9 === correctAnswer9 || correctAnswer9 === answer9.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}

// Question 10
const answer10 = prompt("What does SSD stand for? ");
const correctAnswer10 = "SOLID STATE DRIVE";
if (answer10 === correctAnswer10 || correctAnswer10 === answer10.toUpperCase()) {
  console.log("You got it correct!");
  score++;
} else {
  console.log("Wrong Answer!");
}


// Score
const totalQuestions = 10;
const percentage = (score / totalQuestions) * 100;

console.log(`You got ${score} out of ${totalQuestions} correct (${percentage}%)!`);