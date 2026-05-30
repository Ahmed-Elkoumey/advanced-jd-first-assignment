// 10th problem
// create counter using closures

function createCounter(start = 0) {
  if (typeof start !== "number") {
    throw new Error("Invalid input: start must be a number");
  }

  let count = start;

  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    value() {
      return count;
    },
    reset() {
      count = start;
      return count;
    },
  };
}

const counter = createCounter(10);
console.log(counter.value()); // Output: 10
console.log(counter.increment()); // Output: 11
console.log(counter.decrement()); // Output: 10
console.log(counter.reset()); // Output: 10

// edge case
try {
  createCounter("10");
} catch (error) {
  console.error(error.message); // Output: Invalid input: start must be a number
}
