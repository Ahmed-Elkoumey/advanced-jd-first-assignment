// 4th problem
// custom groupBy

function customGroupBy(array, key) {
    const result = {};
  if (array instanceof Array && typeof key === "string") {
    for (let i = 0; i < array.length; i++) {
      let cachedKey = array[i][key];

      if (cachedKey) {

        if (!result[cachedKey]) {
          result[cachedKey] = [];
        }

        result[cachedKey].push(array[i]);
      }
    }
  } else {
    throw new Error(
      "Invalid input: array must be an array and key must be a string",
    );
  }

    return result;
}


const arr = [
  { name: "ali", age: 25,job: "developer" },
  { name: "ahmed", age: 30 ,job: "designer"},
  { name: "Adham", age: 25,job: "developer" },
];
const groupedByJob = customGroupBy(arr, "job");
console.log(groupedByJob);
// Output:  {
//   'developer': [ { name: 'ali', age: 25, job: 'developer' }, { name: 'Adham', age: 25, job: 'developer' } ],
//   'designer': [ { name: 'ahmed', age: 30, job: 'designer' } ]
// }


// edge case
try {
  customGroupBy("not an array", "job");
} catch (error) {
  console.error(error.message); // Output: Invalid input: array must be an array and key must be a string
}
