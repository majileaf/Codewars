/* Array of Primes
Your task is to take a given range and return an array of the prime numbers in that range.

You will write a function with the following parameters:

start is the integer from which your range starts. (inclusive)

end is the integer at which your range ends. (inclusive)

If the range does not contain any prime numbers return an empty value in your language (for example null / None / nil).

Examples:
primes(5, 7)  // [5, 7]
primes(8, 9)  // null
primes(1, 10) // [2, 3, 5, 7]
*/

const isPrime = n => {
    if (n === 2) return true;
    else if (n < 2 || n % 2 === 0) return false;
    
    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

const primes = (start, end) => {
    const arr = [];
    
    for (let i = start; i <= end; i++) {
        if (isPrime(i)) arr.push(i);
    }
    return arr.length ? arr : null;
}

console.log(primes(1, 10)) // [2, 3, 5, 7]
console.log(primes(8, 10)) // null
console.log(primes(100, 200)) // [101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199]