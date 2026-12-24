# 35 Functions

Course time 05:54:39–06:05:11 · [Watch lesson](https://master.dev/courses/web-development-v3/functions/)

A function is a reusable piece of code that performs a task. I define the logic once and call it with different inputs as needed.

## Define and call a function

`function addTwo(number)` defines the function. `addTwo(5)` runs the body and `return` supplies the number assigned to `finalAnswer`. The name `addTwo` refers to the function itself. I use empty `()` for a call without arguments.

```js
function addTwo(number) {
  return number + 2;
}

const finalAnswer = addTwo(5);
console.log(finalAnswer); // 7
console.log(addTwo(10)); // 12
```

## Parameters, arguments, and their order

A parameter is an input name in the definition. An argument is a value supplied in the call. Here `firstName` and `lastName` are parameters, and `'Ada'` and `'Lovelace'` are arguments. Values are matched by position.

```js
function greet(firstName, lastName) {
  return `Hello, ${firstName} ${lastName}!`;
}

console.log(greet('Ada', 'Lovelace'));
// Hello, Ada Lovelace!
```

## Return a value or log a message

`return` gives the result to the calling code. I can store it or pass it to another call. An ordinary function that logs a message and finishes without returning a value evaluates to `undefined` when called.

## Three ways to write a function

`bark` is a function declaration, `meow` is a function expression assigned to a variable, and `chirp` is an arrow function using the `=>` syntax introduced in ES2015. I use `()` to call all three examples.

```js
function bark() {
  console.log('woof');
}

const meow = function () {
  console.log('meow');
};

const chirp = () => {
  console.log('chirp');
};

bark();  // woof
meow();  // meow
chirp(); // chirp
```

## Store a function in a variable

I can store a function expression using `const`, `let`, or `var`. I use `const` when I plan to keep the same binding and `let` when I need to reassign it.

## Quiz review

- **What is a function?** Reusable code that performs a task when called.
- **What are the three forms shown in the lesson?** A function declaration, a function expression, and an arrow function using `=>`.
- **What are parameters and arguments?** A parameter is an input name in the definition. An argument is the value supplied in the call.
- **How do I call a function?** Use parentheses as in `addTwo(5)` or `bark()`.
- **Which declaration keywords can store a function?** `const`, `let`, and `var`.
- **What does it mean to return a value?** Provide a result to the calling code. For example, `addTwo(5)` evaluates to `7`.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/functions/)
- [Functions](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/functions)
