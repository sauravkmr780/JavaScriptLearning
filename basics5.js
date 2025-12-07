// ===== STRING METHODS =====

let day = 'tuesday'

// length: Get number of characters
console.log(day.length); // Output: 7

// slice(start, end): Extract substring (end index not included)
day.slice(0, 3); // Extracts characters from index 0 to 2
console.log(day.slice(0, 3)); // Output: 'tue'

// split(separator): Convert string to array
day.split(''); // Split every character
console.log(day.split('')); // Output: ['t','u','e','s','d','a','y']

// toUpperCase(): Convert to uppercase
day.toUpperCase();
console.log(day.toUpperCase()); // Output: 'TUESDAY'

// toLocaleLowerCase(): Convert to lowercase (locale-aware)
day.toLocaleLowerCase();
console.log(day.toLocaleLowerCase()); // Output: 'tuesday'

// replace(searchValue, newValue): Replace first occurrence
day.replace('t', 'T'); // Replaces only first 't'
console.log(day.replace('t', 'T')); // Output: 'Tuesday'

// includes(searchString): Check if string contains substring
day.includes('nes'); // Check if 'nes' exists
console.log(day.includes('nes')); // Output: false
day.includes('tue'); // Check if 'tue' exists
console.log(day.includes('tue')); // Output: true       

// indexOf(searchString): Get index of first occurrence
day.indexOf('s'); // Find position of 's'
console.log(day.indexOf('s')); // Output: 3 

// charAt(index): Get character at specific position
day.charAt(4); // Get character at index 4
console.log(day.charAt(4)); // Output: 'd'

// startsWith(searchString): Check if string starts with substring
day.startsWith('t');
console.log(day.startsWith('t')); // Output: true

// endsWith(searchString): Check if string ends with substring
day.endsWith('y');
console.log(day.endsWith('y')); // Output: true

// ===== STRING REVERSAL =====
// Technique: split → reverse → join
day.split('').reverse().join(''); // Split to array, reverse, join back
console.log(day.split('').reverse().join('')); // Output: 'yadsuet'

// ===== SPLIT WITH DELIMITER =====
// split() with a character splits at that character
let SplitDay = day.split('s'); // Split at 's'
console.log(SplitDay); // Output: ['tue', 'day']
console.log(SplitDay[1]); // Output: 'day'

// ===== TRIM =====
// trim(): Remove whitespace from both ends
let test = "  tuesday  ";
test.trim();
console.log(test.trim()); // Output: 'tuesday'

// ===== STRING TO NUMBER CONVERSION =====

let date = '23';
let nextdate = '27';

// Method 1: Number() function
Number(date); // Converts string to number
Number(nextdate);
let difference = Number(nextdate) - Number(date); // Arithmetic operation
console.log(difference); // Output: 4

// Method 2: parseInt() function (parses integer from string)
let date1 = '23';
let nextdate1 = '27';    
parseInt(date1); // Parses integer
parseInt(nextdate1);
let difference1 = parseInt(nextdate1) - parseInt(date1);
console.log(difference1); // Output: 4

// ===== NUMBER TO STRING CONVERSION =====

let year = 2024;
year.toString(); // Converts number to string
console.log(year.toString()); // Output: '2024'

// ===== STRING CONCATENATION =====
// Using + operator to join strings
let newString = day + " is Fun Day"
console.log(newString); // Output: 'tuesday is Fun Day'

