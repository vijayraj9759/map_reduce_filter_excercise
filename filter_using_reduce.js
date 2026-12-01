const reduce = function (array, reducer, init) {
  let accumulator = init;

  for (const element of array) {
    accumulator = reducer(accumulator, element);
  }

  return accumulator;
};

const isEven = function (number) {
  return number % 2 === 0;
}

const isStringLongerThan5 = function (string) {
  return string.length > 5;
}

const filter = function (array, predicate) {
  return reduce(array, function (accumulator, number) {
    if (predicate(number)) accumulator.push(number);
    return accumulator;
  }, [])
};

const array = [1, 2, 3, 4, 5];
const array1 = [1, 7, 3, 9, 5];
const emptyArray = [];
const strings = ["Vijay raj", "Saw", "Raja", "Pawan Kumar"];

const evenNumbers = filter(array, isEven);
const arrayWithEvenNumbers = filter(array1, isEven);
const stringsMoreThan5 = filter(strings, isStringLongerThan5);
const emptyNumbers = filter(emptyArray, isEven);

console.log(evenNumbers);
console.log(stringsMoreThan5);
console.log(arrayWithEvenNumbers);
console.log(emptyNumbers);