//block of code
// scope of var and let
// var - global level/function level scope
// let - block level scope
// const - block level scope and cannot be reassigned

// VAR - Function/Global scope
if (true) {
    var x = 10;
}
console.log(x); // 10 - accessible outside block

function testVar() {
    var y = 20;
    console.log(y); // 20
}
testVar();
// console.log(y); // Error - not accessible outside function

// LET - Block scope
if (true) {
    let a = 30;
    console.log(a); // 30
}
// console.log(a); // Error - not accessible outside block

for (let i = 0; i < 3; i++) {
    console.log(i); // 0, 1, 2
}
// console.log(i); // Error - i not accessible outside loop

// CONST - Block scope, cannot be reassigned
const PI = 3.14;
console.log(PI); // 3.14
// PI = 3.15; // Error - cannot reassign const

const person = { name: "John" };
person.name = "Jane"; // OK - can modify object properties
console.log(person.name); // Jane
// person = { name: "Bob" }; // Error - cannot reassign const variable


function add(a, b) {
  return a + b;
}

let sum= add(2, 3);
console.log(sum); // Output: 5

// Anonymous function assigned to a variable
let multiply = function(x,y){
    return x * y;
}
console.log(multiply(4,5)); // Output: 20

// Arrow function       
let divide = (m,n) => {
    return m / n;
}
console.log(divide(10,2)); // Output: 5

// Concise arrow function
let sumOfNumbers = (c,d) => c + d;
console.log(sumOfNumbers(7,8)); // Output: 15