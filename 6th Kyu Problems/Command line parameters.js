/* Command line parameters
Given an array of arguments, representing system call arguments keys and values, join it into a single, 
space-delimited string. You don't need to care about the application name -- your task is only about parameters.

Each element of the given array can be:
    a single string,
    a single string array,
    an array of two strings

In the last case (array of two strings) the first string should have a "--" prefix if it is more than one character long; 
or a "-" prefix otherwise; e.g.:
    ["foo", "bar"] becomes "--foo bar"
    ["f", "bar"] becomes "-f bar"

You may assume that all strings are non-empty and have no spaces.

Examples
["foo", "bar"]                    #  "foo bar"
[["foo", "bar"]]                  #  "--foo bar"
[["f", "bar"]]                    #  "-f bar"
[["foo", "bar"], "baz"]           #  "--foo bar baz"
[["foo"], ["bar", "baz"], "qux"]  #  "foo --bar baz qux"
*/

const turnToStr = arg => typeof arg === 'string' 
    ? arg 
    : Array.isArray(arg) && arg.length === 1 
        ? arg[0] 
        : arg.map((e, i) =>  !i ? (e.length > 1 ? '--' : '-') + e : e).join(' ');

const argsToString = args => args.map(e => turnToStr(e)).join(' ');

// should deal with a single string
console.log(argsToString(["foo"])) // "foo"
// should deal with a one char string
console.log(argsToString(["f"])) // "f"
// should deal with a one char string array
console.log(argsToString([["f"]])) // "f"
// should deal with a pair of strings
console.log(argsToString([["foo", "bar"]])) // "--foo bar"
// should deal with a single char key
console.log(argsToString([["f", "bar"]])) // "-f bar"
// should deal with two pairs of strings
console.log(argsToString([["foo", "bar"], ["baz", "qux"]])) // "--foo bar --baz qux"
// should deal with a complex case
console.log(argsToString([["foo"], "bar", ["baz", "qux"], ["xyzzy", "a"], "a", ["a"], ["a", "plugh"]])) // "foo bar --baz qux --xyzzy a a a -a plugh"
// should deal with a case, where parameters consist of '-' chars
console.log(argsToString([["---"], "---", ["---", "---"], ["-----", "-"], "-", ["-"], ["-", "-----"]])) // "--- --- ----- --- ------- - - - -- -----"
