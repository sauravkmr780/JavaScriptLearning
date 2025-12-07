# 📚 JavaScript Learning Repository

A comprehensive collection of JavaScript fundamentals with practical examples and detailed explanations.

## 📋 Table of Contents

- [Overview](#overview)
- [File Structure](#file-structure)
- [Core Concepts](#core-concepts)
  - [Variables & Data Types](#variables--data-types)
  - [Operators](#operators)
  - [Control Flow](#control-flow)
  - [Arrays](#arrays)
  - [Strings](#strings)
  - [Objects](#objects)
  - [Functions](#functions)
  - [Classes & Inheritance](#classes--inheritance)
  - [Asynchronous JavaScript](#asynchronous-javascript)
- [Quick Reference](#quick-reference)
- [Running the Code](#running-the-code)

---

## 🎯 Overview

This repository contains well-commented JavaScript code examples covering fundamental to intermediate concepts. Each file focuses on specific topics with practical demonstrations and expected outputs.

## 📁 File Structure

| File | Topics Covered |
|------|---------------|
| **basics.js** | Variables (var, let, const), Data types, Type checking, Variable scoping basics |
| **basics2.js** | Conditional statements (if-else), Loops (while, do-while, for), Practical loop examples |
| **basics3.js** | Arrays creation & manipulation, Array methods, Higher-order functions, Sorting & reversing |
| **basics4.js** | Variable scope (var/let/const), Function types, Arrow functions |
| **basics5.js** | String methods, Type conversion, String manipulation |
| **basics6.js** | Objects, Object methods, Looping through objects, Module imports |
| **basics7.js** | Classes, Constructors, Getters, Module exports |
| **basics8.js** | Inheritance, Method overriding, super keyword |

---

## 🔑 Core Concepts

### Variables & Data Types

```javascript
var a = 4;        // Function-scoped, can be redeclared
let b = 5;        // Block-scoped, can be reassigned
const c = 10;     // Block-scoped, cannot be reassigned
```

**Data Types:**
- **Number**: `42`, `3.14`
- **String**: `"Hello World"`
- **Boolean**: `true`, `false`
- **Array**: `[1, 2, 3]`
- **Object**: `{name: "Alice", age: 30}`
- **Undefined**: Variable declared but not initialized
- **Null**: Intentionally empty value

#### Difference between `undefined` and `null`

```javascript
let a;
let b = null;

console.log(a); // undefined
console.log(b); // null
```

| Aspect | `undefined` | `null` |
|--------|-------------|--------|
| **Meaning** | Variable declared but not initialized | Intentionally set to "no value" |
| **Set by** | JavaScript automatically | Developer manually |
| **Type** | `undefined` | `object` (historical bug in JS) |
| **Use case** | Variable not yet assigned | Explicitly show emptiness |

**Key Difference:**
- `undefined` = **not initialized** (JavaScript does this)
- `null` = **intentionally empty** (you do this)

```javascript
typeof undefined;  // "undefined"
typeof null;       // "object"  (quirk in JavaScript)
```

---

### Operators

#### Comparison Operators

| Operator | Description | Example | Result |
|----------|-------------|---------|--------|
| `=` | Assignment | `let x = 5` | Assigns value |
| `==` | Loose equality (with type coercion) | `5 == "5"` | `true` |
| `===` | Strict equality (no type coercion) | `5 === "5"` | `false` |

#### Detailed: `==` vs `===`

**`==` (Double Equals) - Loose Equality**
- Compares values **after type conversion**
- JavaScript converts types to match before comparing
- Can lead to unexpected results

```javascript
2 == "2"        // true  (string "2" converted to number)
5 == "5"        // true
0 == false      // true  (false converts to 0)
null == undefined  // true
```

**`===` (Triple Equals) - Strict Equality**
- Compares **both value AND type**
- No type conversion happens
- More predictable and safer

```javascript
2 === "2"       // false (different types)
5 === "5"       // false (number vs string)
0 === false     // false (number vs boolean)
null === undefined  // false
5 === 5         // true  (same value and type)
```

#### Quick Comparison Table

| Operator | Type Conversion | Best Use |
|----------|----------------|----------|
| `==` | ✅ Yes (loose) | ❌ Avoid — confusing |
| `===` | ❌ No (strict) | ✅ Always prefer |

**✅ Best Practices:**
- **Always use `===`** (strict equality) in real projects
- **Avoid `==`** because it causes unexpected results
- Use `===` to prevent type coercion bugs

---

### Control Flow

#### When to Use What?

| Use Case | Best Option |
|----------|-------------|
| Many conditions | `if–else if–else` |
| One simple condition | ternary operator `? :` |

#### Loop Types

| Loop | Use Case |
|------|----------|
| `for` | Fixed number of iterations |
| `while` | Repeat until condition is false |
| `do...while` | Run at least once, then check condition |
| `for...of` | Loop through array/string values |
| `for...in` | Loop through object keys |
| `forEach()` | Clean array iteration |

**Difference: `while` vs `do...while`**
- `while`: Condition checked **before** execution
- `do...while`: Executes at least **once**, then checks condition

#### For Loop Example

```javascript
for(let k = 0; k < 5; k++){
    console.log('Value of k is --', k)
}
```

**Execution flow:**
1. `let k=0` - **Initialization**: Creates variable `k` (runs once)
2. `k<5` - **Condition**: Checked before each iteration
3. `k++` - **Increment**: Executes after each iteration

---

### Arrays

**JavaScript uses arrays, not "lists"**. Arrays are dynamic, zero-indexed collections.

```javascript
let arr = [1, 2, 3, 4];  // Recommended syntax
```

#### Array Methods

**Adding/Removing Elements:**

| Method | Action | Example |
|--------|--------|---------|
| `push(value)` | Add to **end** | `arr.push(5)` → `[1,2,3,4,5]` |
| `pop()` | Remove from **end** | `arr.pop()` → `[1,2,3,4]` |
| `unshift(value)` | Add to **beginning** | `arr.unshift(0)` → `[0,1,2,3,4]` |
| `shift()` | Remove from **beginning** | `arr.shift()` → `[1,2,3,4]` |

**💡 Performance Tip:** `push/pop` are faster than `unshift/shift`

#### slice() Method

```javascript
arr.slice(start, end)  // Extracts portion WITHOUT modifying original
```

**Key points:**
- Returns **new array**
- `start` is **inclusive**, `end` is **exclusive**
- Negative indices count from end: `-1` is last element

```javascript
let arr = [10, 20, 30, 40, 50];
arr.slice(1, 4);  // [20, 30, 40]
arr.slice(-2);    // [40, 50]
```

#### Higher-Order Array Methods

| Method | Returns | Use Case |
|--------|---------|----------|
| `map()` | New array | Transform each element |
| `filter()` | New array | Keep matching elements |
| `reduce()` | Single value | Sum, count, aggregate |

**Example:**
```javascript
let scores = [12, 14, 16, 19];
let result = scores
    .filter(score => score % 2 === 0)  // [12, 14, 16]
    .map(score => score * 3)            // [36, 42, 48]
    .reduce((sum, score) => sum + score, 0);  // 126
```

---

### Strings

Common string methods:

```javascript
let str = "Hello World";
str.length;              // 11
str.slice(0, 5);         // "Hello"
str.toUpperCase();       // "HELLO WORLD"
str.includes("World");   // true
str.split(" ");          // ["Hello", "World"]
```

**String to Number Conversion:**
```javascript
Number("42");      // 42
parseInt("42");    // 42
```

**Number to String Conversion:**
```javascript
(42).toString();   // "42"
```

---

### Objects

```javascript
let person = {
    name: "Alice",
    age: 30,
    city: "New York"
};

// Access properties
person.name;           // Dot notation
person['age'];         // Bracket notation

// Utility methods
Object.keys(person);   // ["name", "age", "city"]
Object.values(person); // ["Alice", 30, "New York"]

// Loop through object
for (let key in person) {
    console.log(key, person[key]);
}
```

---

### Functions

**Function Types:**

```javascript
// 1. Regular Function Declaration
function add(a, b) {
    return a + b;
}

// 2. Function Expression
let multiply = function(x, y) {
    return x * y;
}

// 3. Arrow Function
let divide = (m, n) => {
    return m / n;
}

// 4. Concise Arrow Function (implicit return)
let sum = (c, d) => c + d;
```

---

### Classes & Inheritance

**Class Definition:**
```javascript
class Person {
    age = 30;
    
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    
    get location() {
        return "Canada";
    }
}

module.exports = Person;
```

**Inheritance:**
```javascript
class Employee extends Person {
    constructor(firstName, lastName) {
        super(firstName, lastName);  // Call parent constructor
    }
    
    get location() {
        return "USA";  // Override parent method
    }
}
```

**Key Points:**
- `extends` creates child class
- `super()` calls parent constructor (required before using `this`)
- Child class can override parent methods
- **Constructor never returns a value** (handled automatically)

---

### Asynchronous JavaScript

#### Why Async?

**JavaScript is asynchronous** - code doesn't always execute line by line.

```javascript
console.log("Line 1");
console.log("Line 2");
setTimeout(() => {
    console.log("Line 3");
}, 2000);
console.log("Line 4");

// Output:
// Line 1
// Line 2
// Line 4
// Line 3  (after 2 seconds)
```

#### 1. Callback Functions

**Definition:** A function passed to another function to be executed later.

```javascript
function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function done() {
    console.log("Greeting completed");
}

greet("Saurav", done);

// Output:
// Hello Saurav
// Greeting completed
```

**Problems with Callbacks:**
- ❌ Callback hell (nested structure)
- ❌ Hard to maintain
- ❌ Messy error handling

#### 2. Promises

**Definition:** An object representing a value that will be available now, later, or never.

**Promise States:**
- `pending` → still waiting
- `fulfilled` (resolved) → success
- `rejected` → failed

```javascript
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Data fetched");
    }, 1000);
});

promise.then(result => console.log(result));
// Output: Data fetched
```

**Benefits of Promises:**
- ✅ Avoid callback hell
- ✅ `.then()` chain is readable
- ✅ `.catch()` handles errors cleanly
- ✅ Works with `async/await`

#### Callback vs Promise - Side by Side

**Callback Version:**
```javascript
function loginUser(callback) {
    setTimeout(() => {
        callback("User logged in");
    }, 1000);
}

loginUser(message => console.log(message));
```

**Promise Version:**
```javascript
function loginUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("User logged in");
        }, 1000);
    });
}

loginUser().then(message => console.log(message));
```

**🌟 Modern Approach:** Use Promises with `.then()` or `async/await` (popular in Cypress and Playwright UI automation tools)

---

## 🚀 Quick Reference

### Variable Scope

| Keyword | Scope | Redeclarable | Reassignable |
|---------|-------|--------------|--------------|
| `var` | Function/Global | ✅ Yes | ✅ Yes |
| `let` | Block | ❌ No | ✅ Yes |
| `const` | Block | ❌ No | ❌ No |

### Common Array Operations

```javascript
// Add/Remove
arr.push(item);      // Add to end
arr.pop();           // Remove from end
arr.unshift(item);   // Add to beginning
arr.shift();         // Remove from beginning

// Search
arr.indexOf(item);   // Find index
arr.includes(item);  // Check existence

// Extract
arr.slice(start, end);  // Copy portion

// Transform
arr.map(fn);         // Transform elements
arr.filter(fn);      // Select elements
arr.reduce(fn, init); // Aggregate to single value

// Sort
arr.sort();          // Sort (strings)
arr.sort((a,b) => a - b);  // Sort numbers ascending
arr.reverse();       // Reverse order
```

---

## ▶️ Running the Code

```bash
# Run individual files
node basics.js
node basics2.js
node basics3.js
# ... and so on

# Run with Node.js (ensure Node is installed)
node <filename>
```

---

## 📝 Notes

- All code files contain detailed inline comments
- Examples include expected outputs
- Best practices are highlighted throughout
- Code is organized progressively from basics to advanced topics

---

## 🎓 Learning Path

1. Start with **basics.js** for fundamentals
2. Progress through **basics2.js** to **basics5.js** for core concepts
3. Study **basics6.js** to **basics7.js** for objects and classes
4. Learn **basics8.js** for inheritance
5. Review async concepts in README for modern JavaScript

---

**Happy Learning! 🚀**


