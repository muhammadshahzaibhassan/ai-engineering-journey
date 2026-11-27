/*
===============================================================================
JAVASCRIPT DECLARATIONS: var vs. let vs. const
===============================================================================

COMPARISON MATRIX
-------------------------------------------------------------------------------
Feature         | var                  | let                  | const
-------------------------------------------------------------------------------
Scope           | Function-scoped      | Block-scoped         | Block-scoped
Hoisting        | Yes (as undefined)   | Yes (in TDZ*)        | Yes (in TDZ*)
Reassignment    | Allowed              | Allowed              | Not allowed
Redeclaration   | Allowed              | Not allowed          | Not allowed
Global Property | Attaches to window   | Does NOT attach      | Does NOT attach
Initial Value   | Optional (undefined) | Optional (undefined) | Required
-------------------------------------------------------------------------------
*TDZ = Temporal Dead Zone (accessing before declaration throws ReferenceError)
*/

// ============================================================================
// 1. SCOPE: FUNCTION-SCOPED (var) VS. BLOCK-SCOPED (let, const)
// ============================================================================
function scopeDemo() {
  if (true) {
    var functionScoped = "I escape if-blocks and for-loops";
    let blockScopedLet = "I stay inside { }";
    const blockScopedConst = "I also stay inside { }";

    console.log("Inside block:", blockScopedLet, "|", blockScopedConst);
  }

  console.log("Outside if-block:", functionScoped); // Works!

  // Uncommenting either line below throws ReferenceError:
  // console.log(blockScopedLet);
  // console.log(blockScopedConst);
}
scopeDemo();

// Outside the function, even `var` is inaccessible:
// console.log(functionScoped); // ReferenceError

// ============================================================================
// 2. HOISTING & TEMPORAL DEAD ZONE (TDZ)
// ============================================================================
// `var` is hoisted and initialized with `undefined`
console.log("Hoisted var before declaration:", hoistedVar); // undefined
var hoistedVar = "Now initialized";

// `let` and `const` are hoisted, but stay in the Temporal Dead Zone until declared
try {
  // Uncommenting throws ReferenceError: Cannot access 'hoistedLet' before initialization
  // console.log(hoistedLet);
} catch (error) {
  console.error(error.message);
}
let hoistedLet = "Initialized after TDZ";
const hoistedConst = "Also initialized after TDZ";

// ============================================================================
// 3. REDECLARATION IN THE SAME SCOPE
// ============================================================================
var user = "Alice";
var user = "Bob"; // Allowed with `var` (silent overwrite)
console.log("Redeclared var:", user); // "Bob"

let age = 25;
// let age = 30; // SyntaxError: Identifier 'age' has already been declared

const country = "Pakistan";
// const country = "Japan"; // SyntaxError: Identifier 'country' has already been declared

// Note: Shadowing in an inner block IS allowed for `let` and `const`:
{
  let age = 30; // Valid (separate block scope)
  const country = "Japan"; // Valid (separate block scope)
  console.log("Inner block shadowed values:", age, country);
}

// ============================================================================
// 4. REASSIGNMENT & MUTABILITY
// ============================================================================
var v = 1;
v = 2; // Valid

let l = 1;
l = 2; // Valid

const c = 1;
// c = 2; // TypeError: Assignment to constant variable

// `const` prevents binding reassignment, NOT internal object/array mutation:
const settings = { theme: "dark" };
settings.theme = "light"; // Valid: mutating property
// settings = { theme: "blue" }; // TypeError: reassigning variable

// ============================================================================
// 5. LOOPS & CLOSURES (CLASSIC `var` GOTCHA)
// ============================================================================
// With `var`, all callbacks share the SAME single variable binding:
for (var i = 0; i < 3; i++) {
  setTimeout(() => {
    console.log("var loop i:", i); // Logs: 3, 3, 3
  }, 10);
}

// With `let`, each iteration gets a FRESH block-scoped binding:
for (let j = 0; j < 3; j++) {
  setTimeout(() => {
    console.log("let loop j:", j); // Logs: 0, 1, 2
  }, 20);
}

// `const` can be used in `for...of` and `for...in` loops (new binding per iteration):
const colors = ["red", "green", "blue"];
for (const color of colors) {
  console.log("for...of const:", color);
}

// ============================================================================
// 6. GLOBAL OBJECT BEHAVIOR (Browser `window` / Node `globalThis`)
// ============================================================================
var globalVar = "Attached to window in browsers";
let globalLet = "Not attached to window";
const globalConst = "Not attached to window";

if (typeof window !== "undefined") {
  console.log("window.globalVar:", window.globalVar);     // "Attached to window in browsers"
  console.log("window.globalLet:", window.globalLet);     // undefined
  console.log("window.globalConst:", window.globalConst); // undefined
}

/*
===============================================================================
WHEN TO USE WHICH:
1. `const` -> Default choice for everything (variables, objects, arrays, functions).
2. `let`   -> Use only when a value must be reassigned (counters, accumulators, flags).
3. `var`   -> Avoid in modern JS; only seen in legacy ES5 codebases.
===============================================================================
*/