// 13th problem
// weird JavaScript behaviors

console.log("--- this keyword ---");
const user = {
  name: "Ali",
  normalFunc: function () {
    console.log("normalFunc this.name:", this.name);
  },
  arrowFunc: () => {
    console.log("arrowFunc this.name:", this?.name);
  },
};

user.normalFunc(); // Output: Ali
user.arrowFunc(); // Output: undefined (arrow does not have its own this)

console.log("\n--- hoisting ---");
console.log(hoistedVar); // Output: undefined
var hoistedVar = "I am var";

// console.log(notHoistedLet); // ReferenceError if uncommented
let notHoistedLet = "I am let";
console.log(notHoistedLet); // Output: I am let

console.log("\n--- closures in loops ---");
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var loop:", i), 0);
}

for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let loop:", j), 0);
}

console.log("\n--- bind / call / apply ---");
function introduce(city, country) {
  console.log(`My name is ${this.name}, from ${city}, ${country}`);
}

const person = { name: "Ahmed" };

introduce.call(person, "Cairo", "Egypt");
introduce.apply(person, ["Alex", "Egypt"]);

const boundIntroduce = introduce.bind(person, "Giza", "Egypt");
boundIntroduce();
