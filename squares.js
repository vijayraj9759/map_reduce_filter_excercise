const square = function (n) {
  return n * n;
}

const numbers = [1, 2, 3, 4, 5];

const squaresOfNumbers = numbers.map(square);

console.log(squaresOfNumbers);