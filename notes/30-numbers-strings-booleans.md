# 30 Numbers, Strings & Booleans

Course time 05:06:55–05:17:14 · [Watch lesson](https://master.dev/courses/web-development-v3/numbers-strings-booleans/)

This lesson covers three types: strings for text, booleans for true-or-false values, and numbers for numeric values. JavaScript is dynamically typed, so I can declare a variable without writing a type annotation.

## Strings and quotation marks

`"Brian Holt"`, `"25"`, and `""` are strings. Text can contain letters, digits, whitespace, or emoji. I can use single or double quotes and close with the same kind I opened with.

## Escape characters and use backticks

A backslash escapes a quote that matches the surrounding quotes. Two backslashes in the source produce one backslash in the result. A backtick-delimited string can span several lines directly.

```js
console.log('That\'s JavaScript.'); // That's JavaScript.
console.log("A\\B");                // A\B
```

## Join strings with + or a template literal

When I join strings with `+`, I supply the spaces explicitly. A template literal uses backticks and inserts the value of each expression inside `${...}`. Both statements below produce the same greeting.

```js
const firstName = "Brian";
const lastName = "Holt";
console.log("Hello " + firstName + " " + lastName);
console.log(`Hello ${firstName} ${lastName}`);
```

## Booleans

A boolean is either `true` or `false`. In `let isSkyGreen = false;`, the unquoted `false` is a boolean. `"false"` is a string containing the word false.

## Numbers and floating-point precision

Both `25` and `10.5` have the JavaScript `number` type. Decimal literals use a dot. Some decimal values are represented approximately in binary, so a calculation can differ slightly from the expected decimal result. For example, `0.1 + 0.2` shows `0.30000000000000004` in the console.

## Quiz review

- **Which three delimiters can I use to write strings in JavaScript?** Double quotes, single quotes, or backticks.
- **What is string concatenation?** Joining strings with `+`. In `"Hello " + firstName`, the space comes from the first string.
- **What is a template literal?** A backtick-delimited string expression. It can insert values through placeholders such as `${firstName}`.
- **How does JavaScript represent integers and decimals in the lesson?** The examples `25` and `10.5` both use the `number` type.
- **Which values can a boolean have?** `true` or `false`. The quoted value `"false"` is a string.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/numbers-strings-booleans/)
