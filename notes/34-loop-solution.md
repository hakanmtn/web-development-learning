# 34 Loop Solution

Course time 05:48:28–05:54:38 · [Watch lesson](https://master.dev/courses/web-development-v3/loop-solution/)

I turn the exercise into three steps. Start with an empty string, append a copy on each iteration, and log the finished string.

## The course approach with for

I move the initialization, test, and increment from my previous `while` solution into the `for` header. Here `answer = answer + character` and `answer += character` do the same work.

```js
const character = 'h';
const timesToRepeat = 5;
let answer = '';
for (let i = 0; i < timesToRepeat; i++) {
  answer = answer + character;
}
console.log(answer); // hhhhh
```

## Append more than one character per iteration

The loop appends the entire input string. Appending `'ab'` for 50 iterations produces 50 copies and 100 letters. The course example that appends two emoji produces 100 emoji in 50 iterations. JavaScript’s `.length` counts UTF-16 code units. A console may display only part of a long result.

## padStart and repeat

The course demonstrates `padStart()` on an empty string. Its first argument is the target length in UTF-16 code units. `repeat()` takes a count and returns that many full copies.

| Expression | Result |
| --- | --- |
| `''.padStart(5, 'h')` | `hhhhh` |
| `''.padStart(5, 'ab')` | `ababa` |
| `'ab'.repeat(5)` | `ababababab` |

## Quiz review

- **How do I repeat a letter or emoji with a loop?** Start with an empty string and append one copy per iteration using `answer += character`.
- **Which built-in method does the course demonstrate?** `padStart()` fills from the start to reach the given target length.
- **What happens if I append two letters per iteration for 50 iterations?** The string grows by two letters each time and ends with 100 letters.
- **What is the point of the exercise?** Practice turning an idea into steps and expressing those steps in different ways.
- **How many iterations run when `timesToRepeat = 10`?** Ten. The body runs with `i` from `0` through `9`.
- **What does `i++` do in the `for` header?** It increments the counter by one after each iteration.
- **What does `let answer = ''` initialize?** An empty string.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/loop-solution/)
- [Loop Exercise](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/exercise)
- [MDN padStart()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart)
- [MDN repeat()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/repeat)
