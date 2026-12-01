const isStudentPassed = function (student) { return student.marks > 33; }

const getName = function (student) { return student.name; }

const students = [
  { name: "Vijay", marks: 100 },
  { name: "Chandru", marks: 55 },
  { name: "Guru", marks: 33 }
];

const passedStudents = students.filter(isStudentPassed).map(getName);

console.log(passedStudents);