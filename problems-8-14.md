# Advanced JavaScript 

This file explains all assignment problems in a simple style.

## 1) Custom Map
Create your own map function.

- File: map.js
- Function: customMap(array, cb)

Example:

```js
const result = customMap([1, 2, 3], (num) => num * 2);
console.log(result); // [2, 4, 6]
```

## 2) Custom Filter
Create your own filter function.

- File: filter.js
- Function: customFilter(array, cb)

Example:

```js
const result = customFilter([1, 2, 3, 4], (num) => num % 2 === 0);
console.log(result); // [2, 4]
```

## 3) Custom Reduce
Create your own reduce function.

- File: reduce.js
- Function: customReduce(array, cb, initialValue)

Example:

```js
const result = customReduce([1, 2, 3, 4], (acc, num) => acc + num, 0);
console.log(result); // 10
```

## 4) Custom GroupBy
Group objects by a specific key.

- File: groupBy.js
- Function: customGroupBy(array, key)

Example:

```js
const users = [
  { name: "Ali", role: "dev" },
  { name: "Sara", role: "design" },
  { name: "Adam", role: "dev" },
];

console.log(customGroupBy(users, "role"));
```

## 5) Deep Clone
Clone nested arrays and objects.

- File: deepClone.js
- Function: deepClone(original)

Example:

```js
const obj = { a: 1, nested: { b: 2 } };
const copy = deepClone(obj);
copy.nested.b = 100;

console.log(obj.nested.b); // 2
console.log(copy.nested.b); // 100
```

## 6) Once
Run a function only once.

- File: once.js
- Function: customOnce(func)

Example:

```js
const sayHelloOnce = customOnce((name) => `Hello, ${name}!`);
console.log(sayHelloOnce("Alice")); // Hello, Alice!
console.log(sayHelloOnce("Bob"));   // Hello, Alice!
```

## 7) Memoize
Cache function results by input.

- File: memoize.js
- Function: customMemoize(func)

Example:

```js
const square = customMemoize((n) => n * n);
console.log(square(5)); // 25
console.log(square(5)); // from cache
```

## 8) Compose
Compose multiple functions together (right to left).

- File: compose.js
- Function: customCompose(fn1, fn2, fn3)

Example:

```js
const fn1 = (x) => x + 2;
const fn2 = (x) => x * 3;
const fn3 = (x) => x - 1;

const composed = customCompose(fn1, fn2, fn3);
console.log(composed(5)); // 14
```

## 9) Flatten Array
Flatten deeply nested arrays.

- File: flattenArray.js
- Function: flattenArray(array)

Example:

```js
console.log(flattenArray([1, [2, [3, [4]]]])); // [1, 2, 3, 4]
```

## 10) Create Counter
Build counter utility using closures only.

- File: createCounter.js
- Function: createCounter(start)

Example:

```js
const counter = createCounter(10);
console.log(counter.value());     // 10
console.log(counter.increment()); // 11
console.log(counter.decrement()); // 10
console.log(counter.reset());     // 10
```

## 11) Create Secret Holder
Protect private data using closures.

- File: createSecretHolder.js
- Function: createSecretHolder(secret)

Example:

```js
const secret = createSecretHolder("123");
console.log(secret.getSecret()); // 123
secret.setSecret("456");
console.log(secret.getSecret()); // 456
```

## 12) Pipe Async
Create async pipeline utility (left to right).

- File: pipeAsync.js
- Function: pipeAsync(fn1, fn2, fn3)

Example:

```js
const fn1 = async (x) => x + 2;
const fn2 = async (x) => x * 3;
const fn3 = async (x) => x - 1;

const pipeline = pipeAsync(fn1, fn2, fn3);
pipeline(5).then(console.log); // 20
```

## 13) Weird JavaScript
Explain and demonstrate weird JavaScript behaviors:

- this
- hoisting
- closures in loops
- bind / call / apply

- File: weirdJavaScript.js

## 14) Final Boss - Event Emitter
Build a small event emitter system.

- File: eventEmitter.js
- API:
  - on(eventName, callback)
  - emit(eventName, data)
  - off(eventName, callback)

Example:

```js
const emitter = createEventEmitter();

function onLogin(data) {
  console.log("User logged in:", data);
}

emitter.on("login", onLogin);
emitter.emit("login", { id: 1, name: "Ali" });
emitter.off("login", onLogin);
```

---

## Quick Run Commands

```bash
node map.js
node filter.js
node reduce.js
node groupBy.js
node deepClone.js
node once.js
node memoize.js
node compose.js
node flattenArray.js
node createCounter.js
node createSecretHolder.js
node pipeAsync.js
node weirdJavaScript.js
node eventEmitter.js
```
