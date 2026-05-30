// Advanced JavaScript Nightmare Assignment

// first problem
// Custom map array function

function customMap(array, cb) {
  if (array instanceof Array && typeof cb === "function") {
    const newResult = [];
    for (let i = 0; i < array.length; i++) {
      let callback = cb(array[i], i, array);
      newResult.push(callback);
    }
    return newResult;
  }else {
    throw new Error("Invalid input: array must be an array and cb must be a function");
  }
}


const arr = [1, 2, 3, 4, 5];

const result = customMap(arr, (num) => num * 2);
console.log(result); // Output: [2, 4, 6, 8, 10]
// edge case
try {
  customMap("not an array", (num) => num * 2);
} catch (error) {
  console.error(error.message); // Output: Invalid input: array must be an array and cb must be a function
}
