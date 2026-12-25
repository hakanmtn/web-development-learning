# 46 JavaScript Calculator Project Setup

Course time 08:01:35–08:13:13 · [Watch lesson](https://master.dev/courses/web-development-v3/javascript-calculator-project-setup/)

The project is a four-function calculator with a display. I’ll build the keypad first, then decide how the display and stored values change when a digit, operator, or command is pressed.

## Project requirements

Start at `0`. Enter whole numbers with the digit buttons. Support `+`, `−`, `×`, `÷`, and `=`. `C` resets the display, stored number, and pending operator.

Percent and decimal entry are outside the exercise’s scope. The optional `←` button deletes one digit and restores `0` if it deletes the only digit. After `=`, a digit may start a fresh entry or append to the display. Display overflow is outside scope.

## Build the display and keypad

`index.html` can hold the display and native `<button type="button">` elements, `style.css` the layout, and `script.js` the click behavior. A `monospace` font suits the display. Use Grid or Flexbox for a four-column layout and `gap` for consistent spacing.

Use a CSS class to highlight the operators. `:hover` styles the button under the pointer and `:active` styles it while pressed. Try navigating with Tab and activating a focused button with Enter or Space.

## Handle clicks and track the calculation

For `25 + 3 =`, pressing `2` and `5` builds the display text `25`. Pressing `+` stores the number 25 and the operator. Pressing `3` starts the second operand. `=` applies the operation and displays `28`.

Split digit entry, operator selection, clearing, and rendering into small functions. Use one `click` listener per button or delegate from the keypad, as in lesson 45. Log the display text, stored number, and pending operator after each click while debugging.

## Convert display text to a number

Digits read via `innerText` are strings. Convert known integer input with `Number.parseInt(text, 10)` before arithmetic. Use `typeof` to inspect the type. `parseInt` discards the fractional portion of a decimal result.

```js
const digits = "5";
console.log(digits + digits); // "55"
const value = Number.parseInt(digits, 10);
console.log(typeof value, value + value); // "number", 10
```

## Manual checks

| Check | Key sequence | Expected display |
| --- | --- | --- |
| Addition | `2 5 + 3 =` | `28` |
| Subtraction | `8 − 3 =` | `5` |
| Multiplication | `7 × 6 =` | `42` |
| Division | `8 0 ÷ 4 =` | `20` |
| Clear | `8 + C 3 + 2 =` | `0` after `C`, then `5` at the end |
| Backspace | `2 5 ← ←` | `2`, then `0` |

## Sources

- [Course video](https://master.dev/courses/web-development-v3/javascript-calculator-project-setup/)
- [Proje yönergesi](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/putting-it-all-together/project)
- [MDN Number.parseInt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt)
