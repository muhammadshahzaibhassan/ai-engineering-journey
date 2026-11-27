/*
===============================================================================
JAVASCRIPT VARIABLES (let, var) VS. CONSTANTS (const)
===============================================================================

1. OVERVIEW
- Variables (`let`, `var`): Store values that can be reassigned later.
- Constants (`const`): Create a read-only reference that cannot be reassigned
  after initialization.

2. KEY DIFFERENCES
-------------------------------------------------------------------------------
Feature         | const (Constant)       | let (Variable)         | var (Legacy)
-------------------------------------------------------------------------------
Reassignment    | Not allowed            | Allowed                | Allowed
Redeclaration   | Not allowed            | Not allowed            | Allowed
Initialization  | Required at creation   | Optional (undefined)   | Optional
Scope           | Block-scoped { ... }   | Block-scoped { ... }   | Function-scoped
Hoisting        | Temporal Dead Zone     | Temporal Dead Zone     | undefined
-------------------------------------------------------------------------------
*/

// ============================================================================
// 1. REASSIGNMENT
// ============================================================================
let score = 10;
score = 20; // Valid
console.log("Updated score:", score); // 20

const MAX_SCORE = 100;
try {
  // MAX_SCORE = 200; // Uncommenting throws TypeError: Assignment to constant variable
} catch (error) {
  console.error(error.message);
}

// ============================================================================
// 2. INITIALIZATION & REDECLARATION
// ============================================================================
let userName; // Valid: defaults to undefined
console.log("Uninitialized let:", userName);

// const API_KEY; // SyntaxError if uncommented: Missing initializer in const declaration

var count = 1;
var count = 2; // Valid with var (can cause accidental overwrites)

let item = 1;
// let item = 2; // SyntaxError if uncommented: Identifier 'item' has already been declared

// ============================================================================
// 3. BLOCK SCOPE VS. FUNCTION SCOPE
// ============================================================================
if (true) {
  let blockVar = "inside block";
  const blockConst = "also inside block";
  var legacyVar = "leaks outside block";

  console.log(blockVar, "|", blockConst);
}

// console.log(blockVar);   // ReferenceError if uncommented
// console.log(blockConst); // ReferenceError if uncommented
console.log("var outside block:", legacyVar); // Accessible outside the if-block

// ============================================================================
// 4. OBJECTS AND ARRAYS WITH CONST (MUTATION VS. REASSIGNMENT)
// ============================================================================
// `const` locks the variable binding, NOT the contents inside objects or arrays.
const user = { name: "Ada", role: "Admin" };

// Mutating a property is allowed:
user.role = "Editor";
console.log("Mutated const object:", user); // { name: "Ada", role: "Editor" }

// Reassigning the entire object is blocked:
// user = { name: "Grace" }; // TypeError if uncommented

// To prevent property mutation as well, use Object.freeze():
const frozenUser = Object.freeze({ name: "Grace", role: "Admin" });
frozenUser.role = "Guest"; // Silently ignored in non-strict mode (TypeError in strict mode)
console.log("Frozen object:", frozenUser); // { name: "Grace", role: "Admin" }

/*
===============================================================================
BEST PRACTICE SUMMARY:
- Default to `const` for all declarations.
- Use `let` only when a variable needs to be reassigned (e.g., loop counters).
- Avoid `var` in modern JavaScript.
===============================================================================
*/