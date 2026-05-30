// 12th problem
// custom pipe async function

function pipeAsync(...fns) {
  for (const fn of fns) {
    if (typeof fn !== "function") {
      throw new Error("Invalid input: all arguments must be functions");
    }
  }

  return async function (value) {
    let result = value;
    for (const fn of fns) {
      result = await fn(result);
    }
    return result;
  };
}

const fn1 = async (x) => x + 2;
const fn2 = async (x) => x * 3;
const fn3 = async (x) => x - 1;

const asyncPipeline = pipeAsync(fn1, fn2, fn3);

asyncPipeline(5).then((result) => {
  console.log(result); // Output: 20
});

// edge case
try {
  pipeAsync(fn1, "not a function", fn3);
} catch (error) {
  console.error(error.message); // Output: Invalid input: all arguments must be functions
}
