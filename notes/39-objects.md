# 39 Objects

Course time 06:36:16–06:52:37 · [Watch lesson](https://master.dev/courses/web-development-v3/objects/)

Objects group related information. A property key is the name used to look it up. Its value is the data stored under that name.

## Create an object

An object literal is written inside `{}`. In `name: "Brian"`, `name` is the key and `"Brian"` is its value. Different keys can store the same value. If an ordinary data property is listed twice, the last value is kept.

```js
const person = { name: "Brian", city: "Seattle", wantsTacos: true };
console.log(person.name);                     // Brian
console.log(({ city: "Seattle", city: "Portland" }).city); // Portland
```

## Read properties with dot and bracket notation

`person.city` and `person["city"]` read the same property. When the key comes from a variable, I use `person[key]`. `person.key` looks up the literal property name `"key"`.

```js
const profile = { city: "Seattle" };
const key = "city";

console.log(profile.city);     // Seattle
console.log(profile["city"]);  // Seattle
console.log(profile[key]);     // Seattle
console.log(profile.key);      // undefined
console.log(profile.country);  // undefined
```

Reading a missing property on an existing object gives `undefined`. In `profile[city]`, an undeclared `city` causes a `ReferenceError` while JavaScript evaluates the key.

## Pass an object to a function

I pass a person’s details in one argument. The function reads `ageRange` to select a recommendation.

```js
function suggestMusic(person) {
  if (person.ageRange === "25-35") return "Daft Punk";
  if (person.ageRange === "65-75") return "Johnny Cash";
  return "David Bowie";
}

console.log(suggestMusic({ name: "Angie", ageRange: "25-35" }));
console.log(suggestMusic({ name: "Francesca", ageRange: "65-75" }));
console.log(suggestMusic({ name: "Alex", ageRange: "36-45" }));
```

The output is `Daft Punk`, `Johnny Cash`, and `David Bowie`, in that order.

## Define a method on an object

A property can hold a function. `speak() { ... }` is method shorthand. `speak: function () { ... }` also creates a callable property.

```js
const dog = {
  name: "Luna",
  speak() {
    return "woof woof";
  },
};

console.log(dog.speak()); // woof woof
```

## Read nested objects

A property can hold another object. `person.name.first` first reads the `name` object and then its `first` property.

```js
const person = {
  name: { first: "Brian", last: "Holt" },
  location: { city: "Seattle", state: "Washington" },
};
console.log(person.name.first);     // Brian
console.log(person.location.state); // Washington
```

## Familiar objects

`log()`, `info()`, and `error()` are methods on `console`. `Math.floor()` is also a method call. `Math.PI` is a numeric property.

## Quiz review

- **How do I write an object literal?** Use curly braces, as in `const person = { name: "Brian" };`.
- **How do a key and a value differ?** `name` identifies the property. `"Brian"` is the value stored under that key.
- **What happens if I repeat a data property key?** The last value overwrites the earlier one.
- **How do I read a property whose key is stored in a variable?** Use square brackets. If `key` holds `"city"`, `profile[key]` gives the same value as `profile["city"]`.
- **What happens when I read a missing property?** In the example, `profile.country` evaluates to `undefined`.
- **Can an object property hold a function?** Yes. In the example, `dog.speak()` calls that method.
- **How do I read a nested property?** Follow the keys in order. `person.location.state` returns `"Washington"`.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/objects/)
- [Objects](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/objects)
- [MDN Object initializer](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Object_initializer)
- [MDN Property accessors](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Property_accessors)
