// ===== Question 4: Time of Day Greeting =====
/*
let hour = 14;

if (hour <= 11) {
  console.log("Good morning!");
} else if (hour <= 17) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}
*/

// ===== Question 5: Average Score Calculator =====
/*
let score1 = Number(prompt("Enter score 1:"));
let score2 = Number(prompt("Enter score 2:"));
let score3 = Number(prompt("Enter score 3:"));

let average = (score1 + score2 + score3) / 3;
let status = "Fail";

if (average >= 50) {
  status = "Pass";
}

console.log("Average: " + average.toFixed(2) + ", Status: " + status);
*/

// ===== Question 6: Simple Calculator =====
/*
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));
let operator = prompt("Enter an operator (+, -, *, /):");
let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;
  case "-":
    result = num1 - num2;
    break;
  case "*":
    result = num1 * num2;
    break;
  case "/":
    result = num1 / num2;
    break;
  default:
    result = "Invalid operator";
}

console.log(num1 + " " + operator + " " + num2 + " = " + result);
*/

// ===== Question 7: Multiplication Table =====
/*
let num = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + num * i);
}
*/

// ===== Question 8: Even Numbers Printer =====
/*
let output = "";

for (let i = 2; i <= 10; i += 2) {
  output += i;
}

console.log(output);
*/

// ===== Question 9: Factorial Calculator =====
/*
let factorial = 1;

for (let i = 5; i >= 1; i--) {
  factorial *= i;
}

console.log(factorial);
*/

// ===== Question 10: Smallest Integer Finder =====
/*
let n = 1;

while (n * n <= 50) {
  n++;
}

console.log(n);
*/

// ===== Question 11: Value Swapper =====
/*
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
*/

// ===== Question 12: Movie Access Checker =====
/*
let age = Number(prompt("Enter your age:"));
let hasTicket = prompt("Do you have a ticket? (yes/no)") === "yes";

let access = age >= 18 || hasTicket;

console.log("Access granted: " + access);
*/

// ===== Question 13: Largest Number Finder =====
/*
let a = Number(prompt("Enter the first number:"));
let b = Number(prompt("Enter the second number:"));
let c = Number(prompt("Enter the third number:"));

if (a >= b) {
  if (a >= c) {
    console.log("Largest number is: " + a);
  } else {
    console.log("Largest number is: " + c);
  }
} else {
  if (b >= c) {
    console.log("Largest number is: " + b);
  } else {
    console.log("Largest number is: " + c);
  }
}
*/

// ===== Question 14: Salary Calculator =====
/*
let hours = Number(prompt("Enter hours worked:"));
let rate = Number(prompt("Enter hourly rate:"));
let regular;
let overtime;

if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}

let total = regular + overtime;

console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);
*/

// ===== Question 15: BMI Calculator =====
/*
let weight = Number(prompt("Enter your weight (kg):"));
let height = Number(prompt("Enter your height (m):"));

let bmi = weight / (height * height);
let category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);
*/

// ===== Question 16: Shopping Cart Total =====
/*
let amount = Number(prompt("Enter the purchase amount:"));

let tax = amount * 0.1;
let discount = 0;

if (amount > 100) {
  discount = amount * 0.05;
}

let finalPrice = amount + tax - discount;

console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);
*/

// ===== Question 17: ATM Simulator =====
/*
let currentBalance = Number(prompt("Enter your current balance:"));
let operation = prompt("Choose an operation (1: Balance, 2: Withdraw, 3: Deposit):");

switch (operation) {
  case "1":
    console.log("Your balance is: $" + currentBalance);
    break;
  case "2":
    let withdrawAmount = Number(prompt("Enter the amount to withdraw:"));
    if (withdrawAmount > currentBalance) {
      console.log("Insufficient balance");
    } else {
      currentBalance -= withdrawAmount;
      console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
    }
    break;
  case "3":
    let depositAmount = Number(prompt("Enter the amount to deposit:"));
    currentBalance += depositAmount;
    console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
    break;
  default:
    console.log("Invalid operation");
}
*/

// ===== Question 18: FizzBuzz =====
/*
for (let i = 1; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}
*/

// ===== Question 19: Star Pattern Printer =====
/*
let rows = Number(prompt("Enter the number of rows:"));

for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += "*";
  }
  console.log(line);
}
*/

// ===== Question 20: Sum of Digits =====
/*
let num = prompt("Enter a number:");
let sum = 0;

for (let i = 0; i < num.length; i++) {
  sum += Number(num[i]);
}

console.log("Sum of digits: " + sum);
*/