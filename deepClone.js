// 5th problem
// custom deep clone

function deepClone(original) {
  if (original === null || typeof original !== "object") {
    return original;
  }

  if (Array.isArray(original)) {
    const newArray = [];
    for (let i = 0; i < original.length; i++) {
      newArray =  [...newArray, deepClone(original[i])];
    }
    return newArray;
  }

  const newObj = {};
  for (const key in original) {
    if (original.hasOwnProperty(key)) {
      newObj[key] = deepClone(original[key]);
    }
  }
  return newObj;
}

const obj = {
  name: undefined,
  age: 25,
  hobbies: ["coding", "gaming"],
  address: {
    city: "Cairo",
    country: "Egypt",
  },
};
const clonedObj = deepClone(obj);
clonedObj.name = "Ahmed";
clonedObj.hobbies.push("reading");
clonedObj.address.city = "Alexandria";
console.log('original', obj);
console.log('cloned', clonedObj);

// Output with edge case:
// original { name: undefined, age: 25, hobbies: [ 'coding', 'gaming' ], address: { city: 'Cairo', country: 'Egypt' } }
// cloned { name: 'Ahmed', age: 25, hobbies: [ 'coding', 'gaming', 'reading' ], address: { city: 'Alexandria', country: 'Egypt' } }

