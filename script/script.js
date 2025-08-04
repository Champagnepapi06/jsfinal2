// --- STRING MANIPULATION FUNCTIONS --
 
function reverseString(str) {
    // Check if the input is a string, if not return an empty string.
    if (typeof str !== 'string') return '';
    // Split the string into an array of characters, reverse the array, and join it back into a string.
    return str.split('').reverse().join('');
}

 // Counts the number of characters in a string.
function countCharacters(str) {
    // Return the length of the string. If the input is null or undefined, treat it as an empty string.
    return (str || '').length;
}


//Capitalizes the first letter of each word in a sentence.

 
function capitalizeWords(sentence) {
    // Check if the input is a valid string, if not return an empty string.
    if (!sentence || typeof sentence !== 'string') return '';
    // Convert the sentence to lower case, split it into words,
    // then map over each word to capitalize the first letter and add the rest of the word.
    // Finally, join the words back into a sentence.
    return sentence.toLowerCase().split(' ').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}


// --- ARRAY FUNCTIONS ---

// Finds the maximum value in an array of numbers.
function findMax(arr) {
    // If the array is empty or not provided, return negative infinity.
    if (!arr || arr.length === 0) return -Infinity;
    // Use the spread operator with Math.max to find the largest number.
    return Math.max(...arr);
}


 // Finds the minimum value in an array of numbers.
 
function findMin(arr) {
    // If the array is empty or not provided, return infinity.
    if (!arr || arr.length === 0) return Infinity;
    // Use the spread operator with Math.min to find the smallest number.
    return Math.min(...arr);
}


 //Calculates the sum of all elements in an array.
 
function sumArray(arr) {
    // If the array is not provided, return 0.
    if (!arr) return 0;
    // Use the reduce method to accumulate the sum of the array elements.
    return arr.reduce((sum, current) => sum + current, 0);
}

//Filters out elements from an array based on a given condition.

function filterArray(arr, condition) {
    // If the array is not provided or the condition is not a function, return an empty array.
    if (!arr || typeof condition !== 'function') return [];
    // Use the built-in filter method with the provided condition function.
    return arr.filter(condition);
}

// --- MATHEMATICAL FUNCTIONS ---

function factorial(n) {
    // Factorial is not defined for negative numbers.
    if (n < 0) return NaN;
    // The factorial of 0 or 1 is 1.
    if (n === 0 || n === 1) return 1;
    let result = 1;
    // Multiply the result by each number from 2 up to n.
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

//Checks if a number is prime.
function isPrime(n) {
    // Prime numbers must be greater than 1.
    if (n <= 1) return false;
    // 2 and 3 are prime numbers.
    if (n <= 3) return true;
    // If the number is divisible by 2 or 3, it's not prime.
    if (n % 2 === 0 || n % 3 === 0) return false;

    // Check for factors from 5 upwards. We can skip multiples of 2 and 3.
    // All primes are of the form 6k ± 1.
    for (let i = 5; i * i <= n; i = i + 6) {
        if (n % i === 0 || n % (i + 2) === 0) {
            return false;
        }
    }
    return true;
}

//Generates the Fibonacci sequence up to a given number of terms.
function fibonacciSequence(terms) {
    // Return an empty array for 0 or negative terms.
    if (terms <= 0) return [];
    // The sequence for 1 term is just [0].
    if (terms === 1) return [0];

    // The sequence starts with 0 and 1.
    const sequence = [0, 1];
    // Generate the rest of the terms by summing the previous two.
    for (let i = 2; i < terms; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}
