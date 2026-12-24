# 33 Loop Exercise

Course time 05:44:40–05:48:27 · [Watch lesson](https://master.dev/courses/web-development-v3/loop-exercise/)

In this exercise I use a loop in `experiments.js` to build one string containing a specified number of copies of a character. I append one copy per iteration and print the finished string once.

## My while loop solution

`character` holds the text to append and `timesToRepeat` holds the repeat count. `i` starts at zero and `output` starts as an empty string.

```js
let character = 'h';
const timesToRepeat = 5;
let i = 0;
let output = '';


while(i < timesToRepeat){
    output += character
    i += 1;
}

console.log(output);
```

`output += character` appends one copy. The body runs with `i` from `0` through `4`, and the test fails at `5`. The console logs `hhhhh` once.

## Use a named repeat count

With `i < timesToRepeat`, I can set the count where it is declared. A count of `0` skips the body and leaves the result empty. `character` can also be an emoji.

## Declare the result outside the loop

`let output = ''` initializes the variable once in the surrounding scope. Each iteration updates that same variable, and I can read it after the loop. A variable declared with `let` or `const` inside the body is scoped to that block.

## Quiz review

- **How can I repeat a character with a `for` loop?** Use `for (let i = 0; i < timesToRepeat; i++)` and run `output += character` in the body.
- **What initial value should the accumulated string have?** Start with the empty string `''`.
- **Why declare `output` before the loop?** It keeps its accumulated value across iterations and remains available after the loop.
- **How do I make the repeat count configurable?** Use `timesToRepeat` as the upper bound in the loop condition.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/loop-exercise/)
- [Loop Exercise course page](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/exercise)
