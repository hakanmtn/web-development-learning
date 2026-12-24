# 31 Control Flow

Course time 05:17:15–05:27:02 · [Watch lesson](https://master.dev/courses/web-development-v3/control-flow/)

Control flow determines which code runs when the program evaluates a condition. I use these examples to trace a decision from the condition to the block that runs.

## if, else, and code blocks

`if (...)` evaluates the expression in parentheses. A truthy result runs the `if` block. A falsy result runs the optional `else` block. Curly braces `{ }` group the statements that belong to a branch.

A condition can be a boolean variable or an expression such as `2 + 2 === 4`. JavaScript interprets the result as a boolean. For example, `0` is falsy, and the nonempty string `"false"` is truthy.

```js
const skyIsBlue = true;

if (skyIsBlue) {
  console.log("The sky is blue.");
} else {
  console.log("The sky is gray.");
}
```

## Assignment and equality

`=` assigns a value. `===` checks strict equality and returns `false` for operands of different types. `==` can apply type coercion during comparison. I default to `===` to avoid unexpected conversions.

```js
console.log(2 + 2 === 4);   // true
console.log(4 == "4");     // true
console.log(4 === "4");    // false
console.log(false == 0);   // true
console.log(false === 0);  // false
```

## Check conditions in order with else if

Conditions are tested from top to bottom. The first matching block runs and the remaining branches are skipped. A value of `0` satisfies both tests and takes the first branch. A value of `3` takes the second branch, and `10` takes the final branch.

```js
let friends = 3;

if (friends === 0) {
  console.log("lots of nachos");
} else if (friends <= 4) {
  console.log("play Mario Kart");
} else {
  console.log("dance music");
}
```

## Comparison operators

| Operator | Meaning |
| --- | --- |
| `<` | Less than |
| `<=` | Less than or equal to |
| `>` | Greater than |
| `>=` | Greater than or equal to |
| `===` | Strict equality |
| `!==` | Strict inequality |

Both `4 <= 4` and `4 !== "4"` evaluate to `true`.

## Optional else and boundary values

If every condition is falsy and there is no `else`, execution continues after the chain. The test `<= 4` includes the boundary `4` as well as an unexpected input such as `-1`. I also check the lower bound if the branch needs to cover only 1–4 guests.

## Quiz review

- **How can `==` and `===` give different results?** `==` can coerce types. `4 == "4"` is true and `4 === "4"` is false.
- **How does an `if` evaluate its condition?** It runs the `if` block for a truthy result. It runs the optional `else` block for a falsy result.
- **What do the curly braces group?** The statements that run when that branch is selected.
- **Which block runs in an `else if` chain?** The block for the first truthy condition, checked from top to bottom.
- **Which comparison operators did the lesson cover?** `<`, `<=`, `>`, `>=`, `===`, and `!==`.
- **What happens if no condition matches and there is no `else`?** Execution continues after the conditional.
- **What does the example log for `friends = 3`?** `play Mario Kart`. The first test `3 === 0` fails and the next test `3 <= 4` passes.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/control-flow/)
- [Control Flow course page](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/control-flow)
