/*
===============================================================================
JAVASCRIPT FUNCTIONS, PARAMETERS, AND ARGUMENTS
===============================================================================

1. CORE DEFINITIONS
- Function: A reusable block of code designed to perform a specific task.
- Parameters: The named placeholder variables listed inside the parentheses `()`
  in a function's DEFINITION.
- Arguments: The actual concrete values passed into the function when it is
  CALLED (invoked).

  Mnemonic:
    Parameters = Placeholders (in the definition)
    Arguments  = Actual values (at the call site)

2. FUNCTION WAYS COMPARISON
-------------------------------------------------------------------------------
Style                | Hoisted? | Own `this`? | Syntax Example
-------------------------------------------------------------------------------
Function Declaration | Yes      | Yes         | function add(a, b) { return a + b; }
Function Expression  | No (TDZ) | Yes         | const add = function(a, b) { ... };
Arrow Function       | No (TDZ) | No (lexical)| const add = (a, b) => a + b;
-------------------------------------------------------------------------------
*/

// ============================================================================
// 1. PARAMETERS VS. ARGUMENTS (THE FUNDAMENTAL DISTINCTION)
// ============================================================================
// `firstName` and `role` are PARAMETERS (placeholders).
function introduceUser(firstName, role) {
  return `${firstName} works as a ${role}.`;
}

// `"Ada"` and `"Software Engineer"` are ARGUMENTS (actual values).
const intro = introduceUser("Ada", "Software Engineer");
console.log("1. Basic call:", intro); // "Ada works as a Software Engineer."

// ============================================================================
// 2. THREE WAYS TO DEFINE FUNCTIONS
// ============================================================================
// A. Function Declaration (hoisted; can be called before its definition)
function multiply(x, y) {
  return x * y;
}

// B. Function Expression (stored in a variable; not hoisted)
const divide = function (x, y) {
  if (y === 0) return "Cannot divide by zero";
  return x / y;
};

// C. Arrow Function (concise syntax; implicit return for single expressions)
const subtract = (x, y) => x - y;

// Single parameter arrow function (parentheses optional)
const square = n => n * n;

console.log("2. Function styles:", {
  multiply: multiply(4, 5),   // 20
  divide: divide(20, 4),      // 5
  subtract: subtract(10, 3),  // 7
  square: square(6)           // 36
});

// ============================================================================
// 3. MISSING & EXTRA ARGUMENTS
// ============================================================================
// JavaScript does NOT throw an error if argument count differs from parameters.
function showPair(a, b) {
  console.log("3. Received:", { a, b });
}

showPair("OnlyOne");             // Missing arguments default to `undefined`: { a: "OnlyOne", b: undefined }
showPair("First", "Second", "Extra"); // Extra arguments are ignored by named params: { a: "First", b: "Second" }

// ============================================================================
// 4. DEFAULT PARAMETERS (ES6+)
// ============================================================================
// Provides fallback values when an argument is omitted or explicitly `undefined`.
function createGreeting(name = "Guest", punctuation = "!") {
  return `Welcome, ${name}${punctuation}`;
}

console.log("4a. No args:", createGreeting());               // "Welcome, Guest!"
console.log("4b. One arg:", createGreeting("Ali"));          // "Welcome, Ali!"
console.log("4c. Explicit undefined:", createGreeting(undefined, ".")); // "Welcome, Guest."

// ============================================================================
// 5. REST PARAMETERS (`...args`) — COLLECTING VARIABLE ARGUMENTS
// ============================================================================
// Gathers any remaining arguments into a real Array. Must be the LAST parameter.
function calculateTotal(taxRate, ...prices) {
  const subtotal = prices.reduce((sum, price) => sum + price, 0);
  return subtotal + subtotal * taxRate;
}

console.log("5. Rest params total:", calculateTotal(0.1, 100, 50, 25)); // 192.5

// ============================================================================
// 6. DESTRUCTURED PARAMETERS (OBJECTS & ARRAYS)
// ============================================================================
// Unpack properties directly in the parameter list for clean, self-documenting APIs.
function printOrderSummary({ item, quantity = 1, price }) {
  console.log(`6. Order: ${quantity}x ${item} = $${quantity * price}`);
}

printOrderSummary({ item: "Mechanical Keyboard", price: 120, quantity: 2 });
printOrderSummary({ item: "USB-C Cable", price: 15 }); // Uses default quantity = 1

// ============================================================================
// 7. THE LEGACY `arguments` OBJECT VS. REST PARAMETERS
// ============================================================================
// Regular functions have a built-in array-like `arguments` object (Arrow functions do NOT).
function legacySum() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    total += arguments[i];
  }
  return total;
}

console.log("7. Legacy arguments object:", legacySum(10, 20, 30)); // 60

// ============================================================================
// 8. RETURN VALUES & EARLY RETURNS
// ============================================================================
// A function without a `return` statement implicitly returns `undefined`.
function noReturn() {
  const x = 10 + 20;
}

function checkAccess(isAdmin) {
  if (!isAdmin) {
    return "Access Denied"; // Exits the function immediately
  }
  return "Access Granted";
}

console.log("8a. Implicit return:", noReturn());       // undefined
console.log("8b. Early return:", checkAccess(false));  // "Access Denied"

/*
===============================================================================
KEY TAKEAWAYS:
1. Parameters are variables in the function signature; arguments are the actual
   values passed when invoking the function.
2. Use default parameters (`param = value`) instead of manual `||` checks.
3. Prefer rest parameters (`...args`) over the legacy `arguments` object, as
   rest parameters produce a real Array and work in arrow functions.
4. Use object destructuring in parameters when a function accepts 3+ options.
===============================================================================
*/