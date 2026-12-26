# 47 JavaScript Project: Setup & Event Handling

Course time 08:13:14–08:31:59 · [Watch lesson](https://master.dev/courses/web-development-v3/javascript-project-setup-event-handling/)

In the first part of the solution, Brian Holt sets up the keypad, routes clicks by key type, and updates the display as digits are entered.

## Lay out the keypad with Flexbox rows

The `.screen` section starts at `0`. Each `.calc-button-row` is a flex container. Regular keys are `24.5%` wide, `C` uses the `49.7%` `double` class, and `0` uses the `74.8%` `triple` class. `space-between` distributes horizontal space and a `0.5%` bottom margin separates rows. The black `.calc` background shows through.

`.calc-button:last-child` colors the last button in each row. `:hover` changes its background under the pointer and `:active` changes it during a press. Native `<button>` elements support keyboard focus and activation.

## Listen for keypad clicks in one place

`init()` registers one `click` listener on `.calc-buttons`. Clicks bubble to the container, and `buttonClick()` receives the label read from `event.target.innerText`. The HTML loads the script at the end of `<body>`. The `init()` call at the end of the file registers the listener.

```js
function init() {
  document.querySelector(".calc-buttons")
    .addEventListener("click", (event) => {
      buttonClick(event.target.innerText);
    });
}

init();
```

## Route digits and symbols

`isNaN(parseInt(value))` sends `true` to the symbol branch and `false` to the digit branch. `handleNumber(value)` receives the original label as a string. The parsed value is used to choose the branch.

```js
function buttonClick(value) {
  if (isNaN(parseInt(value))) {
    handleSymbol(value);
  } else {
    handleNumber(value);
  }
  rerender();
}
```

## Keep the input in `buffer`

`buffer` starts with the string `"0"`. The first digit replaces the zero, and subsequent digits append with `+=`. At the end of each click, `rerender()` copies the buffer to the display with `screen.innerText = buffer`.

```js
let buffer = "0";

function handleNumber(number) {
  if (buffer === "0") {
    buffer = number;
  } else {
    buffer += number;
  }
}
```

The sequence `0 → 0 → 7 → 8` displays `0 → 0 → 7 → 78`. At the end of this lesson, `handleSymbol()` is a stub that logs `symbol`. Lesson 48 continues with symbol-button behavior.

## Compare with our calculator

| Topic | Brian’s solution | Our solution |
| --- | --- | --- |
| Layout | Flexbox rows and percentage widths | Four-column Grid with `gap` and `span` |
| Key routing | `event.target.innerText` and `parseInt()` | `closest("button")` and button classes |
| Display text | `buffer` and `rerender()` | Read and write through `display.textContent` |

## Quiz review

- **How does the lesson recognize digit labels?** `isNaN(parseInt("5"))` is `false`, and `parseInt("lol")` yields `NaN`. `parseInt("5px", 10)` still reads `5`, because it can parse a leading integer.
- **Why use native `<button>` elements for calculator keys?** Tab moves focus to the button. Enter or Space activates the focused button.
- **How does bubbling allow one listener to handle the keypad?** A button’s click bubbles up to the container, and `event.target` identifies the clicked element.
- **Why call `init()` explicitly?** The call runs the setup code that registers the click listener.
- **Why store the display value as a string?** It makes it easy to append digits. `"7" + "8"` produces `"78"`.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/javascript-project-setup-event-handling/)
- [Kurs projesi](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/putting-it-all-together/project)
- [javascript-calculator](https://github.com/hakanmtn/web-development-learning/tree/main/javascript-calculator)
