var friends =['ram','shyam','gota','hari','krishna','gopal',];

console.log(friends);


var firends  = new Array('ram','shyam','gota','hari','krishna','gopal',);
console.log(friends)

var length = friends.length
console.log(length)

// sort

let numbers =[8,7,65,2,4,89,3,1,47,5,68,9,12,45];
let sort = numbers.sort();
console.log(sort);

let letters =["r","k","j","h"];
 let letter= letters.sort();
 console.log(letter)

//  push

let letterrs =["r","k","j","h"];
 letterrs.push("prachi");
 letterrs .pop();
 console.log(letterrs)

//   to add the elemnts -using unshift, and to remove the starting elements using shift in starting element

let character=["@","&","@@@@"];

character.unshift("456");
console.log(character)

// reverse();


var friends =['ram','shyam','gota','hari','krishna','gopal',];
friends.reverse();
console.log(friends)

//////is array()


var friends =['ram','shyam','gota','hari','krishna','gopal',];

var check =  Array.isArray(friends);
console.log(check)
// concatination
var friends =['ram','shyam','gota','hari','krishna','gopal',];
var friend =['ram','shyam','gota','hari','krishna','gopal',];

console.log(friends.concat(friend))

// indexOF

var friends =['ram','shyam','gota','hari','krishna','gopal',];

  console.log(friends.indexOf("ram"))