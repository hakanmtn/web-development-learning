# 38 Builtins

Course time 06:21:51–06:36:15 · [Watch lesson](https://master.dev/courses/web-development-v3/builtins/)

JavaScript provides built-in methods for strings, numbers, and time. In `text.toLowerCase()`, the dot accesses the method and the parentheses call it. `Math.round()` and `Date.now()` are called directly on `Math` and `Date`.

## Change letter case

`toLowerCase()` returns a lowercase string and `toUpperCase()` returns an uppercase string. I can store the result or use it directly.

```js
const text = "JaVaScRiPt";
console.log(text.toLowerCase());  // javascript
console.log("hello".toUpperCase()); // HELLO
```

## Discover methods and extract text

When I type `text.` in VS Code, IntelliSense suggests available methods and properties. The method signature shows which arguments I can pass.

`substring(start, end)` uses zero-based indexes. The start is inclusive and the end is exclusive. Omitting the end takes the rest of the string. I store the return value when I need it later.

```js
const greeting = "hi my name is Brian";
const introduction = greeting.substring(3);
console.log(introduction);             // my name is Brian
console.log(greeting.substring(3, 5)); // my
console.log(greeting.substring(3, 13)); // my name is
```

## Round numbers and generate a random value

`Math.round()` returns the nearest integer. `Math.floor()` returns the greatest integer at or below the input, and `Math.ceil()` returns the smallest integer at or above it.

```js
const number = 5.3;
const rounded = Math.round(number);
console.log(rounded);                 // 5
console.log(Math.floor(5.999999));    // 5
console.log(Math.ceil(5.1));           // 6
console.log(Math.floor(-5.3));         // -6
console.log(Math.random());           // 0 <= x < 1
```

The lesson page logs `number`, which displays `5.3`. Here I log `rounded` to display the computed result. `Math.random()` returns a pseudorandom number with 0 included and 1 excluded.

## Search within a string

`includes()` returns `true` when the search string is present and `false` otherwise. It is case-sensitive and can match part of a word.

```js
console.log("The lazy dog".includes("cute")); // false
console.log("The cute dog".includes("cute")); // true
console.log("execute".includes("cute"));      // true
console.log("Cute dog".includes("cute"));     // false
```

## Read a timestamp

`Date.now()` returns the current time as milliseconds since the Unix epoch (January 1, 1970, 00:00:00 UTC). Dividing by `1_000` expresses the timestamp in seconds.

```js
const nowInMs = Date.now();
console.log(nowInMs);
console.log(nowInMs / 1_000);
console.log(new Date(nowInMs).toISOString());
```

## Quiz review

- **Which method lowercases a string?** `toLowerCase()` returns the lowercase string.
- **Which VS Code feature suggests available methods?** IntelliSense shows suggestions when I type `.` after a value.
- **How do I extract part of a string?** Use `substring()`. In the example, `substring(3, 5)` returns `my`.
- **How do I check whether a string contains another string?** Use `includes()`. For example, `"execute".includes("cute")` returns `true`.
- **Which `Math` methods round numbers?** `round()` rounds to the nearest integer, `floor()` rounds down, and `ceil()` rounds up.
- **What unit does `Date.now()` use?** It returns milliseconds since the Unix epoch.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/builtins/)
- [Builtins](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/builtins)
- [MDN String](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String)
- [MDN Math](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math)
- [MDN Date.now()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now)
- [VS Code IntelliSense](https://code.visualstudio.com/docs/editing/intellisense)
