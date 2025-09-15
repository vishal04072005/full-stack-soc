
let a=2;
console.log(a);
const b=5;
console.log(b);
c=a+b;
console.log(c);


let marks = 40;

function studentDetails(name, marks, branch, phno, location) {
    return "Student Name: " + name + "\nmarks: " + marks + "\nBranch: " + branch + "\nPhone: " + phno + "\nLocation: " + location;     
}

let details = studentDetails("Vishal", marks, "CSM", "7780344654", "Hyderabad");
console.log(details);


let addmarks=marks+2;
console.log(addmarks);
let submarks=marks-2;
console.log(submarks);
let mulmarks=marks*2;
console.log(mulmarks);
let divmarks=marks/2;
console.log(divmarks);

function areaOfRectangle(length, width) {
    return length * width;
}

let area = areaOfRectangle(5, 3);
console.log("Area of Rectangle:", area);

function factorial(n) {
let fact=1;
for (let i= 1; i<n; i++) {
    fact*=i;
}
}
let num =5;
console.log("factorial of", num, "is", factorial(num));