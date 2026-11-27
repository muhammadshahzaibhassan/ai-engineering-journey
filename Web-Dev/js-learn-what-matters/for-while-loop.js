/*
===============================================================================
JAVASCRIPT LOOPS: for AND while LOOPS
===============================================================================

1. OVERVIEW
- Loops repeat a block of code as long as a specified condition evaluates to `true`.
- `for` loop: Best when you know the exact number of iterations in advance
  (e.g., counting from 0 to 10, iterating through array indices).
- `while` loop: Best when the number of iterations is unknown beforehand and
  depends on a dynamic condition (e.g., waiting until a target state is reached).

2. COMPARISON MATRIX
-------------------------------------------------------------------------------
Feature          | for Loop                       | while Loop
-------------------------------------------------------------------------------
Structure        | init; condition; update in ()  | Only condition in ()
Counter Setup    | Built into loop header         | Declared manually before loop
Counter Update   | Built into loop header         | Updated manually inside body
Primary Use Case | Fixed / known iteration count  | Condition-driven / unknown count
Risk of Infinite | Lower (update is mandatory)    | Higher if update is forgotten
-------------------------------------------------------------------------------
*/

// ============================================================================
// 1. BASIC `for` LOOP (COUNTING UP & DOWN)
// ============================================================================
// Syntax: for (initialization; condition; afterthought) { ... }

console.log("1a. Counting up (0 to 4):");
for (let i = 0; i < 5; i++) {
  console.log("  i =", i);
}

console.log("1b. Counting down (5 to 1):");
for (let count = 5; count >= 1; count--) {
  console.log("  Countdown:", count);
}

// ============================================================================
// 2. ITERATING OVER AN ARRAY WITH A `for` LOOP
// ============================================================================
const languages = ["JavaScript", "Python", "Rust", "Go"];

console.log("2. Looping through array by index:");
for (let i = 0; i < languages.length; i++) {
  console.log(`  Index ${i}: ${languages[i]}`);
}

// ============================================================================
// 3. BASIC `while` LOOP (UNKNOWN ITERATION COUNT)
// ============================================================================
// Syntax: while (condition) { ... }
// Checks the condition BEFORE every iteration. If initially false, runs 0 times.

let energy = 100;
let laps = 0;

console.log("3. Running laps while energy > 25:");
while (energy > 25) {
  laps++;
  energy -= 30; // Crucial: update state inside the loop so it eventually stops
  console.log(`  Lap ${laps} complete | Remaining energy: ${energy}`);
}

// ============================================================================
// 4. `do...while` VARIANT (GUARANTEED AT LEAST ONE EXECUTION)
// ============================================================================
// Checks the condition AFTER executing the body.

let attempts = 0;
console.log("4. do...while runs at least once:");
do {
  attempts++;
  console.log(`  Attempt #${attempts}`);
} while (attempts < 1); // Condition is false, yet body executed once

// ============================================================================
// 5. LOOP CONTROL: `break` AND `continue`
// ============================================================================
// `break`    -> Exits the entire loop immediately.
// `continue` -> Skips the rest of the current iteration and jumps to the next.

console.log("5a. `for` loop with `continue` and `break`:");
for (let n = 1; n <= 10; n++) {
  if (n % 2 === 0) {
    continue; // Skip even numbers
  }
  if (n > 7) {
    break;    // Stop completely once n exceeds 7
  }
  console.log("  Odd number <= 7:", n); // Logs: 1, 3, 5, 7
}

console.log("5b. `while` loop with `break`:");
let roll = 0;
let tries = 0;
while (true) {
  tries++;
  roll = Math.floor(Math.random() * 6) + 1; // Random integer 1..6
  if (roll === 6) {
    console.log(`  Rolled a 6 after ${tries} attempt(s)!`);
    break; // Exit infinite `while (true)` safely
  }
}

// ============================================================================
// 6. NESTED LOOPS (2D GRIDS / MULTIPLICATION)
// ============================================================================
console.log("6. Nested `for` loop (2x3 coordinates):");
for (let row = 1; row <= 2; row++) {
  for (let col = 1; col <= 3; col++) {
    console.log(`  Cell (${row}, ${col})`);
  }
}

// ============================================================================
// 7. COMMON PITFALLS TO AVOID
// ============================================================================
// Pitfall 1: Off-by-one error (`<=` vs `<` on arrays)
// Using `i <= arr.length` accesses `arr[arr.length]`, which is `undefined`.
const items = ["A", "B", "C"];
for (let i = 0; i < items.length; i++) {
  // Valid indices are 0, 1, 2
}

// Pitfall 2: Infinite `while` loop (forgetting to update the condition variable)
// Example (DO NOT RUN):
// let x = 0;
// while (x < 5) {
//   console.log(x); // `x` never changes -> browser/process freezes!
// }

// Pitfall 3: Using `const` for a `for` loop counter
// `for (const i = 0; i < 3; i++)` throws TypeError on `i++`. Always use `let`.

/*
===============================================================================
KEY TAKEAWAYS:
1. Use `for` when iterating a known number of times or stepping through array
   indices (`for (let i = 0; i < arr.length; i++)`).
2. Use `while` when looping until a condition changes dynamically and you do
   not know the step count up front.
3. Always ensure a `while` loop updates its condition state, and use `break`
   and `continue` to control execution flow cleanly.
===============================================================================
*/