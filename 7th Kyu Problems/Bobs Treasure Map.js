/* Bob's Treasure Map
Bob found a map with directions to lead him to a magnificient treasure, but he is kind of dumb and need your help 
to find the treasure!

Actual useful information
Your task is to return the coordinate of the treasure so Bob can easily find it, or, if the map is fake, 
return an empty value (nil / null / None) since there is no treasure to be found.

Directions are given by the means of a string like this: "WWSSNNEE" where:
    N = North (Up)
    S = South (Down)
    E = East (Right)
    W = West (Left)

Only uppercase N, S, E and W are valid. Anything else that could be in the String is just there to confuse Bob.

If a map is not a String or is one with no valid direction, it means it's fake.

The coordinates must be returned in an array like so: [X,Y] (X = left/right; Y = up/down).

Bob starts at [0,0].

Examples
 "NNNN" => [0,4]  # Up 4 times.
"SSNSE" => [1,-2] # Down 2 times, up 1 time, then down once again and finish with 1 right.
"WBWWX" => [-3,0] # You aren't Bob so, don't get confused.
 "ABCD" => nil    # The map has no valid direction, so it's fake.
      4 => nil    # The map is not a String, so it's fake.
*/

const dir = {N: [0, 1], S: [0, -1], W: [-1, 0], E: [1, 0]};
const findTreasure = map => {
    let found = false;
    let [x, y] = [0, 0];

    for (let i = 0; i < map.length; i++) {
        if (dir[map[i]]) {
            found = true;
            x += dir[map[i]][0];
            y += dir[map[i]][1];
        }
    }
    return found ? [x, y] : null;
}

// Basic direction
console.log(findTreasure("NNNN")) // [0,4], "North direction must have a problem"
console.log(findTreasure("SSSS")) // [0,-4], "South direction must have a problem"
console.log(findTreasure("EEEE")) // [4,0], "East direction must have a problem"
console.log(findTreasure("WWWW")) // [-4,0], "West direction must have a problem"
console.log(findTreasure("QWERTYUIOPLKJHGFDSAZXCVBNMMCAWEWYOIHFNMSFAWFWFGHYJILONNNFHTHDEEEASDSDSWFRHDFNDHR")) // [-1,1], "Should be able to find directiom even if hidden"
console.log(findTreasure("SSNSE")) // [1,-2], "Down 2 times, up 1 time, then down once again and finish with 1 right"
console.log(findTreasure("NSWE")) // [0,0], "[0,0] should be valid too"

// Unwanted input
console.log(findTreasure("WBWWX")) // [-3, 0], "Should discard invalid letters"
console.log(findTreasure("NeneEvba")) // [1, 1], "Should discard lowercase letters"
console.log(findTreasure("")) // null, "Should return null since the string is empty"
console.log(findTreasure(4)) // null, "Should return null since input isn't a string"
console.log(findTreasure([])) // null, "Should return null since input isn't a string"
console.log(findTreasure([1, 2, 3])) // null, "Should return null since input isn't a string"
console.log(findTreasure("ABCD")) // null, "Should return null since string has no valid direction"
console.log(findTreasure("nssew")) // null, "Should return null since directions are case sensitive"