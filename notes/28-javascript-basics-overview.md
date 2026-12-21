# 28 JavaScript Basics Overview

Course time 04:45:04–04:59:42 · [Watch lesson](https://master.dev/courses/web-development-v3/javascript-basics-overview/)

Brian’s first JavaScript example calculates yearly rent from a monthly amount. He then introduces variable declarations, uses the developer console to try expressions, and loads a JavaScript file from HTML.

## Calculate yearly rent

The statements run in order in this example. `monthlyRent` holds the monthly amount. `*` multiplies it by 12, and `console.log()` prints the result stored in `yearlyRent`. Change the monthly amount to `600` and run the code again to get `7200`.

```js
const monthlyRent = 500;
const yearlyRent = monthlyRent * 12;
console.log(yearlyRent); // 6000
```

The lesson’s interactive runner may also show `undefined`. `6000` is what the call logs. `undefined` is the return value of `console.log()`.

## Declare variables with const and let

A variable declared with `const` cannot be reassigned. After the `const` declaration, `monthlyRent = 1` throws an error. Use `let` when reassignment is needed. Brian uses `const` by default. `var` is still valid and commonly seen in older code. ES2015 (ES6) introduced `const` and `let`.

```js
let monthlyRent = 500;
monthlyRent = 600;
console.log(monthlyRent * 12); // 7200
```

## Name variables and end statements

`monthlyRent` and `yearlyRent` use camelCase. The first word starts lowercase, and subsequent words start with a capital letter. It is a common JavaScript naming convention. Reserved words such as `const`, `var`, `for`, and `if` cannot be used as variable names.

A semicolon marks the end of a statement. JavaScript can insert semicolons automatically in some places. In the examples, Brian puts each statement on its own line and ends it with `;`.

## Try expressions in the console

Right-click the page, choose Inspect, and open the Console tab. Enter an expression such as `500 * 12` to see its result immediately. REPL stands for Read–Eval–Print–Loop. The console reads the input, evaluates it, shows the result, and waits for another input.

## Run a JavaScript file from HTML

The experiment puts `index.html` and `experiments.js` in the same folder. The `<script>` line below loads the file. Open `index.html` to see the heading on the page and the message from `console.log("hello from experiments");` in the Console.

```html
<script src="./experiments.js"></script>
```

## Quiz review

- **What does `const` indicate?** The declared variable cannot be reassigned.
- **What naming convention is typical for multi-word variable names?** camelCase, as in `monthlyRent`.
- **Which symbol means multiplication in JavaScript?** The asterisk (`*`). `500 * 12` evaluates to `6000`.
- **Which declarations are recommended for new variables?** Use `const` by default and `let` for variables that may be reassigned. Older code may use `var`.
- **What does REPL stand for?** Read–Eval–Print–Loop. It lets you enter code and see the result immediately.
- **What does `console.log()` do?** It logs the supplied value to the developer console.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/javascript-basics-overview/)
