
// ===== CONDITIONAL STATEMENTS =====
const flag = false

// if-else if-else chain
if(flag){
    console.log('We are in If block and Value of flag is --', flag)
}
else if (!flag){ // !flag checks if flag is false
    console.log('We are in Else If block and Value of flag is --', flag)
}
else{
    console.log('We are in Else block and Value of flag is --', flag)
}

// ===== WHILE LOOP =====
// Infinite loop demonstration (use break to exit)
while(true){
    console.log('Inside While Loop')
    break // Without break, this would run forever
}

// While loop with counter
let i = 0
while(i<2){
 console.log('Value of i is --', i) // Prints 0, then 1
 i++ // Increment i
 console.log('Value of i is --', i) // Prints 1, then 2
}

// ===== DO-WHILE LOOP =====
// Executes at least once, even if condition is false
let j = 0
do {
    j++ // j becomes 1
} while(j>2) // Condition is false, but loop ran once
console.log('Value of j is --', j) // Output: 1

// ===== FOR LOOP =====
// Standard for loop with initialization, condition, and increment
for(let k=0 ; k<5 ; k++){
    console.log('Value of k is --', k) // Prints 0 to 4
}



// ===== PRACTICAL EXAMPLES =====

// Example 1: Find common multiples of 2 AND 5 (i.e., multiples of 10)
// Range: 1 to 100
for (let i=1;i<=100;i++){
    if (i%2===0 && i%5===0){ // Both conditions must be true (AND)
        console.log( 'Multiple of 2 and 5 is --' , i) // Output: 10, 20, 30...100
    }
}

// Example 2: Find multiples of 2 OR 5
// Range: 1 to 10
for (let i=1;i<=10;i++){
    if (i%2===0 || i%5===0){ // Either condition can be true (OR)
        console.log( 'Multiple of 2 or 5 is --' , i) // Output: 2, 4, 5, 6, 8, 10
    }
}

// Example 3: Find first 3 common multiples of 2 and 5
// Using counter and break to limit results
let count = 0;
for (let i=1;i<=100;i++){
    if (i%2===0 && i%5===0){
        console.log( 'Multiple of 2 and 5 is --' , i)
        count++ // Increment counter
        console.log('Count is --', count)
        if(count===3){ // Stop after finding 3 multiples
            break // Exit loop early
        }
    }
}

//  Common Multiple of 2 or 5 between 1 to 10
for (let i=1;i<=10;i++){
    if (i%2===0 || i%5===0){
        console.log( 'Multiple of 2 or 5 is --' , i)
    }
}


//  Common Multiple of 2 and 5 between 1 to 10, print only first 3 numbers
let count1 = 0;
for (let i=1;i<=100;i++){
    if (i%2===0 && i%5===0){
        console.log( 'Multiple of 2 and 5 is --' , i)
        count1++
        console.log('Count is --', count1)
        if(count1===3){
            break
        }
    }
}