// ===== ARRAY CREATION METHODS =====
// Method 1: Array constructor with size (creates empty slots)
let marks = Array(6)

// Method 2: Array constructor with elements
let marks1 = new Array(10, 20, 35, 47, 59, 65)

// Method 3: Array literal (most common and recommended)
let Marks = [10, 20, 35, 47, 59, 65]

// ===== ARRAY ACCESS AND TYPE =====
console.log(Marks[2]) // Access element at index 2: 35
console.log(typeof (Marks)) // Output: object (arrays are objects in JS)

// ===== ARRAY MODIFICATION =====
Marks[2] = 100 // Modify element at index 2
console.log(Marks[2]) // Output: 100
console.log(Marks.length) // Output: 6 (number of elements)
console.log(Marks) // Output: [10, 20, 100, 47, 59, 65]

// ===== ARRAY METHODS =====

// push(): Add element to end
Marks.push(75)
console.log(Marks) // Output: [10, 20, 100, 47, 59, 65, 75]

// pop(): Remove last element
Marks.pop()
console.log(Marks) // Output: [10, 20, 100, 47, 59, 65]

// unshift(): Add element to beginning
Marks.unshift(5)
console.log(Marks) // Output: [5, 10, 20, 100, 47, 59, 65]        

// shift(): Remove first element
Marks.shift()
console.log(Marks) // Output: [10, 20, 100, 47, 59, 65]

// indexOf(): Find index of element
console.log('Index of 100 is --', Marks.indexOf(100)) // Output: 2

// slice(): Extract portion of array (doesn't modify original)
console.log('Slice from index 1 to 4 --', Marks.slice(1, 4)) // Output: [20, 100, 47]
console.log('Slice from index 1 to end --', Marks.slice(1)) // Output: [20, 100, 47, 59, 65]

// includes(): Check if element exists (returns boolean)
Marks.includes(47) ? console.log('Marks includes 47') : console.log('Marks does not include 47')
console.log(Marks.includes(47)) // Output: true

// Creating new array from slice
let newArray = Marks.slice(1, 4)
console.log('New Array is --', newArray) // Output: [20, 100, 47]

// concat(): Join arrays (doesn't modify original)
console.log('After concat Marks is --', Marks.concat([70, 80, 90])) // Output: [10, 20, 100, 47, 59, 65, 70, 80, 90]

// ===== ARRAY ITERATION =====

// Traditional for loop - print all elements
for (let i = 0; i < Marks.length; i++) {
    console.log('Marks at index', i, 'is --', Marks[i])
}

// Example 1: Sum all elements using for loop
let sum = 0
for (let j = 0; j < Marks.length; j++){
    sum = sum + Marks[j]
}
console.log('Sum of all elements is --', sum)

// Example 2: Sum first 3 elements with break
let sum1 = 0
let count = 0
for (let k = 0; k < Marks.length; k++){
    sum1 = sum1 + Marks[k]
    count++
    if(count === 3){
        break // Exit loop after 3 iterations
    }
}
console.log('Sum of first 3 elements is --', sum1)

// ===== HIGHER-ORDER ARRAY METHODS =====

// reduce(): Reduce array to single value (accumulator pattern)
// Syntax: array.reduce((accumulator, currentValue) => operation, initialValue)
let sum2 = Marks.reduce((sum, marks) => sum + marks, 0)
console.log('Sum of all elements using reduce is --', sum2)

// map(): Transform each element (returns new array)
let newMarksArray = Marks.map(marks => marks * 2)
console.log('New Marks Array with each element multiplied by 2 is --', newMarksArray)   

// filter(): Select elements that meet condition (returns new array)
let filteredMarksArray = Marks.filter(marks => marks > 50)
console.log('Filtered Marks Array with elements greater than 50 is --', filteredMarksArray)

// ===== METHOD CHAINING =====
// Chaining filter, map, and reduce together
// Create a final result by chaining: filter (keep even numbers), map (multiply by 3), reduce (sum all)
let scores = [12, 14, 16, 19]
let finalResult = scores
    .filter(score => score % 2 == 0)    // Keep only even numbers: [12, 14, 16]
    .map(score => score * 3)             // Multiply by 3: [36, 42, 48]
    .reduce((sum, score) => sum + score, 0) // Sum all: 126
console.log('Final Result is --', finalResult) // Output: 126

// ===== SORTING =====

// Sort strings (alphabetical order)
let fruits = ['Orange', 'banana', 'Mango', 'Apple', 'Pineapple']
console.log('Sorted fruits are --', fruits.sort()) // Note: Capital letters come before lowercase

// Sort numbers in ascending order
// Must provide compare function, otherwise sorts as strings
let numbers = [45, 12, 78, 34, 23, 89, 67]
numbers.sort((a,b)=> a-b)
console.log('Sorted numbers in ascending order are --', numbers)

// Sort numbers in descending order
let numbersdesc = [45,12,78,34,23,89,67]
numbersdesc.sort((a,b)=> b-a)
console.log('Sorted numbers in descending order are --', numbersdesc)

// Reverse an array
const arr = [1, 2, 3, 4];
arr.reverse();
console.log(arr);// Output: [4, 3, 2, 1]

//Reverse an String
const str = "Hello, World!";
const reversedStr = str.split("").reverse().join("");
console.log(reversedStr);// Output: !dlroW ,olleH

// splice(): Add/Remove elements at specific index
let spliceArray = [10, 20, 30, 40, 50]      
spliceArray.splice(2, 1, 25, 27) // At index 2, remove 1 element, add 25 and 27
console.log('Array after splice operation is --', spliceArray) // Output: [10, 20, 25, 27, 40, 50]