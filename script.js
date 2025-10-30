// Assignment - 29 Oct

// 1. Basic Operators (Arithmetic, Assignment, Increment, Decrement,
// Comparison, Logical, Bitwise)

// a. Create two numbers a = 10 and b = 3.
// Perform and log: a + b, a - b, a * b, a / b, a % b.

let a = 10;
let b = 3;

console.log(a + b); //12
console.log(a - b); //7
console.log(a * b); //30
console.log(a / b); //3.3333333333333335
console.log(a % b); //1

// b. Write: let x = 5; x = x + 3;
// Now rewrite the same using +=.
// Do the same for -=, *=, /=.

let x = 5;
x = x + 3;
x += 3;
x -= 3;
x *= 3;
x /= 3;
console.log(x);

// c. let count = 5;
// Use count++ and log value before and after.
// Repeat for count–.

let count = 5;
count++;
console.log(count);

count--;
console.log(count);

// d. Compare two values: 5 == “5” and 5 === “5”.
// Observe difference.

if (5 == "5") {
  console.log("true");
}
if (5 === "5") {
  console.log(true);
} else {
  console.log("false");
}

// e. Check if 10 is greater than 5, less than 20, and equal to 10.

if (10 > 5) {
  console.log("greater");
}
if (10 < 20) {
  console.log("lesser");
}
if (10 === 10) {
  console.log("Equal");
}

// f. Try logical AND and OR:
// true && false
// true || false
// !(true)

if (10 >= 5 && 10 <= 20) {
  console.log("true");
}

if (1 > 2 || 2 > 1) {
  console.log(" one condition is true");
}

if (!20) {
  console.log("if runs");
} else {
  console.log("else runs");
}

// g. Predict the result of:
// (5 > 3 && 10 > 8) , true
// (5 > 3 || 10 < 8) runs

// h. Bitwise (light intro):
// Evaluate 5 & 1 and 5 | 1.

// Write result and your observation (no deep explanation needed now).

// 2. Variable Hoisting in JavaScript

// a. Predict output of:
// console.log(a);
// var a = 10
//Ans- we will get undefined because of var. becouse js knows that
// value is assign in line no 106
// Assignment - 29 Oct 1

// b. Predict output of:
// console.log(b);
// let b = 10

/* console.log(b);
let b = 10; */

//Ans - we will get error here becouse in let and const there is a term called
// temporal dead zone, so here we get error

// c. Predict output of:
// test()
// function test() { console.log(“Hello”) }

test(); // we are calling function before making it . it will work because of hoisting

function test() {
  console.log("Hello");
}

// d. Try writing a function expression before initialization and call it:
// hello()
// var hello = function() { console.log(“Hi”) }
// Write what happened and why.

/* hello();

var hello = function() {
    console.log("hi");
}  */
//we are getting error her typeerror because of js engines are treating
// function expression in diffrent way js engin only hoist  var hello
// not the full assignment itself so we are hetting error

// e. Write one sentence:
// What gets hoisted? ---------- // only var hello will be hoisted

// What does not get hoisted fully? ----- // function() {
//     console.log("hi");
// }

// 3. Conditional Operators (if, else, else-if, ternary, switch)

// a. Take input using prompt for age.
// If age > 18 → log “Adult”.
// Else → log “Minor”.

let age = prompt("Enter your age");

if(age>18) {
    console.log("adult")
} else {
    console.log("minor")
}


// b. Write a program:
// If marks >= 90 → “A grade”
// Else if marks >= 75 → “B grade”
// Else if marks >= 50 → “C grade”
// Else → “Fail”

let marks = 92;

if (marks >= 90) {
  console.log("A grade");
} else if (marks >= 75) {
  console.log("B grade");
} else if (marks >= 50) {
  console.log("C grade");
}

// c. Create a variable city = “Bhopal”.
// If city is “Bhopal” → log “MP”
// Else if city is “Delhi” → log “Capital”
// Else → log “Unknown City”

let city = "Bhopal";

if (city == "Bhopal") {
  console.log("MP");
} else if (city === Delhi) {
  console.log("Capital");
} else {
  console.log("Unknown City");
}

// d. Use ternary operator:
// Let score = 40.
// If score > 35 → “Pass” else “Fail” using a ternary.

let score = 40;

let result = score > 35 ? "pass" : "fail";
console.log(result);

// e. Convert this if-else into a ternary:
// if (temperature > 30) { “Hot” } else { “Pleasant” }

let temperature = 28;

let print = temperature > 30 ? "Hot" : "Pleasent";
console.log(print);
// Assignment - 29 Oct 2

// f. Write a switch case:
// Take day number (1 to 7).
// Print the day name.
// Default case: “Invalid Day”.

let day = Number(prompt("Enter day number"));
let dayName;

switch(day) {
    case 1:
        dayName = "Monday"
    break;   
    case 2:
        dayName = "Tuesday"
    break;   
    case 3:
        dayName = "Wednesday"
    break;   
    case 4:
        dayName = "Thrusday"
    break;   
    case 5:
        dayName = "Friday"
    break;   
    case 6:
        dayName = "Satuarday"
    break;   
    case 7:
        dayName = "Sunday"
    break;   
    default:
    dayName = "Invalid"

}

console.log(dayName);

// g. Using logical operators in condition:
// If age > 18 and country == “India” → log “Eligible for Vote”
// Else → “Not Eligible”
let age = 18;
let country = "India";
if (age > 18 && country === "India") {
  console.log("Eligible for vote");
} else {
  console.log("Not Eligible");
}
