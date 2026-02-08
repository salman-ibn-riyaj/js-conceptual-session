// //  3 types of operator:
// 1. arithmetic operator: addition, subtraction, division, multiplication, modulus.
// 2. Comparison operator: ==,===,>,<, >=, <=
// 3. Logical operator: && || 

// 1. arithmetic operator 
// let bangla = 85;
// let english = 95;

// console.log(bangla+english);
// console.log(bangla-english);
// console.log(bangla*english);
// console.log((bangla/english).toFixed(2));
// console.log(85%95);


// Comparison operator: its output is always in boolean. 
// let bangla = 65;
// let english = 65;

// console.log(bangla>english);
// console.log(bangla<english);
// console.log(bangla==english);
// console.log(bangla>=english);
// console.log(bangla<=english);

let physics = 75;
let chemistry = '100';
console.log(physics==chemistry); /*it checks only values*/
console.log(physics===chemistry);/*it checks values as well as data type


logical and and or*/

// let isInterested = false;
// let isRich = false;
// let isFit = true;

// let isInterested = isRich && isFit && isInterested;
// console.log(isInterested);

let isInterested = true;
let isMatured = false;
let isRich = true;

let isMarried = isInterested || isMatured || isRich;
console.log(isMarried);

// ! operator 

console.log(!isInterested);











