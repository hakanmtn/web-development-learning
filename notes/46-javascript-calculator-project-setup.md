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

## Quiz review

- **How can I break down a project like a calculator?** Separate digit entry, display updates, and arithmetic into focused tasks. For example, `calculate()` handles arithmetic and returns a result.
- **How can I convert numeric text to a number in JavaScript?** `Number("5")`, `+"5"`, and `Number.parseInt("5", 10)` all produce the number `5`. `Number("5.8")` gives `5.8`. `Number.parseInt("5.8", 10)` reads the leading integer, `5`.
- **How do `==` and `===` compare a numeric string with a number?** `==` can coerce types, so `"4" == 4` is `true`. `===` returns `false` when the types differ, as in `"4" === 4`.
- **What type of value do I get when reading text from an HTML element?** `textContent` and `innerText` return text as a string. For example, `display.textContent` reads the displayed 25 as `"25"`.
- **What accessibility features do native HTML buttons offer?** An enabled `<button>` can receive focus with Tab. Browsers typically show a visible focus indicator. Enter or Space activates the focused button.
- **What is the result of `"5" + "5"`?** `"55"`. `+` concatenates the two strings. `Number("5") + Number("5")` evaluates to the number `10`.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/javascript-calculator-project-setup/)
- [Proje yönergesi](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/putting-it-all-together/project)
- [MDN Number.parseInt()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/parseInt)
