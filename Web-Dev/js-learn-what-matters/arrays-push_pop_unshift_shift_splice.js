/*
===============================================================================
JAVASCRIPT ARRAY METHODS: push, pop, shift, unshift, AND splice
===============================================================================

1. OVERVIEW
- All five methods (`push`, `pop`, `shift`, `unshift`, `splice`) are MUTATING
  methods — they modify the original array in place rather than returning a
  new copy.
- Remember: Because arrays are reference types, `const arr = [...]` still
  allows calling these mutating methods (you just cannot reassign `arr = ...`).

2. COMPARISON MATRIX
-------------------------------------------------------------------------------
Method      | Position      | Action               | Return Value          | Speed
-------------------------------------------------------------------------------
push()      | End           | Add 1+ elements      | New array `.length`   | O(1) Fast
pop()       | End           | Remove last element  | Removed element       | O(1) Fast
unshift()   | Beginning     | Add 1+ elements      | New array `.length`   | O(n) Slower
shift()     | Beginning     | Remove first element | Removed element       | O(n) Slower
splice()    | Any index     | Remove/Replace/Add   | Array of removed items| O(n)
-------------------------------------------------------------------------------
*/

// ============================================================================
// 1. `push()` — ADD ELEMENTS TO THE END
// ============================================================================
// Syntax: array.push(item1, item2, ..., itemN)
// Mutates original array and returns the NEW length of the array.

const fruits = ["Apple", "Banana"];
const newLengthAfterPush = fruits.push("Mango", "Orange");

console.log("1. After push:", fruits);               // ["Apple", "Banana", "Mango", "Orange"]
console.log("   Returned length:", newLengthAfterPush); // 4

// ============================================================================
// 2. `pop()` — REMOVE THE LAST ELEMENT
// ============================================================================
// Syntax: array.pop()
// Mutates original array and returns the REMOVED element (or `undefined` if empty).

const lastFruit = fruits.pop();

console.log("2. After pop:", fruits);                // ["Apple", "Banana", "Mango"]
console.log("   Removed item:", lastFruit);          // "Orange"

// Calling pop() on an empty array safely returns `undefined`:
const emptyArr = [];
console.log("   pop() on empty:", emptyArr.pop());   // undefined

// ============================================================================
// 3. `unshift()` — ADD ELEMENTS TO THE BEGINNING
// ============================================================================
// Syntax: array.unshift(item1, item2, ..., itemN)
// Shifts all existing indices right, mutates array, and returns the NEW length.

const queue = ["User2", "User3"];
const newLengthAfterUnshift = queue.unshift("VIP_User0", "User1");

console.log("3. After unshift:", queue);             // ["VIP_User0", "User1", "User2", "User3"]
console.log("   Returned length:", newLengthAfterUnshift); // 4

// ============================================================================
// 4. `shift()` — REMOVE THE FIRST ELEMENT
// ============================================================================
// Syntax: array.shift()
// Removes index 0, shifts remaining indices left, and returns the REMOVED element.

const servedUser = queue.shift();

console.log("4. After shift:", queue);               // ["User1", "User2", "User3"]
console.log("   Removed item:", servedUser);         // "VIP_User0"

// ============================================================================
// 5. `splice()` — ADD, REMOVE, OR REPLACE ANYWHERE IN THE ARRAY
// ============================================================================
// Syntax: array.splice(startIndex, deleteCount, item1, item2, ...)
// Always returns an ARRAY containing the deleted elements (empty [] if none).

// Case A: Remove elements only (deleteCount > 0, no new items)
const months = ["Jan", "Feb", "March", "April", "May"];
const removedMonths = months.splice(1, 2); // Start at index 1, delete 2 items

console.log("5a. After splice remove:", months);     // ["Jan", "April", "May"]
console.log("    Removed elements:", removedMonths); // ["Feb", "March"]

// Case B: Insert elements without deleting (deleteCount = 0)
const colors = ["Red", "Blue"];
const insertedResult = colors.splice(1, 0, "Green", "Yellow"); // Insert at index 1

console.log("5b. After splice insert:", colors);     // ["Red", "Green", "Yellow", "Blue"]
console.log("    Removed elements:", insertedResult);// [] (nothing deleted)

// Case C: Replace elements (deleteCount > 0 AND provide new items)
const tools = ["HTML", "CSS", "PHP", "Node"];
const replacedTools = tools.splice(2, 1, "JavaScript", "TypeScript"); // Replace "PHP"

console.log("5c. After splice replace:", tools);     // ["HTML", "CSS", "JavaScript", "TypeScript", "Node"]
console.log("    Replaced item:", replacedTools);    // ["PHP"]

// Case D: Using negative `startIndex` (counts backward from the end)
const numbers = [10, 20, 30, 40, 50];
const removedFromEnd = numbers.splice(-2, 1); // Start 2 from end (40), delete 1

console.log("5d. Negative index splice:", numbers);  // [10, 20, 30, 50]
console.log("    Removed item:", removedFromEnd);    // [40]

// ============================================================================
// 6. NON-MUTATING ALTERNATIVES: `slice()` AND `toSpliced()` (ES2023+)
// ============================================================================
// Do NOT confuse `splice()` (mutates) with `slice()` (copies a portion safely).

const original = ["A", "B", "C", "D"];

// `slice(start, end)` extracts a shallow copy without changing `original`:
const sliced = original.slice(1, 3);
console.log("6a. slice() copy:", sliced);            // ["B", "C"]
console.log("    Original intact:", original);       // ["A", "B", "C", "D"]

// `toSpliced()` works just like `splice()` but returns a NEW array instead of mutating:
const nonMutatedSpliced = original.toSpliced(1, 2, "X");
console.log("6b. toSpliced() new array:", nonMutatedSpliced); // ["A", "X", "D"]
console.log("    Original still intact:", original);          // ["A", "B", "C", "D"]

// ============================================================================
// 7. PRACTICAL DATA STRUCTURE PATTERNS
// ============================================================================
// Pattern A: STACK (LIFO — Last In, First Out) using `push` + `pop`
const browserHistory = [];
browserHistory.push("google.com");
browserHistory.push("github.com");
browserHistory.push("stackoverflow.com");
const backPage = browserHistory.pop(); // "stackoverflow.com"
console.log("7a. Stack pop (back button):", backPage, "| Remaining:", browserHistory);

// Pattern B: QUEUE (FIFO — First In, First Out) using `push` + `shift`
const printQueue = [];
printQueue.push("Document1.pdf");
printQueue.push("Invoice2.pdf");
const nextJob = printQueue.shift(); // "Document1.pdf"
console.log("7b. Queue shift (next print job):", nextJob, "| Remaining:", printQueue);

/*
===============================================================================
KEY TAKEAWAYS:
1. `push` / `pop` work at the END of the array and return the new length /
   removed item respectively.
2. `unshift` / `shift` work at the BEGINNING of the array and return the new
   length / removed item respectively.
3. `splice(start, deleteCount, ...items)` is the Swiss-army knife for adding,
   removing, or replacing at ANY index — and always returns an array of the
   deleted items.
4. All 5 methods mutate the original array in place; use `slice()` or
   `toSpliced()` when you must keep the original array unchanged.
===============================================================================
*/