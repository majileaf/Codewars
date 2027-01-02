/* Sonic the Hedgehog Ring Counter
Rings are the most distinct item in the Sonic the Hedgehog franchise, Rings are considered as a health system where 
the sole purpose to protect Sonic from all damage (except crushing) no matter how strong and powerful in shape or form, 
today you are making a Ring counter which stores your Rings in Sonic's Ring Bank.

In Sonic the Hedgehog games, most thing Sonic will encounter are rings, collecting a ring will add to 
Sonic's Ring Bank 1 ring and protects him from all damage, getting hit will cause Sonic to lose all rings and 
start back to 0, having a shield which can be found in monitors around the level will cause Sonic to lose the 
shield instead of all his rings.

Ring currencies in this Kata are based over Sonic 3 & Knuckles Ring Counter which goes with the following:

Ring = 1, Monitor Ring = 10, Giant Ring = 50

If Sonic doesn't have 7 Chaos Emeralds, Giant Rings do NOT count so basically if Sonic already collected 7 Chaos Emeralds, 
any Giant Ring collected is now worth 50 rings.

Good luck! and remember to use the Example Tests if you ever got stuck! ;)
*/

const ringBank = (rings, monitors, giantrings, chaosEmeralds, sonicHit, sonicShield) => {
    if (sonicHit && !sonicShield) return 0;
    return rings + monitors * 10 + (chaosEmeralds > 6 && giantrings * 50);
}

console.log(ringBank(1,0,0,0,false,false)) // 1
console.log(ringBank(0,1,0,0,false,false)) // 10
console.log(ringBank(0,0,1,0,false,false)) // 0
console.log(ringBank(0,0,1,7,false,false)) // 50
console.log(ringBank(777,777,777,7,true,false)) // 0
console.log(ringBank(100,5,3,6,true,true)) // 150
console.log(ringBank(0,7,10,7,false,false)) // 570
console.log(ringBank(2,2,2,2,false,true)) // 22
console.log(ringBank(1000000,0,0,0,false,false)) // 1000000
console.log(ringBank(67,234,50,7,false,true)) // 4907
console.log(ringBank(323,434,5,6,true,false)) // 0
console.log(ringBank(1,0,5409530495039,0,false,false)) // 1
console.log(ringBank(69,420,68,6,false,true)) // 4269
console.log(ringBank(666,666,666,6,false,false)) // 7326
console.log(ringBank(37,130,0,0,false,false)) // 1337
console.log(ringBank(6,66,0,0,false,false)) // 666
console.log(ringBank(42,0,0,0,false,false)) // 42
console.log(ringBank(412747198274,5325325325352,53253253523,7,false,false)) // 56328663127944