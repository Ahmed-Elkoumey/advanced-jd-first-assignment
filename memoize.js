// 7th problem
// custom memoize function

function customMemoize(func) {
  if (typeof func === "function") {
    const cache = {};
    return function(...args) {
      const key = JSON.stringify(args);
      if (cache[key]) {
        return cache[key];
      } else {
        const result = func(...args);
        cache[key] = result;
        return result;
      }
    };
  }else{
    throw new Error("Invalid input: func must be a function");
  }
}


// Example usage:
const factorial = customMemoize((n) => {
  if (n === 0) return 1;
  return n * factorial(n - 1);
});

console.log(factorial(5)); // Output: 120
console.log(factorial(6)); // Output: 720 