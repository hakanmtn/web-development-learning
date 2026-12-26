# 48 JavaScript Project: UI Behavior

Course time 08:32:00–08:40:43 · [Watch lesson](https://master.dev/courses/web-development-v3/javascript-project-ui-behavior/)

This lesson builds on digit entry and `rerender()` from lesson 47. The `C` key resets the input, and `←` deletes the last digit.

## Route symbols with switch

`buttonClick()` still routes digits and symbols. Inside `handleSymbol(symbol)`, `switch` starts at the `case` that matches the key label. `break` exits the switch. The caller then runs the shared `rerender()` step.

## Plan shared operator handling

The video shows consecutive empty `case` labels for `+`, `-`, `÷`, and `×` leading to shared code. In the uploaded version, each arithmetic key and `=` has a separate `case` that only runs `break`. Lesson 49 continues with arithmetic behavior.

## Clear the input with C

`C` sets `buffer` to the string `"0"`. In `5 → 8 → C`, the call to `rerender()` shows `0` after the last click.

## Delete the last digit with the back arrow

When a single digit remains, reset `buffer` to `"0"`. For longer input, `substring()` reads up to its end index, exclusive, so `98` becomes `9`. Our calculator uses `slice(0, -1)` to remove the last character.

```js
case "←":
  if (buffer.length === 1) {
    buffer = "0";
  } else {
    buffer = buffer.substring(0, buffer.length - 1);
  }
  break;
```

## Quiz review

- **What does `switch` do here?** It routes the key label to the matching `case`.
- **How does `C` change the buffer?** It assigns the string `"0"`, which `rerender()` displays.
- **Which expression drops the last digit?** `buffer.substring(0, buffer.length - 1)` excludes the last character.
- **What does `break` do?** It exits the `switch` and prevents fall-through to the next case.
- **How do consecutive empty `case` labels work?** Matching any of those labels reaches the shared code below them.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/javascript-project-ui-behavior/)
- [Lesson 47 notes](https://github.com/hakanmtn/web-development-learning/blob/main/notes/47-javascript-project-setup-and-event-handling.md)
- [javascript-calculator](https://github.com/hakanmtn/web-development-learning/tree/main/javascript-calculator)
