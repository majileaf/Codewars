/* Thinkful - String Drills: Jedi name
You just took a contract with the Jedi council. They need you to write a function which takes two arguments 
(a first name and a last name), works out the corresponding Jedi name, and returns a string greeting the Jedi.

A person's Jedi name is the first three letters of their last name followed by the first two letters of their first name. 

For example:
first = "Beyonce"
last = "Knowles"
Should return "Greetings, master KnoBe"

Note the capitalization: the first letter of each name is capitalized. Your input may or may not be capitalized. 
Your function should handle it and return the Jedi name in the correct case no matter what case the input is in:

first = "grae"
last = "drake"
Should return "Greetings, master DraGr"

You can trust that your input names will always be at least three characters long.
*/

const greetJedi = (first, last) => `Greetings, master ${last[0].toUpperCase() + last.slice(1, 3) + first[0].toUpperCase() + first.slice(1, 2)}`;

console.log(greetJedi('Beyonce', 'Knowles')) // 'Greetings, master KnoBe'
console.log(greetJedi('Chris', 'Angelico')) // 'Greetings, master AngCh'
console.log(greetJedi('grae', 'drake')) // 'Greetings, master DraGr'