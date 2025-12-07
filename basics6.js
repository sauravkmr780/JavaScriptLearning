// ===== OBJECTS IN JAVASCRIPT =====
// Object: Collection of key-value pairs (properties)
// Syntax: { key: value, key: value }

let person = {
    name: "Alice",    // Property: name
    age: 30,          // Property: age
    city: "New York"  // Property: city
};

// ===== ACCESSING OBJECT PROPERTIES =====

// Method 1: Dot notation (most common)
console.log(person.name); // Output: Alice

// Method 2: Bracket notation (useful for dynamic keys or keys with spaces)
console.log(person['age']); // Output: 30
console.log(person['city']); // Output: New York

// ===== MODIFYING OBJECTS =====

// Modify existing property
person.age = 31;
console.log(person.age); // Output: 31

// Add new property
person.country = "USA";
console.log(person.country); // Output: USA
console.log(person); // Output: { name: 'Alice', age: 31, city: 'New York', country: 'USA' }

// ===== OBJECT UTILITY METHODS =====

// Object.keys(): Returns array of all property names (keys)
console.log(Object.keys(person)); // Output: [ 'name', 'age', 'city', 'country' ]

// Object.values(): Returns array of all property values
console.log(Object.values(person)); // Output: [ 'Alice', 31, 'New York', 'USA' ]

// ===== DELETING PROPERTIES =====

// delete operator: Remove property from object
delete person.city;
console.log(person);
// Output: { name: 'Alice', age: 31, country: 'USA' }

// ===== LOOPING THROUGH OBJECTS =====

// Method 1: Using Object.keys() with traditional for loop
// Get keys array and access values by index
for (let i = 0; i < Object.keys(person).length; i++){
    console.log(person[Object.keys(person)[i]]); // Access value using key
} 

// Method 2: Using for...in loop (recommended for objects)
// Directly iterates over object keys
for (let key in person){
    console.log(person[key]); // Access value using key variable
}
// Output: Alice, 31, USA 


// Use of this command 
let family = {
    Firstname: "Alice",    // Property: name
    lastName : "Smith",
    age: 30,          // Property: age
    city: "New York" , // Property: city
    fullName: function(){
        return this.Firstname + " " + this.lastName;
    }
};

// Accessing fullName method
console.log(family.fullName()); // Output: Alice Smith

// ===== IMPORTING CLASSES FROM OTHER FILES =====
// require(): Import a class or module from another file (CommonJS syntax)
const Person = require('./basics7.js');

// Create a new instance of the Person class
let person1 = new Person("Emma", "Johnson");
console.log(person1.age);       // Output: 30 (default value from class)
console.log(person1.firstName); // Output: Emma
console.log(person1.lastName);  // Output: Johnson