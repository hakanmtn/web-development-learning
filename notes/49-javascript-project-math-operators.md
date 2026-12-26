# 49 JavaScript Project: Math Operators

Course time 08:40:44–08:54:47 · [Watch lesson](https://master.dev/courses/web-development-v3/javascript-project-math-operators/)

Lesson 47 set up click handling, and lesson 48 added clear and backspace. This part completes the four arithmetic operations by tracking the intermediate result and the pending operator.

## From a click to a pending operation

`handleSymbol()` sends the four operator keys to `handleMath(value)`. The string `buffer` holds the display text, `runningTotal` holds the numeric first operand or intermediate result, and `previousOperator` holds the pending symbol. They start at `"0"`, `0`, and `null`, respectively.

`handleMath()` returns early when `buffer` is `"0"`. It converts other display text with `parseInt(buffer)`. The initialization branch stores the number in `runningTotal`. The other branch calls `flushOperation()` to apply the pending operator. Then the newly pressed operator is stored and `buffer` becomes `"0"` for the next entry.

## Update the running total

`flushOperation(intBuffer)` updates `runningTotal` for the pending `+`, `-`, `×`, or `÷`. For a pending `+`, it runs `runningTotal += intBuffer`. Pressing a second operator completes the previous operation first.

## Show the result on equals

When `previousOperator` is `null`, the equals branch returns early. Otherwise it calls `flushOperation()`, then `"" + runningTotal` converts the result to display text. It clears the operator to `null` and resets the running total to `0`. `buttonClick()` then calls `rerender()`.

```js
case "=":
  if (previousOperator === null) {
    return;
  }
  flushOperation(parseInt(buffer));
  previousOperator = null;
  buffer = "" + runningTotal;
  runningTotal = 0;
  break;
```

| Key | Display text | runningTotal | previousOperator |
| --- | --- | --- | --- |
| `5` | `"5"` | `0` | `null` |
| `+` | `"0"` | `5` | `"+"` |
| `5` | `"5"` | `5` | `"+"` |
| `×` | `"0"` | `10` | `"×"` |
| `2` | `"2"` | `10` | `"×"` |
| `=` | `"20"` | `0` | `null` |

`5 + 5 × 2 =` produces `20`. Each step applies the pending operator and carries the intermediate result forward.

## Compare the two implementations with key sequences

The course’s `flushOperation()` mutates `runningTotal`. Our `calculate(left, operator, right)` returns the result, and its caller updates the display. The course shows `0` as soon as an operator is pressed. Our `startNewNumber` flag keeps the displayed value until the next digit.

| Key sequence | Uploaded course code | Our calculator |
| --- | --- | --- |
| `25 +` | Shows `0` | Shows `25` |
| `5 + 5 = 7` | Appends the digit, showing `107` | Starts a new entry, showing `7` |
| `8 + C 3 =` | `C` clears the entry, and `=` gives `11` | `C` also clears the pending operation, so `=` leaves `3` |
| `8 ÷ 0 =` | `Infinity` | `Error` |

The uploaded code uses `runningTotal === 0` to detect the initial state. Zero is also a valid intermediate result. In this version, `5 - 5 × 2 + 3 =` gives `5`. The expected left-to-right result is `3`.

## Quiz review

- **What does `flushOperation()` do?** It updates `runningTotal` by applying the pending addition, subtraction, multiplication, or division.
- **What does `runningTotal` store?** It holds the first operand or the numeric result accumulated so far.
- **Why use `"" + runningTotal`?** It turns the numeric result into display text for `buffer`. For example, `"" + 20` gives `"20"`.
- **What does `=` do when there is no pending operator?** The `previousOperator === null` guard makes `handleSymbol()` return early, leaving the display value alone.
- **What do `null` and `0` mean here?** `null` means there is no pending operator. `0` is the numeric value zero.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/javascript-project-math-operators/)
- [Lesson 48 notes](https://github.com/hakanmtn/web-development-learning/blob/main/notes/48-javascript-project-ui-behavior.md)
- [javascript-calculator](https://github.com/hakanmtn/web-development-learning/tree/main/javascript-calculator)
