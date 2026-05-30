// 6th problem 
// custom once function

function customOnce(func) {
    if (typeof func === "function") {
   let called = false;
    let result;
    return function(...args) {
      if (!called) {
        result = func(...args);
        called = true;
      }
      return result;
    };
    }else {
        throw new Error("Invalid input: func must be a function");
    }
}

// Example usage:
const sayHelloOnce = customOnce((name) => `Hello, ${name}!`);
console.log(sayHelloOnce("Alice")); // Output: Hello, Alice!
console.log(sayHelloOnce("Bob"));   // Output: Hello, Alice! (same result, function not called again)
// edge case
try {
  customOnce("not a function");
} catch (error) {
  console.error(error.message); // Output: Invalid input: func must be a function
}