# 41 Arrays

Course time 07:08:27–07:20:17 · [Watch lesson](https://master.dev/courses/web-development-v3/arrays/)

An array is an ordered collection whose elements can be accessed by position. Write an array literal with `[]` and separate its elements with commas. The same array can hold strings, numbers, objects, and other arrays.

## Read elements by index

The first element has index `0`. In a nonempty array, the last index is `length - 1`. The `length` property gives the number of positions. In this example, there is no element at index `7`.

```js
const daysOfTheWeek = [
  "Monday", "Tuesday", "Wednesday", "Thursday",
  "Friday", "Saturday", "Sunday",
];

console.log(daysOfTheWeek[0]);                       // Monday
console.log(daysOfTheWeek[1]);                       // Tuesday
console.log(daysOfTheWeek[daysOfTheWeek.length - 1]); // Sunday
console.log(daysOfTheWeek[7]);                       // undefined
```

## Read the length and build a string

`join()` returns a string made by placing a separator between the elements. The default separator is a comma. `join("")` uses an empty separator. I removed `1` from the lesson’s `primeNumbers` array because it is not prime.

```js
const primeNumbers = [2, 3, 5, 7, 11, 13, 17];

console.log(primeNumbers.length);     // 7
console.log(primeNumbers.join(" | ")); // 2 | 3 | 5 | 7 | 11 | 13 | 17
console.log([2, 3, 5].join(""));       // 235 (string)
```

## Append an object and update a property

`push()` appends to the array. In `courses[0].course`, I select the first array element and then its `course` property. With `courses[0] = ...`, I can replace the whole element.

```js
const courses = [{ teacher: "Brian Holt", course: "Intro to React" }];
const newLength = courses.push({ teacher: "Jen Kramer", course: "CSS" });
courses[0].course = "Intro to Databases";

console.log(newLength);         // 2
console.log(courses[0].course); // Intro to Databases
```

## Work at either end of an array

These four methods mutate the array they are called on. `join()` returns a string and leaves the array intact.

```js
const numbers = [2, 3];
console.log(numbers.push(5));    // 3
console.log(numbers.pop());      // 5
console.log(numbers.shift());    // 2
console.log(numbers.unshift(2)); // 2
console.log(numbers);           // [2, 3]
```

| Method | Operation | Return value |
| --- | --- | --- |
| `push()` | Adds elements at the end | New length |
| `pop()` | Removes the last element | Removed element or `undefined` if empty |
| `shift()` | Removes the first element | Removed element or `undefined` if empty |
| `unshift()` | Adds elements at the start | New length |

## Quiz review

- **What is a JavaScript array?** An ordered collection that can hold elements of different types.
- **How do I access an element by index?** Use `array[index]`. The first index is `0`, and the second is `1`.
- **Which method appends an element?** `push()`. Appending one element increases the length by one.
- **What does `pop()` return?** It returns the last element it removes, or `undefined` if the array is empty.
- **What does `join()` return?** One string with the given separator placed between the elements.
- **Which method removes the first element?** `shift()` removes and returns the first element.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/arrays/)
- [Arrays](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/arrays)
- [MDN Array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
