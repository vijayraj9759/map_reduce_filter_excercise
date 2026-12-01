const add = function (a, b) {
  return a + b;
}

const additionOfArray = function (array) {
  return array.reduce(add, 0);
}

const numbers = [
  [1, 2, 3],
  [4, 5],
  [6, 7, 8, 9],
];

const sum = numbers.map(additionOfArray);

console.log(sum); 