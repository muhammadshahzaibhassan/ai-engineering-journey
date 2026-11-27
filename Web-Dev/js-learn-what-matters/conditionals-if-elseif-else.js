/*
===============================================================================
JAVASCRIPT CONDITIONALS: if, else if, AND else
===============================================================================

1. OVERVIEW
- Conditional statements execute different blocks of code based on whether a
  condition evaluates to `true` (truthy) or `false` (falsy).
- Execution flows top-to-bottom and STOPS at the first matching condition.

2. SYNTAX STRUCTURE
-------------------------------------------------------------------------------
if (condition1) {
  // Runs if condition1 is truthy
} else if (condition2) {
  // Runs if condition1 is falsy AND condition2 is truthy
} else {
  // Runs if ALL preceding conditions are falsy (optional fallback)
}
-------------------------------------------------------------------------------
*/

// ============================================================================
// 1. BASIC `if` STATEMENT
// ============================================================================
const temperature = 35;

if (temperature > 30) {
  console.log("1. Basic if: It is hot outside.");
}

// ============================================================================
// 2. `if ... else` (TWO-WAY BRANCHING)
// ============================================================================
const age = 16;

if (age >= 18) {
  console.log("2. if/else: Eligible to vote.");
} else {
  console.log("2. if/else: Not eligible to vote yet.");
}

// ============================================================================
// 3. `if ... else if ... else` (MULTI-WAY BRANCHING)
// ============================================================================
// Order matters! Place the most specific or highest-threshold checks first.
const score = 84;
let grade;

if (score >= 90) {
  grade = "A";
} else if (score >= 80) {
  grade = "B"; // Matches here and skips the remaining `else if` / `else` blocks
} else if (score >= 70) {
  grade = "C";
} else if (score >= 60) {
  grade = "D";
} else {
  grade = "F";
}

console.log(`3. Score ${score} earns grade: ${grade}`); // "B"

// ============================================================================
// 4. COMBINING CONDITIONS WITH LOGICAL OPERATORS (`&&`, `||`, `!`)
// ============================================================================
const isLoggedIn = true;
const hasSubscription = false;
const isTrialActive = true;

if (!isLoggedIn) {
  console.log("4. Access denied: Please log in.");
} else if (isLoggedIn && (hasSubscription || isTrialActive)) {
  console.log("4. Access granted: Welcome to premium content.");
} else {
  console.log("4. Access denied: Upgrade your plan.");
}

// ============================================================================
// 5. TRUTHY AND FALSY VALUES IN CONDITIONS
// ============================================================================
// JavaScript converts any value inside `if (...)` to a boolean.
// The ONLY 8 Falsy values in JS are:
//   false, 0, -0, 0n (BigInt zero), "", null, undefined, NaN
// Everything else is Truthy (including "0", "false", [], {}).

const usernameInput = "";

if (usernameInput) {
  console.log("5. Username provided:", usernameInput);
} else {
  console.log("5. Username is empty (falsy).");
}

// ============================================================================
// 6. NESTED CONDITIONALS VS. GUARD CLAUSES (CLEANER PATTERN)
// ============================================================================
// A. Deeply nested `if/else` (harder to read):
function processOrderNested(order) {
  if (order) {
    if (order.items.length > 0) {
      if (order.isPaid) {
        return "Order shipped!";
      } else {
        return "Payment pending.";
      }
    } else {
      return "Cart is empty.";
    }
  } else {
    return "Invalid order.";
  }
}

// B. Flat `if / else if / else` guard clauses (cleaner & easier to maintain):
function processOrderClean(order) {
  if (!order) {
    return "Invalid order.";
  } else if (order.items.length === 0) {
    return "Cart is empty.";
  } else if (!order.isPaid) {
    return "Payment pending.";
  } else {
    return "Order shipped!";
  }
}

const sampleOrder = { items: ["Keyboard"], isPaid: true };
console.log("6a. Nested result:", processOrderNested(sampleOrder)); // "Order shipped!"
console.log("6b. Clean result:", processOrderClean(sampleOrder));   // "Order shipped!"

// ============================================================================
// 7. COMMON PITFALLS TO AVOID
// ============================================================================
// Pitfall 1: Using `=` (assignment) instead of `===` (strict equality)
let statusCode = 200;
if (statusCode === 200) {
  console.log("7a. Strict comparison succeeded.");
}

// Pitfall 2: Unreachable conditions due to wrong ordering
const num = 95;
if (num > 50) {
  // Because 95 > 50 is checked first, `num > 90` below will NEVER be reached!
  console.log("7b. Caught by > 50 first.");
} else if (num > 90) {
  console.log("7b. Unreachable!");
}

// Pitfall 3: Omitting curly braces `{}`
// Always wrap blocks in `{}` even for single-line statements to prevent bugs.
const isReady = true;
if (isReady) {
  console.log("7c. Always use braces for clarity and safety.");
}

/*
===============================================================================
KEY TAKEAWAYS:
1. Use `if` for a single check, `if/else` for two outcomes, and `if/else if/else`
   for multiple mutually exclusive branches.
2. Always order conditions from most specific to most general.
3. Always use strict equality (`===`) and wrap blocks in curly braces `{}`.
===============================================================================
*/