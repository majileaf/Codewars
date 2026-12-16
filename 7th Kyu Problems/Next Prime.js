/* Next Prime
Get the next prime number!

You will get a numbern (>= 0) and your task is to find the next prime number.

Make sure to optimize your code: there will numbers tested up to about 10^12.

Examples
5   =>  7
12  =>  13
*/

const isPrime = n => {
    if (n === 2) return true;
    else if (n < 2 || n % 2 === 0) return false;

    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}

const nextPrime = n => {
    while (true) {
        n++;
        if (isPrime(n)) return n;
    }
}

console.log(nextPrime(0)) // 2
console.log(nextPrime(1)) // 2
console.log(nextPrime(2)) // 3
console.log(nextPrime(3)) // 5
console.log(nextPrime(5)) // 7
console.log(nextPrime(11)) // 13
console.log(nextPrime(17)) // 19
console.log(nextPrime(2971)) // 2999