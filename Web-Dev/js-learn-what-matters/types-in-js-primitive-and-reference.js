 /*
===============================================================================
JAVASCRIPT DATA TYPES: PRIMITIVE VS. REFERENCE TYPES
===============================================================================

1. OVERVIEW
- Primitive Types (7 total): Stored directly on the Stack, immutable, and
  copied/compared by VALUE.
  1. string
  2. number
  3. bigint
  4. boolean
  5. undefined
  6. symbol
  7. null

- Reference Types (Objects): Stored on the Heap (with a pointer on the Stack),
  mutable, and copied/compared by REFERENCE (memory address).
  Examples: Object, Array, Function, Date, RegExp, Map, Set.

2. COMPARISON MATRIX
-------------------------------------------------------------------------------
Feature         | Primitive Types              | Reference Types
-------------------------------------------------------------------------------
Memory Storage  | Stack                        | Heap (pointer on Stack)
Mutability      | Immutable                    | Mutable
Copy Behavior   | Copies the actual value      | Copies the memory reference
Comparison (===)| Compares values              | Compares memory addresses
Default Check   | typeof x                     | typeof x === "object" / Array.isArray()
-------------------------------------------------------------------------------
*/

// ============================================================================
// 1. ALL 7 PRIMITIVE TYPES & `typeof` QUIRKS
// ============================================================================
const str = "Hello JS";             // "string"
const num = 42;                     // "number" (covers integers, floats, NaN, Infinity)
const big = 9007199254740991n;      // "bigint"
const bool = true;                  // "boolean"
let notAssigned;                    // "undefined"
const uniqueId = Symbol("id");      // "symbol"
const emptyValue = null;            // "object" <-- Famous historical JS bug!

console.log("1. Primitive typeof checks:");
console.log({
  str: typeof str,                  // "string"
  num: typeof num,                  // "number"
  nan: typeof NaN,                  // "number" (Not-a-Number is still type number)
  big: typeof big,                  // "bigint"
  bool: typeof bool,                // "boolean"
  notAssigned: typeof notAssigned,  // "undefined"
  uniqueId: typeof uniqueId,        // "symbol"
  emptyValue: typeof emptyValue     // "object" (use `emptyValue === null` to check null)
});

// ============================================================================
// 2. IMMUTABILITY OF PRIMITIVES
// ============================================================================
// Methods on primitives return a NEW value; they never alter the original.
let greeting = "hello";
greeting.toUpperCase(); // Returns "HELLO", but `greeting` is unchanged
console.log("2. Unchanged primitive:", greeting); // "hello"

greeting = greeting.toUpperCase(); // Must reassign to store the new string
console.log("2. Reassigned primitive:", greeting); // "HELLO"

// ============================================================================
// 3. COMMON REFERENCE TYPES & TYPE CHECKING
// ============================================================================
const person = { name: "Ada", age: 36 };
const scores = [95, 88, 72];
const sayHello = function () { return "Hi"; };
const today = new Date();
const uniqueSet = new Set([1, 2, 3]);

console.log("3. Reference typeof checks:");
console.log({
  person: typeof person,            // "object"
  scores: typeof scores,            // "object" (Arrays are objects in JS!)
  isArray: Array.isArray(scores),   // true (Proper way to check for an Array)
  sayHello: typeof sayHello,        // "function" (Callable object)
  today: typeof today,              // "object"
  isDate: today instanceof Date,    // true
  uniqueSet: typeof uniqueSet       // "object"
});

// ============================================================================
// 4. COPY BY VALUE (PRIMITIVE) VS. COPY BY REFERENCE (OBJECT)
// ============================================================================
// A. Primitive: Independent copy
let a = 10;
let b = a; // Copies the value 10 into `b`
b = 99;
console.log("4a. Primitives after copy:", { a, b }); // { a: 10, b: 99 }

// B. Reference: Shared pointer to the same object in memory
const originalUser = { name: "Grace", role: "Admin" };
const copiedUser = originalUser; // Copies the memory address, NOT the object

copiedUser.role = "Guest"; // Mutating via `copiedUser` affects `originalUser`!
console.log("4b. Reference after mutation:", {
  originalUser, // { name: "Grace", role: "Guest" }
  copiedUser    // { name: "Grace", role: "Guest" }
});

// ============================================================================
// 5. EQUALITY COMPARISON (`===`)
// ============================================================================
// Primitives compare by value:
console.log("5a. Primitive equality:", 100 === 100);       // true
console.log("5a. String equality:", "js" === "js");        // true

// Reference types compare by memory address, even if contents match:
const obj1 = { id: 1 };
const obj2 = { id: 1 };
const obj3 = obj1;

console.log("5b. Two separate objects:", obj1 === obj2);   // false (different addresses)
console.log("5b. Same object reference:", obj1 === obj3);  // true (same address)

// ============================================================================
// 6. FUNCTION ARGUMENTS: PASSING PRIMITIVES VS. REFERENCES
// ============================================================================
function modifyData(primitiveArg, referenceArg) {
  primitiveArg = 500;              // Only changes local parameter
  referenceArg.status = "Updated"; // Mutates the original object in Heap
}

let count = 10;
const task = { title: "Deploy", status: "Pending" };

modifyData(count, task);
console.log("6. After function call:", { count, task });
// count -> 10 (unchanged)
// task  -> { title: "Deploy", status: "Updated" } (mutated)

// ============================================================================
// 7. HOW TO SAFELY CLONE REFERENCE TYPES (SHALLOW VS. DEEP COPY)
// ============================================================================
const nestedOriginal = {
  user: "Ali",
  skills: ["JS", "Node"]
};

// Shallow copy (copies top-level properties; nested objects/arrays still share reference):
const shallowCopy = { ...nestedOriginal };

// Deep copy (creates completely independent clone at all levels):
const deepCopy = structuredClone(nestedOriginal);

deepCopy.skills.push("React");
console.log("7. Original skills after deepCopy push:", nestedOriginal.skills); // ["JS", "Node"]
console.log("7. Deep copy skills:", deepCopy.skills);                         // ["JS", "Node", "React"]

/*
===============================================================================
KEY TAKEAWAYS:
1. Primitives are immutable and copied by value; changing a copy never affects
   the original.
2. Objects, Arrays, and Functions are reference types; assigning one variable
   to another shares the exact same underlying object.
3. Use `Array.isArray(x)` to detect arrays, and `x === null` to detect null.
4. Use `structuredClone(obj)` when you need a true deep copy without shared
   nested references.
===============================================================================
*/