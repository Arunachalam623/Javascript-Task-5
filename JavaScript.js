let studentName = "John Doe";
let studentAge = 20;
let studentCourse = "Computer Science";
console.log("Using Concatenation: Name: " + studentName + ", Age: " + studentAge + ", Course: " + studentCourse);
console.log(`Using Template Literals: Name: ${studentName}, Age: ${studentAge}, Course: ${studentCourse}`);

let a = 20;
let b = 10;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);
console.log(a ** b);

let userAgeInput = prompt("Enter age:");
let age = Number(userAgeInput);
if (age >= 18) {
  console.log("Eligible");
} else {
  console.log("Not eligible");
}

let markInput = prompt("Enter mark:");
let mark = Number(markInput);
if (mark >= 90 && mark <= 100) {
  console.log("Grade A");
} else if (mark >= 80 && mark <= 89) {
  console.log("Grade B");
} else if (mark >= 70 && mark <= 79) {
  console.log("Grade C");
} else if (mark >= 60 && mark <= 69) {
  console.log("Grade D");
} else {
  console.log("Fail");
}

let correctUsername = "admin";
let correctPassword = "1234";
let enteredUsername = prompt("Enter username:");
let enteredPassword = prompt("Enter password:");

if (enteredUsername === correctUsername && enteredPassword === correctPassword) {
  console.log("Login successful");
} else if (enteredUsername !== correctUsername && enteredPassword !== correctPassword) {
  console.log("Invalid credentials");
} else if (enteredUsername !== correctUsername) {
  console.log("Invalid username");
} else {
  console.log("Invalid password");
}

let balance = 10000;
let withdrawInput = prompt("Enter withdrawal amount:");
let amount = Number(withdrawInput);

if (amount > 0 && amount <= balance && amount % 100 === 0) {
  balance -= amount;
  console.log(balance);
} else {
  console.log("Invalid withdrawal amount");
}

let tableNumInput = prompt("Enter number:");
let num = Number(tableNumInput);
for (let i = 1; i <= 10; i++) {
  console.log(`${num} x ${i} = ${num * i}`);
}

let originalNum = 12345;
let temp = originalNum;
let reversed = 0;
while (temp > 0) {
  let remainder = temp % 10;
  reversed = (reversed * 10) + remainder;
  temp = Math.floor(temp / 10);
}
console.log(reversed);

let correctOTP = 1234;
let attempts = 0;
while (attempts < 3) {
  let enteredOTP = Number(prompt("Enter OTP:"));
  if (enteredOTP === correctOTP) {
    console.log("OTP verified");
    break;
  } else {
    attempts++;
    if (attempts === 3) {
      console.log("Account blocked");
    } else {
      console.log("Try again");
    }
  }
}

function calculateSalary(basicSalary, bonus) {
  return basicSalary + bonus;
}
console.log(calculateSalary(50000, 10000));

function add(x, y) {
  return x + y;
}
function subtract(x, y) {
  return x - y;
}
function multiply(x, y) {
  return x * y;
}
function divide(x, y) {
  return x / y;
}
console.log(add(10, 5));
console.log(subtract(10, 5));
console.log(multiply(10, 5));
console.log(divide(10, 5));

function checkEligibility(ageVal, heightVal, weightVal) {
  if (ageVal >= 21 && heightVal >= 170 && weightVal >= 70) {
    return "Eligible";
  } else {
    return "Not eligible";
  }
}
console.log(checkEligibility(22, 175, 75));

let cart = ["Laptop", "Mouse", "Keyboard"];
cart.push("Monitor");
let mouseIndex = cart.indexOf("Mouse");
if (mouseIndex !== -1) {
  cart.splice(mouseIndex, 1);
}
cart.unshift("Headset");
cart.pop();
console.log(cart);

let numbers = [10, 45, 23, 89, 12, 67];
let max = numbers[0];
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > max) {
    max = numbers[i];
  }
}
console.log(max);

let dupArr = [1, 2, 3, 2, 4, 1, 5];
let uniqueArr = dupArr.filter((item, index) => dupArr.indexOf(item) === index);
console.log(uniqueArr);

let employeesFilter = [
  { name: "Arun", salary: 30000 },
  { name: "Bala", salary: 50000 },
  { name: "Kumar", salary: 25000 },
  { name: "Ravi", salary: 70000 }
];
let filteredEmp = employeesFilter.filter(emp => emp.salary >= 40000);
console.log(filteredEmp);

let updatedEmpSalary = employeesFilter.map(emp => {
  return {
    name: emp.name,
    salary: emp.salary < 40000 ? emp.salary + 5000 : emp.salary + 10000
  };
});
console.log(updatedEmpSalary);

let totalSalarySum = employeesFilter.reduce((acc, emp) => acc + emp.salary, 0);
console.log(totalSalarySum);

let isAnyHighEarner = employeesFilter.some(emp => emp.salary > 100000);
let isEveryAbove20k = employeesFilter.every(emp => emp.salary >= 20000);
console.log(isAnyHighEarner);
console.log(isEveryAbove20k);

let employees = [
  { id: 101, name: "Arun", department: "IT", salary: 35000 },
  { id: 102, name: "Bala", department: "HR", salary: 45000 },
  { id: 103, name: "Kumar", department: "IT", salary: 60000 }
];

employees.forEach(emp => console.log(emp.name));

let itEmployees = employees.filter(emp => emp.department === "IT");
console.log(itEmployees);

let increasedSalaries = employees.map(emp => ({ ...emp, salary: emp.salary * 1.10 }));
console.log(increasedSalaries);

let emp45k = employees.find(emp => emp.salary === 45000);
console.log(emp45k);

let totalSal = employees.reduce((acc, emp) => acc + emp.salary, 0);
console.log(totalSal);

let hasSalaryAbove50k = employees.some(emp => emp.salary > 50000);
console.log(hasSalaryAbove50k);

let allEarnAbove20k = employees.every(emp => emp.salary > 20000);
console.log(allEarnAbove20k);

let sortedEmployees = [...employees].sort((a, b) => b.salary - a.salary);
console.log(sortedEmployees);

employees.forEach(emp => {
  let { name, salary } = emp;
  console.log(name, salary);
});

let newEmployeeList = [...employees, { id: 104, name: "Ravi", department: "Finance", salary: 50000 }];
console.log(newEmployeeList);
