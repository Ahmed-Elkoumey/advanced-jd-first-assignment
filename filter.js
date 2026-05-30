// // first problem
// custom filter


function customFilter(array, cb) {
  if (array instanceof Array && typeof cb === "function") {
    const newResult = [];
    for (let i = 0; i < array.length; i++) {
      let callback = cb(array[i], i, array);

      if (callback) {
        newResult.push(array[i]);
      }
    }
    return newResult;
  } else {
    throw new Error(
      "Invalid input: array must be an array and cb must be a function",
    );
  }
}

const arr = [1, 2, 3, 4, 5];

const result = customFilter(arr, (num) => num % 2 === 0);
console.log(result); // Output: [2, 4]

// edge case

try {
  customFilter("not an array", (num) => num % 2 === 0);
} catch (error) {
  console.error(error.message); // Output: Invalid input: array must be an array and cb must be a function
}
