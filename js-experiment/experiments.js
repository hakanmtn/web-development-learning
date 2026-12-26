const monthlyRent = 500;

const yearlyRent = monthlyRent * 12;
console.log(yearlyRent);

console.log("Hello World");

const myName = "  Hakan " ;

console.log('dont\'t do that');

let isBrianCool = true;

console.log(isBrianCool);

let age = 25;

/* 
In your experiments.js,

Write some code that declares two variables, character and timesToRepeat.
Using a loop, repeat that character that many times and then console.log it.
Example, if I had character = 'f' and timesToRepeat = 5, it'd console.log 'fffff'.

*/

let character = 'h';
const timesToRepeat = 5;
let i = 0;
let output = '';


while(i < timesToRepeat){
    output += character 
    i += 1;
}

console.log(output);

// console.log("".padStart(timesToRepeat, character));

console.log(Date.now());