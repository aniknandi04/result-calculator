// (a) Declare variables for student name and marks in 3 subjects (out of 100)
let studentName = "Riya Verma";
let mathMarks = 85;
let scienceMarks = 78;
let englishMarks = 82;

// (b) Calculate total marks and percentage using arithmetic operators
let totalMarks = mathMarks + scienceMarks + englishMarks;
let percentage = totalMarks / 3;

// (c) Find grade using if / else if / else
let grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}

// Print student result in console and alert
console.log("Student Name:", studentName);
console.log("Total Marks:", totalMarks, "/ 300");
console.log("Percentage:", percentage.toFixed(2) + "%");
console.log("Grade:", grade);

alert(
  "Student: " + studentName +
  "\nTotal Marks: " + totalMarks + "/300" +
  "\nPercentage: " + percentage.toFixed(2) + "%" +
  "\nGrade: " + grade
);

// (d) Check scholarship eligibility using comparison and logical (&&) operators
if (percentage > 80 && mathMarks > 60 && scienceMarks > 60 && englishMarks > 60) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}

// (e) Use a for loop to print even numbers from 1 to 20 and their sum
let evenSum = 0;

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log("Even number:", i);
    evenSum = evenSum + i;
  }
}

console.log("Sum of even numbers from 1 to 20:", evenSum);