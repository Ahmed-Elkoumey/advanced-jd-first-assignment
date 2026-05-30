// 14th problem
// custom event emitter system

function createEventEmitter() {
  const events = {};

  return {
    on(eventName, callback) {
      if (typeof callback !== "function") {
        throw new Error("Invalid input: callback must be a function");
      }

      if (!events[eventName]) {
        events[eventName] = [];
      }

      events[eventName].push(callback);
    },

    emit(eventName, data) {
      if (!events[eventName]) {
        return;
      }

      for (const callback of events[eventName]) {
        callback(data);
      }
    },

    off(eventName, callback) {
      if (!events[eventName]) {
        return;
      }

      events[eventName] = events[eventName].filter((cb) => cb !== callback);
    },
  };
}

const emitter = createEventEmitter();

function onLogin(data) {
  console.log("User logged in:", data);
}

emitter.on("login", onLogin);
emitter.emit("login", { id: 1, name: "Ali" }); // Output: User logged in: { id: 1, name: 'Ali' }

emitter.off("login", onLogin);
emitter.emit("login", { id: 2, name: "Ahmed" }); // Output: nothing

// edge case
try {
  emitter.on("login", "not a function");
} catch (error) {
  console.error(error.message); // Output: Invalid input: callback must be a function
}
