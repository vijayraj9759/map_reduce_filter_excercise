const hasStudentDistinction = function (student) { return student.marks > 40; }

const students = [
  { name: "Vijay", marks: 100 },
  { name: "Chandru", marks: 55 },
  { name: "Guru", marks: 33 }
];

const studentsWithDistinction = students.filter(hasStudentDistinction);

console.log(studentsWithDistinction);