
const BASE_NUMBER = 10;
let userName = "";
let userNum = 0;


function processUserData() {
let output = document.getElementById("output");
userName = document.getElementById("nameInput").value;
userNum = Number(document.getElementById("numInput").value);

output.textContent = `Hello, ${userName}!\n`;
output.textContent += `Base Number: ${BASE_NUMBER}, Your Number: ${userNum}\n\n`;


output.textContent += `Sum: ${BASE_NUMBER + userNum}\n`;
output.textContent += `Difference: ${BASE_NUMBER - userNum}\n`;
output.textContent += `Product: ${BASE_NUMBER * userNum}\n`;
output.textContent += `Quotient: ${BASE_NUMBER / userNum}\n\n`;


if (userNum > 0) {
output.textContent += "Your number is positive (if statement)\n";
} else {
output.textContent += "Your number is negative (if statement)\n";
}


let ternaryResult = (userNum > 0) ? "positive" : "negative";
output.textContent += `Your number is ${ternaryResult} (ternary)\n\n`;


output.textContent += "For loop (1 to your number): ";
for (let i = 1; i <= userNum; i++) {
output.textContent += i + " ";
}
output.textContent += "\n\n";


output.textContent += "While loop (countdown from 5): ";
let count = 5;
while (count > 0) {
output.textContent += count + " ";
count--;
}
output.textContent += "\n\n";
}


function processSentence() {
let sentence = document.getElementById("sentenceInput").value;
let output = document.getElementById("output");

output.textContent += `Uppercase: ${sentence.toUpperCase()}\n`;
output.textContent += `Lowercase: ${sentence.toLowerCase()}\n\n`;
}


function greetUser(name) {
return "Hello, " + name + "!";
}

function processFruits() {
let fruits = document.getElementById("fruitsInput").value.split(",");
fruits = fruits.map(fruit => fruit.trim()); 

let output = document.getElementById("output");
output.textContent += greetUser(userName) + "\n";
output.textContent += "Your favorite fruits: " + fruits.join(", ") + "\n\n";
}