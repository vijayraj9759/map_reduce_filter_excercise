const add = function (a, b) { return a + b; }

const marks = [23, 5, 21, 5, 2, 53, 2];

const totalMarks = marks.reduce(add, 0);

console.log(totalMarks);
