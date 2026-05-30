// 8th problem
// custom compose function

function customCompose(...fns) {
  for (const fn of fns) {
    if (typeof fn !== "function") {
      throw new Error("Invalid input: all arguments must be functions");
    }
  }

  return function (value) {
    let result = value;
    for (let i = fns.length - 1; i >= 0; i--) {
      result = fns[i](result);
    }
    return result;
  };
}

const fn1 = (x) => x + 2;
const fn2 = (x) => x * 3;
const fn3 = (x) => x - 1;

const composed = customCompose(fn1, fn2, fn3);
console.log(composed(5)); // Output: 14

// edge case
try {
  customCompose(fn1, "not a function", fn3);
} catch (error) {
  console.error(error.message); // Output: Invalid input: all arguments must be functions
}
