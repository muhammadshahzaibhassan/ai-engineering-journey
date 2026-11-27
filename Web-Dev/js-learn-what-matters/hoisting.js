/*
===============================================================================
JAVASCRIPT HOISTING: COMPLETE GUIDE
===============================================================================

1. WHAT IS HOISTING?
- During the Creation Phase (before code executes), the JavaScript engine
  scans the current scope and registers variable and function declarations
  in memory.
- Only DECLARATIONS are hoisted — INITIALIZATIONS (assignments) stay in place.

2. HOISTING SUMMARY MATRIX
-------------------------------------------------------------------------------
Construct             | Hoisted? | Initial Value in Memory | Usable Before Line?
-------------------------------------------------------------------------------
Function Declaration  | Yes      | Full function reference | Yes
var                   | Yes      | undefined               | Yes (returns undefined)
let / const           | Yes      | Uninitialized (TDZ*)    | No (ReferenceError)
class                 | Yes      | Uninitialized (TDZ*)    | No (ReferenceError)
Function Expression   | Depends  | Follows var/let/const   | No (TypeError / RefError)
Arrow Function        | Depends  | Follows var/let/const   | No (TypeError / RefError)
-------------------------------------------------------------------------------
*TDZ = Temporal Dead Zone (from start of block until declaration line executes)
*/

// ============================================================================
// 1. FUNCTION DECLARATIONS (FULLY HOISTED)
// ============================================================================
// Can be called before the line where they are defined:
console.log("1. Function declaration:", greet("Ada")); // "Hello, Ada!"

function greet(name) {
  return `Hello, ${name}!`;
}

// ============================================================================
// 2. `var` HOISTING (HOISTED AS `undefined`)
// ============================================================================
// What you write:
console.log("2. var before assignment:", city); // undefined (NOT ReferenceError)
var city = "Lahore";
console.log("2. var after assignment:", city);  // "Lahore"

/*
How JS interprets the block above behind the scenes:
  var city;                // Declaration hoisted to top, initialized as undefined
  console.log(city);       // undefined
  city = "Lahore";         // Assignment stays in original position
  console.log(city);       // "Lahore"
*/

// ============================================================================
// 3. `let` AND `const` HOISTING (TEMPORAL DEAD ZONE)
// ============================================================================
// `let` and `const` ARE hoisted, which is why inner declarations shadow outer
// ones, but accessing them before their declaration throws a ReferenceError.

const language = "Outer JS";

function tdzDemo() {
  // Entering TDZ for inner `language` here:
  try {
    // Uncommenting the line below throws ReferenceError (does NOT log "Outer JS"!):
    // console.log(language);
    throw new ReferenceError("Cannot access 'language' before initialization");
  } catch (err) {
    console.log("3. TDZ caught:", err.message);
  }

  // TDZ ends when execution reaches the declaration:
  const language = "Inner JS";
  console.log("3. After TDZ:", language); // "Inner JS"
}
tdzDemo();

// ============================================================================
// 4. FUNCTION EXPRESSIONS & ARROW FUNCTIONS
// ============================================================================
// They behave strictly according to the keyword (`var`, `let`, `const`) used.

// Case A: Declared with `var` -> variable is `undefined`, calling it throws TypeError
try {
  console.log("4a. var arrow function value:", sayHiVar); // undefined
  // sayHiVar(); // Uncommenting throws TypeError: sayHiVar is not a function
} catch (err) {
  console.error(err.message);
}
var sayHiVar = () => "Hi!";

// Case B: Declared with `const` / `let` -> stays in TDZ, throws ReferenceError
try {
  // sayHiConst(); // Uncommenting throws ReferenceError: Cannot access 'sayHiConst' before initialization
} catch (err) {
  console.error(err.message);
}
const sayHiConst = () => "Hi!";

// ============================================================================
// 5. CLASS DECLARATIONS (HOISTED IN TDZ)
// ============================================================================
// Like `let` and `const`, classes are hoisted into the Temporal Dead Zone.
try {
  // const p = new Person("Grace"); // Uncommenting throws ReferenceError
} catch (err) {
  console.error(err.message);
}

class Person {
  constructor(name) {
    this.name = name;
  }
}
const p = new Person("Grace");
console.log("5. Class instance after declaration:", p.name); // "Grace"

// ============================================================================
// 6. HOISTING PRECEDENCE (FUNCTION DECLARATION VS. `var`)
// ============================================================================
// Function declarations take precedence over `var` declarations during hoisting,
// unless the `var` has an explicit assignment that overwrites it at runtime.

console.log("6. Type before assignment:", typeof checkPrecedence); // "function"

var checkPrecedence = "Now a string";
function checkPrecedence() {
  return "I am a function";
}

console.log("6. Type after assignment:", typeof checkPrecedence);  // "string"

/*
===============================================================================
KEY TAKEAWAYS TO AVOID HOISTING BUGS:
1. Always declare variables (`const` / `let`) at the top of their scope.
2. Never rely on `var` hoisting behavior.
3. Define helper functions before calling them for cleaner, predictable reading.
===============================================================================
*/