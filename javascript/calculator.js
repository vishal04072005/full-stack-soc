// Addition
let input1 = promt("enter a number")
let input2 = promt("enter b value")

input2 = a;
input2 = b;


function add(a, b) {
    return a + b;
}

// Subtraction
function subtract(a, b) {
    return a - b;
}

// Multiplication
function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: Division by zero";
    }
    return a / b;
}

console.log("Add: " + add(9, 3));         
console.log("Subtract: " + subtract(5, 3)); 
console.log("Multiply: " + multiply(5, 3)); 
console.log("Divide: " + divide(5, 0));     