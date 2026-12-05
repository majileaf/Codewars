/* Shorter Path
You are given a list of directions in the form of a list:

goal = ["N", "S", "E", "W"]

Pretend that each direction counts for 1 step in that particular direction.

Your task is to create a function called directions, that will return a reduced list that will get you to the same point.
The order of directions must be returned as N then S then E then W.

If you get back to beginning, return an empty array.
*/

const getDir = {N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0]};

const getCoord = dir => {
    let [x, y] = [0, 0];
    for (let i = 0; i < dir.length; i++) {
        x += getDir[dir[i]][0];
        y += getDir[dir[i]][1];
    }
    return [x, y];
}

const directions = goal => {
    const [x, y] = getCoord(goal);
    return [...(y > 0 ? 'N' : 'S').repeat(Math.abs(y)) + (x > 0 ? 'E' : 'W').repeat(Math.abs(x))];
}

console.log(directions(["N","N","N","N","N","E","N","N"])) // ["N","N","N","N","N","N","N","E"]
console.log(directions(    ["S","S","N","E","W","S","N"])) // ["S"]
console.log(directions(                ["N","W","S","E"])) // []