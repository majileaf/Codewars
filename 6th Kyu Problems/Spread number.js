/* Spread number
Task

It would be cool if we could create arrays filled by numbers from 1 to n like this arr = [...n].

Your task is to do something with Number to make it possible.

In your code you shouldn't do anything else, only modify Number.

Example
[...1] => [1]

[...2] => [1, 2]

[...3] => [1, 2, 3]

[...4] => [1, 2, 3, 4]

[...5] => [1, 2, 3, 4, 5]
*/

// Good luck!

Number.prototype[Symbol.iterator] = function() {
    const n = this;
    let i = 1;

    return {next: () => i <= n ? {value: i++, done: false} : {done: true}};
}

console.log([...1]) // [1]
console.log([...2]) // [1, 2]
console.log([...3]) // [1, 2, 3]
console.log([...4]) // [1, 2, 3, 4]
console.log([...5]) // [1, 2, 3, 4, 5]