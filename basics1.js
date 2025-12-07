// Basic console output
console.log('Hello World')

// Git tracking demonstration comments
//Adding a comment to test git changes
/*
Adding multiple lines of comments
to see how git tracks changes
over several lines.
*/

// ===== VARIABLE DECLARATIONS =====
// var: function-scoped, can be redeclared and reassigned
var a= 4
// const: block-scoped, cannot be reassigned
const b= 5
// let: block-scoped, cannot be redeclared but can be reassigned
let c= a + b

// ===== NUMBER TYPE =====
// Integer number
let d = 90
console.log(d)
console.log(typeof(d)) // Output: number

// Floating point number (JavaScript treats both as 'number' type)
let e = 90.5
console.log(e)
console.log(typeof(e)) // Output: number

// ===== STRING TYPE =====
let f = "John Doe"
console.log(f)
console.log(typeof(f)) // Output: string

// ===== ARRAY TYPE =====
// Arrays are objects in JavaScript
let g = [   1, 2, 3, 4, 5 ]
console.log(g)
console.log(typeof(g)) // Output: object

// ===== OBJECT TYPE =====
let h = { name: "Alice", age: 30 }
console.log(h)
console.log(typeof(h)) // Output: object

// ===== BOOLEAN TYPE =====
let i = true
console.log(i) // Output: true
console.log(typeof(i)) // Output: boolean
console.log(!i) // Output: false (logical NOT operator)
// ===== VARIABLE REDECLARATION =====
/*
let x= "Cow"
 let x = d + e // ERROR: let does not allow redeclaration
*/

// var allows redeclaration (not recommended practice)
var j= "Cow"
 var j = d + e // This works with var
console.log(j) // Output: 180.5
console.log(typeof(j)) // Output: number

// ===== VARIABLE REASSIGNMENT =====
// let allows reassignment (not redeclaration)
f= d+e // Reassigning f from "John Doe" to 180.5
console.log(f) // Output: 180.5
console.log(typeof(f)) // Output: number

let sk = 55
let pk = 65
const dk = 45
console.log(dk)
console.log(typeof(dk))

 dk =sk+pk
console.log(dk) // we can not reassign a value to constant variable