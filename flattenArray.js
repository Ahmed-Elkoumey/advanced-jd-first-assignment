// 9th problem
// custom flatten array function

function flattenArray(array) {
  if (!(array instanceof Array)) {
    throw new Error("Invalid input: array must be an array");
  }

  const result = [];

  for (const item of array) {
    if (item instanceof Array) {
      const flatPart = flattenArray(item);
      for (const value of flatPart) {
        result.push(value);
      }
    } else {
      result.push(item);
    }
  }

  return result;
}

const nested = [1, [2, [3, [4]]]];
console.log(flattenArray(nested)); // Output: [1, 2, 3, 4]

// edge case
try {
  flattenArray("not an array");
} catch (error) {
  console.error(error.message); // Output: Invalid input: array must be an array
}
