// type conversion method: string to number;

let age = '29';
// let age2 = Number(age); way-1
console.log(age);

let love = "28";
// let love2 = parseInt(love);way
console.log(love);

let dove = 30;
console.log(dove);

// converting number to string 
// let number = 25;
// let number2 = String(number);
// console.log(number2);

let number = 25;
console.log(String(number));


// converting floating number 
// let GPA = '4.63';
// let GPA2 = parseFloat(GPA);
// console.log(GPA2);

// let gpa = '4.70';
// let gpa2 = parseInt(gpa);
// console.log(gpa2);

let gpa ='4.70';
console.log(parseFloat(gpa));
console.log(typeof gpa);

// to fixed 
let floatSum = 0.1 + 0.2;
console.log(floatSum.toFixed(3));

let num1 = 10;
let num2 = 5;
let result = num1*2; 
if(num1>num2){
    console.log(result);
}
else{
    console.log(num1+num2);
}