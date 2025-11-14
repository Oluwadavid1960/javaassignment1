// if, else, else if
// let adultAge =20;

// if (age < 18) {
//     console.log("You are an Adult");
// }

// let childAge =10;

// if (age < 18) {
//     console.log("You are a child");
// }

// looping structure

// for, while, do...while

// for (let i = 1; i <= 5; i++) {
//     console.log("iteration number" + i);
// }

// 
// do

// Assignment 2

const students = [
  { name: "Edeki", score: 87 },
  { name: "elijah", score: 40 },
  { name: "enouch", score: 73 },
  { name: "julius", score: 52 },
  { name: "david", score: 90 }
];
const studentNames = students.map(student => student.name);
console.log("Student Names:", studentNames);

const passedStudents = students.filter(student => student.score >= 50);
console.log("Passed Students:", passedStudents.map(s => s.name));

const totalScore = students.reduce((sum, student) => sum + student.score, 0);
const averageScore = totalScore / students.length;
console.log("Average Score:", averageScore.toFixed(2));

console.log("\n=== Student Results ===");

for (let i = 0; i < students.length; i++) {
  const { name, score } = students[i];
  let grade;

  // Step 6: Use if...else to assign grades
  if (score >= 80) {
    grade = "A";
  } else if (score >= 70) {
    grade = "B";
  } else if (score >= 60) {
    grade = "C";
  } else if (score >= 50) {
    grade = "D";
  } else {
    grade = "F";
  }

  console.log(`${name} scored ${score} and received grade ${grade}`);
}

