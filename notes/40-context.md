# 40 Context

Course time 06:52:38–07:08:26 · [Watch lesson](https://master.dev/courses/web-development-v3/context/)

`this` is a value available inside a function. For an ordinary function, start at the call site. In `object.method()`, the method receives the object it was called on as `this`.

## Read the call to find `this`

This shortened address example uses a name and a city. In `person.getAddress()`, `this` is `person`. Calling the same method on `other` reads that object’s data.

```js
const person = {
  name: "Brian Holt",
  location: { city: "Seattle" },
  getAddress() {
    return this.name + " — " + this.location.city;
  },
};

const other = {
  name: "Alex",
  location: { city: "Portland" },
  getAddress: person.getAddress,
};
console.log(person.getAddress()); // Brian Holt — Seattle
console.log(other.getAddress());  // Alex — Portland
```

## Object literals and classes

An object literal creates an object directly. In the brief class example, `class Car` defines a class and `new Car()` creates an instance.

## Call a detached method

Assigning the method to a variable and calling `readName()` supplies no receiver. In strict mode, `this` is `undefined`. Reading `this.name` then throws a `TypeError`.

In non-strict code, a plain call uses the global object as `this`. On a browser page, a missing property on `window` can then produce `undefined`.

```js
"use strict";
const profile = {
  name: "Brian",
  readName() { return this.name; },
};
const readName = profile.readName;
console.log(profile.readName()); // Brian
// console.log(readName());      // TypeError
```

## Bind a receiver with `bind()`

`fn.bind(object)` returns a new function that uses the chosen object as `this` in ordinary calls. `call()` and `apply()` invoke the function immediately with the supplied `this`.

```js
const person = {
  name: "Brian",
  readName() { return this.name; },
};
const boundReadName = person.readName.bind(person);
console.log(boundReadName());                     // Brian
console.log(person.readName.call({ name: "Alex" })); // Alex
```

## Top-level `this` in a browser

At the top level of a classic browser script, `this` is `window`. In the example, `this.scrollY` and `window.scrollY` read the same position. At the top level of a browser ES module, `this` is `undefined`.

An arrow function takes `this` from its enclosing scope. `window` belongs to the browser page. `globalThis` provides access to the global object across environments.

```html
<script>
  console.log(this === window);           // true
  console.log(this.scrollY === scrollY);  // true
</script>
<script type="module">
  console.log(this === undefined);        // true
</script>
```

## Quiz review

- **What is `this` in a method call?** In an ordinary call written as `object.method()`, `this` is the object the method is called on.
- **What happens when I call a detached method?** The call supplies no receiver. In strict mode, `this` is `undefined`.
- **How do I bind `this` for later calls?** `bind()` returns a new function that uses the chosen `this` value.
- **What is the global object of a browser page?** `window`. It is also the top-level `this` in a classic script.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/context/)
- [Context](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/context)
- [MDN this](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this)
- [MDN bind()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)
