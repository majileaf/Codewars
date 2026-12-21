/* A kata is a kata, you can't say it's only a half!
You need to determine how many A presses is required for a segment of a complete run of a certain game.

The A presses for the whole game will be passed in as an array of pairs, e.g: [[10,30],[35,90],[150,151],[250,400]], 
where the two elements in each array represent the beginning and the end of an A press respectively, 
in arbitrary time unit since the start of the game. The next two parameters are the start and end time of the segment.

However, counting A presses is not that simple: a segment might begin and/or end during an A press. 
Thus we count the number of A presses in the following way:

    Every actual press of A button is counted as 1 A press.
    In addition, if the segment begins while an A press is held, it is counted as 0.5 A presses.

Note that both A presses ranges and segment ranges are inclusive: an A press represented by [100,200] means 
that the A button is pressed before time 100 (and after time 99) and released after time 200 (but before time 201).

Examples:
[[10,30],[35,90],[150,151],[250,400]], 0, 100 => 2
[[10,30],[35,90],[150,151],[250,400]], 20, 100 => 1.5
[[10,30],[35,90],[150,151],[250,400]], 20, 80 => 1.5
[[10,30],[35,90],[150,151],[250,400]], 300, 350 => 0.5
[[10,30],[35,90],[150,151],[250,400]], 150, 151 => 0.5
[[10,30],[35,90],[150,151],[250,400]], 90, 120 => 0.5
[[10,30],[35,90],[150,151],[250,400]], 120, 150 => 1
*/

const howManyAPresses = (presses, start, end) => presses.reduce((sum, [s, e]) => sum + (s > start && s <= end) + (s <= start && e >= start) * 0.5, 0);

const presses = [[10,30],[35,90],[150,151],[250,400]];
console.log(howManyAPresses(presses,0,100)) // 2
console.log(howManyAPresses(presses,20,100)) // 1.5
console.log(howManyAPresses(presses,20,80)) // 1.5
console.log(howManyAPresses(presses,300,350)) // 0.5
console.log(howManyAPresses(presses,150,151)) // 0.5
console.log(howManyAPresses(presses,80,150)) // 1.5
console.log(howManyAPresses(presses,90,120)) // 0.5
console.log(howManyAPresses(presses,120,150)) // 1