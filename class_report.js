const add = function (a, b) {
  return a + b;
}

const calculateAverage = function (student) {
  const totalMarks = student.marks.reduce(add, 0);
  const average = totalMarks / 3;

  return { ...student, average };
}

const isPassed = function (student) {
  return student.average > 50;
}

const getName = function (student) {
  return student.name;
}


const students = [
  { name: "Amit", marks: [75, 80, 90] },
  { name: "Priya", marks: [30, 35, 40] },
  { name: "Rahul", marks: [85, 90, 95] },
  { name: "Neha", marks: [45, 50, 55] },
];

const passedStudents = students.map(calculateAverage).filter(isPassed).map(getName);

console.log(passedStudents);