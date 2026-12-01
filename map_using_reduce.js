const reduce = function (array, reducer, init) {
  let accumulator = init;

  for (const element of array) {
    accumulator = reducer(accumulator, element);
  }

  return accumulator;
};

const double = function (number) {
  return number * 2;
}
const square = function (number) {
  return number * number;
}

const map = function (array, mapper) {
  return reduce(array, function (accumulator, number) {
    accumulator.push(mapper(number));
    return accumulator;
  }, [])
};

const array = [1, 2, 3, 4, 5];

const doubledArray = map(array, double);
const squaredArray = map(array, square);

console.log(doubledArray);
console.log(squaredArray);