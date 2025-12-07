// ===== CLASS DEFINITION =====
// Classes are blueprints for creating objects with predefined properties and methods

class Person {
    age = 30;  // Class property with default value
    
    // Getter method - accessed like a property, not a function
    get location(){
        return "Canada"
    }
    
    // Constructor method - called automatically when creating a new instance
    // Used to initialize instance properties (unique to each object)
    constructor(firstName, lastName){
        this.firstName = firstName;  // Instance property
        this.lastName = lastName;    // Instance property
    }
    fullName(){
        return this.firstName + " " + this.lastName;
    }
}

// Export the class so it can be imported in other files
module.exports = Person;

// ===== TESTING THE CLASS (executed only when this file runs directly) =====
// Note: This code runs when basics7.js is required by basics6.js
let p = new Person("John", "Doe")
console.log(p.age)        // Output: 30
console.log(p.location)   // Output: Canada
console.log(p.firstName)  // Output: John
console.log(p.fullName()) // Output: John Doe