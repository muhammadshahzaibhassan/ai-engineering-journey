/*
===============================================================================
JAVASCRIPT OBJECTS: PROPERTIES (PROPS) VS. METHODS
===============================================================================

1. CORE DEFINITIONS
- Object: A collection of key-value pairs used to group related data and
  behavior into a single entity.
- Property (Prop): A key-value pair on an object that holds DATA (a primitive,
  an array, or another nested object). Describes "what an object HAS".
- Method: A property whose value is a FUNCTION. Defines behavior or actions
  the object can perform. Describes "what an object DOES".

2. COMPARISON MATRIX
-------------------------------------------------------------------------------
Feature         | Property (Prop)               | Method
-------------------------------------------------------------------------------
Value Type      | Data (string, number, obj...) | Function
Purpose         | Stores state / attributes     | Performs actions / logic
Invocation      | Accessed directly (obj.prop)  | Called with () (obj.method())
`this` Context  | Not applicable                | Refers to the calling object*
-------------------------------------------------------------------------------
*When defined as a regular function/shorthand (NOT an arrow function).
*/

// ============================================================================
// 1. DEFINING PROPERTIES AND METHODS (OBJECT LITERAL)
// ============================================================================
const laptop = {
  // Properties (Data)
  brand: "Apple",
  model: "MacBook Pro",
  ramGB: 16,
  isPoweredOn: false,
  ports: ["Thunderbolt", "HDMI", "MagSafe"],

  // Method (Classic function syntax)
  powerOn: function () {
    this.isPoweredOn = true;
    return `${this.brand} ${this.model} is now ON.`;
  },

  // Method (Modern ES6+ shorthand syntax — preferred)
  getSpecs() {
    return `${this.brand} ${this.model} (${this.ramGB}GB RAM)`;
  }
};

console.log("1. Property access:", laptop.brand);        // "Apple"
console.log("1. Method call:", laptop.powerOn());        // "Apple MacBook Pro is now ON."
console.log("1. Shorthand method:", laptop.getSpecs());  // "Apple MacBook Pro (16GB RAM)"

// ============================================================================
// 2. ACCESSING PROPERTIES: DOT NOTATION VS. BRACKET NOTATION
// ============================================================================
const user = {
  firstName: "Ada",
  "user-role": "Admin", // Keys with hyphens or spaces require quotes
  101: "Room Number"
};

// A. Dot Notation (Cleanest; use for valid identifier names known ahead of time)
console.log("2a. Dot notation:", user.firstName); // "Ada"

// B. Bracket Notation (Required for dynamic keys, spaces, hyphens, or numbers)
const dynamicKey = "firstName";
console.log("2b. Bracket dynamic key:", user[dynamicKey]);  // "Ada"
console.log("2b. Bracket hyphenated:", user["user-role"]);  // "Admin"
console.log("2b. Bracket numeric key:", user[101]);         // "Room Number"

// ============================================================================
// 3. ADDING, UPDATING, AND DELETING PROPERTIES & METHODS
// ============================================================================
const car = {
  make: "Toyota",
  year: 2022
};

// Add a new property
car.color = "Silver";

// Update an existing property
car.year = 2025;

// Add a new method dynamically
car.honk = function () {
  return `${this.make} says: Beep!`;
};

// Delete a property
delete car.color;

console.log("3. Modified car object:", car);
console.log("3. Dynamic method call:", car.honk()); // "Toyota says: Beep!"

// ============================================================================
// 4. THE `this` KEYWORD IN METHODS (REGULAR VS. ARROW FUNCTION GOTCHA)
// ============================================================================
const counter = {
  count: 0,

  // Regular / shorthand method: `this` points to `counter`
  increment() {
    this.count += 1;
    return this.count;
  },

  // Arrow function method: `this` is inherited from outer lexical scope (NOT `counter`)
  badIncrement: () => {
    // In browsers `this` is `window`; in Node modules `this` is `{}`.
    // `this.count` is `undefined`, so `undefined + 1` becomes `NaN`!
    return this.count + 1;
  }
};

console.log("4a. Regular method `this`:", counter.increment());    // 1
console.log("4b. Arrow method `this`:", counter.badIncrement());   // NaN

// ============================================================================
// 5. GETTERS AND SETTERS (COMPUTED PROPERTIES)
// ============================================================================
// Look like properties when accessed/assigned, but run method logic behind the scenes.
const rectangle = {
  width: 10,
  height: 5,

  // Getter: accessed WITHOUT parentheses (`rectangle.area`)
  get area() {
    return this.width * this.height;
  },

  // Setter: triggered on assignment (`rectangle.dimensions = ...`)
  set dimensions({ w, h }) {
    if (w > 0 && h > 0) {
      this.width = w;
      this.height = h;
    }
  }
};

console.log("5a. Getter property:", rectangle.area); // 50
rectangle.dimensions = { w: 20, h: 4 };
console.log("5b. Updated getter:", rectangle.area);  // 80

// ============================================================================
// 6. SAFE PROPERTY ACCESS & CHECKING EXISTENCE
// ============================================================================
const profile = {
  username: "coder_pk",
  social: {
    github: "github.com/coder_pk"
  }
};

// Check if a property exists directly on the object:
console.log("6a. Has username:", Object.hasOwn(profile, "username")); // true
console.log("6a. Has email:", Object.hasOwn(profile, "email"));       // false

// Optional Chaining (`?.`) prevents crashes when nested properties are missing:
console.log("6b. Existing nested:", profile.social?.github);   // "github.com/coder_pk"
console.log("6b. Missing nested:", profile.address?.city);     // undefined (no TypeError!)

// ============================================================================
// 7. INSPECTING OBJECT PROPERTIES & METHODS
// ============================================================================
const product = {
  id: 1,
  title: "Monitor",
  price: 300,
  applyDiscount(percent) {
    return this.price - (this.price * percent) / 100;
  }
};

console.log("7a. All keys:", Object.keys(product));       // ["id", "title", "price", "applyDiscount"]
console.log("7b. All values:", Object.values(product));   // [1, "Monitor", 300, [Function: applyDiscount]]
console.log("7c. Key-Value pairs:", Object.entries(product));

// Filter only methods vs. only data properties:
const methodNames = Object.keys(product).filter(key => typeof product[key] === "function");
const propNames = Object.keys(product).filter(key => typeof product[key] !== "function");

console.log("7d. Methods only:", methodNames);            // ["applyDiscount"]
console.log("7e. Data props only:", propNames);           // ["id", "title", "price"]

/*
===============================================================================
KEY TAKEAWAYS:
1. Properties store data/state (`obj.prop`), while methods are functions stored
   on an object that perform actions (`obj.method()`).
2. Always define object methods using ES6 shorthand (`methodName() { ... }`)
   rather than arrow functions so `this` properly binds to the object.
3. Use dot notation (`obj.key`) for known static keys, bracket notation
   (`obj[key]`) for dynamic keys, and optional chaining (`obj?.nested?.key`)
   when accessing deeply nested properties safely.
===============================================================================
*/