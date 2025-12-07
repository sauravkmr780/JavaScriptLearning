// ===== INHERITANCE IN JAVASCRIPT =====
// Inheritance allows a class to inherit properties and methods from another class
// Benefits: Code reusability, establishing parent-child relationships

// Import the Person class from basics7.js (parent class)
const Person = require('./basics7.js');

// ===== CHILD CLASS (SUBCLASS) =====
// 'extends' keyword creates a child class that inherits from parent class
class Employee extends Person {
    
    // Constructor for Employee class
    constructor(firstName, lastName){
        // super() calls the parent class constructor - MUST be called before using 'this'
        super(firstName, lastName); // Passes firstName and lastName to Person constructor
    }
    
    // Method overriding: Employee has its own location method
    // This overrides the location getter from the Person class
    get location(){
        return "USA"  // Employee location is USA instead of Canada
    }
}

// ===== TESTING INHERITANCE =====
console.log("=== Employee Class Inheritance Test ===");

// Create new Employee instance
let emp = new Employee("David", "Brown");

// Inherited property from Person class
console.log(emp.age);        // Output: 30 (inherited from Person)

// Overridden method - uses Employee's version, not Person's
console.log(emp.location);   // Output: USA (overridden in Employee)

// Inherited properties from constructor
console.log(emp.firstName);  // Output: David
console.log(emp.lastName);   // Output: Brown