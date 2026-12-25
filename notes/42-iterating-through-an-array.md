# 42 Iterating Through an Array

Course time 07:20:18–07:25:47 · [Watch lesson](https://master.dev/courses/web-development-v3/iterating-through-an-array/)

A `for` loop with an index and the `forEach()` method can both apply an action to every array element. Here they log the same five cities in array order.

## Loop through indexes with `for`

`i` starts at zero and increases by one after each pass. The condition `i < cities.length` stops the loop when `i` reaches `5`. `console.log(i, cities[i])` logs the index and city in one call.

```js
const cities = [
  "Seattle", "San Francisco", "Salt Lake City", "Amsterdam", "Hong Kong",
];

for (let i = 0; i < cities.length; i++) {
  console.log(i, cities[i]);
}

console.log(cities[4]); // Hong Kong
console.log(cities[5]); // undefined
```

The fifth element is `cities[4]`. Using `<=` also makes the loop try to read `cities[5]`.

## Pass a function to `forEach()`

`forEach()` calls the supplied function for each present element. It passes the element first and its index second. `logCity` passes the function itself. I can also define the function inside the call.

```js
// Use the cities array above.
let timesCalled = 0;
function logCity(city, index) {
  console.log(index, city);
  timesCalled++;
}
cities.forEach(logCity);
console.log(timesCalled); // 5

cities.forEach(function (city, index) {
  console.log(index, city);
});
```

## Quiz review

- **What two ways of traversing an array does the lesson show?** A `for` loop with an index and the `forEach()` method.
- **What is the starting index and loop condition?** Start `i` at `0` and continue while `i < cities.length`.
- **What is the result of `cities[cities.length]`?** `undefined`. The last element is at `cities.length - 1`.
- **How do I log two values in one call?** Separate the arguments with a comma, as in `console.log(i, cities[i])`.
- **How often does `forEach()` call the function here?** Five times, passing the current city to each call.
- **Which programming paradigm is associated with passing functions as arguments?** Functional programming. In JavaScript, functions can be passed around as values.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/iterating-through-an-array/)
- [Arrays](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/arrays)
- [MDN forEach()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach)
