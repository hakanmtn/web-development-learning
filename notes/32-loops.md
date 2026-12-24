# 32 Loops

Course time 05:27:03–05:44:39 · [Watch lesson](https://master.dev/courses/web-development-v3/loops/)

A loop runs the same block repeatedly. When I read a loop, I look for its starting value, the condition that keeps it running, and what changes on each iteration.

## Use let for a counter

`guests = guests + 1` reads the current value and assigns the result back to the same variable. I use `let` for a counter I reassign each time. Reassigning a `const` binding throws a `TypeError`.

## while checks the condition before each iteration

`while` runs the body while its condition is truthy. A falsy result on the first check means zero iterations. In this example, the last increment happens at `9`. On the next check, `10 < 10` is false and the loop ends.

```js
let guests = 0;
while (guests < 10) {
  guests += 1;
}
console.log(guests); // 10
```

With `console.log` outside the loop I see one result. Moving it to the end of the body logs the values from `1` through `10`.

## Why a loop can run forever

If the counter starts at `20`, the test is `guests > 10`, and the counter increases each time, the test stays true. With no other exit, the loop never ends. I check whether each update moves the counter toward the stopping point.

## Compound assignments and increment operators

| Operator | Effect on a numeric variable |
| --- | --- |
| `+=` | Adds and assigns back |
| `-=` | Subtracts and assigns back |
| `*=` | Multiplies and assigns back |
| `/=` | Divides and assigns back |
| `**=` | Raises to a power and assigns back |
| `++` | Increments by one |
| `--` | Decrements by one |

For a numeric counter, `x += 1` updates it just like `x = x + 1`. As standalone statements, `x++` and `++x` leave the counter at the same value. In a larger expression, `x++` yields the old value and `++x` yields the new value. The same prefix and postfix rule applies to `--`.

## The three parts of a for loop

A typical `for` header puts initialization, the continuation condition, and the update together. `let i = 0` runs once, `i < 10` is tested before each iteration, and `i++` runs after the body. A `while` header holds the condition. I write the initialization and update separately when I use a counter with `while`.

```js
let arrivals = 0;
for (let i = 0; i < 10; i++) {
  arrivals += 1;
}
console.log(arrivals); // 10
```

Here the body runs with `i` from `0` through `9`. The video uses `i < 10`. The written lesson uses `i <= 10`, which includes `10` and logs `11`.

## Start at zero or count down

`0` is a common starting value and the first array index in JavaScript. I can count down with `for (let i = 10; i > 0; i--)`. The body then runs with values from `10` down to `1`.

## Quiz review

- **Why use `let` for the counter?** `let` allows reassignment. Reassigning a `const` binding throws an error.
- **When does `while` run its body?** While the condition is truthy. A falsy first test skips the body entirely.
- **What can cause an infinite loop?** The test stays true and nothing else exits the loop. Updating a counter in the wrong direction can cause this.
- **What are the three parts of a typical `for` header?** Initialization once, the condition before each iteration, and the update after the body.
- **How do `for` and `while` headers differ?** `for` groups the three parts in its header. The `while` header contains the condition.
- **What do `+=` and the other shorthand operators do?** `+=` adds and assigns back. `-=`, `*=`, `/=`, and `**=` assign the result of their respective operation. `++` and `--` change the value by one.
- **What is a common starting value for `i`?** `0`, which is also the first index of an array.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/loops/)
- [Loops course page](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/loops)
