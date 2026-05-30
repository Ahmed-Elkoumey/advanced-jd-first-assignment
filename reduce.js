// 3rd problem
// custom reduce

function customReduce(array, cb, initialValue) {
  if (array instanceof Array && typeof cb === "function") {
    let accumulator = initialValue;
    for (let i = 0; i < array.length; i++) {
      accumulator = cb(accumulator, array[i], i, array);
    }
    return accumulator;
  } else {
    throw new Error(
      "Invalid input: array must be an array and cb must be a function",
    );
  }
}

const arr = [1, 2, 3, 4, 5];
const result = customReduce(arr, (acc, num) => acc + num, 0);
console.log(result); // Output: 15

// edge case
try {
  customReduce("not an array", (acc, num) => acc + num, 0);
} catch (error) {
  console.error(error.message); // Output: Invalid input: array must be an array and cb must be a function
}