# 56 isLetter Function

Course time 09:54:43–10:00:28 · [Watch lesson](https://master.dev/courses/web-development-v3/isletter-function/)

In Word Masters, each key can represent a letter, a game action, or input the game ignores. `isLetter()` recognizes a single English letter. The game handles `Enter` and `Backspace` separately.

## Break the project into smaller tasks

Start with typing, deleting, and completing up to six valid guesses. Then add the win condition and tile colors. Add animations once the core game flow works.

## Validate a single letter

A regular expression describes a pattern to match against text. `test()` returns `true` for a match and `false` otherwise. This filter accepts uppercase and lowercase forms of the 26 letters in the English alphabet.

```js
function isLetter(letter) {
    return /^[a-zA-Z]$/.test(letter);
}
```

`isLetter("a")` and `isLetter("Z")` return `true`. `isLetter("4")`, `isLetter("!")`, `isLetter("ab")`, `isLetter("")`, and `isLetter("ü")` return `false`.

## Read the pattern piece by piece

| Part | Purpose |
| --- | --- |
| `/.../` | Delimits the regular expression literal. |
| `^` | Anchors the match at the start of the input. |
| `[a-zA-Z]` | Matches one character from `a`–`z` or `A`–`Z`. |
| `$` | Anchors the match at the end of the input. |

The two anchors require the single character to match the entire input. The project's existing `/^[a-z]$/i` pattern accepts the same letters here. The `i` flag makes the match case-insensitive.

## Route keys to their actions

`event.key` gives you the key value. In this example, `submitGuess`, `deleteLetter`, and `addLetter` stand for the game's existing submit, delete, and write operations. Handle `Enter` and `Backspace` first. The remaining keys write a tile only when they pass the letter check.

```js
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (key === "Enter") {
        submitGuess();
    } else if (key === "Backspace") {
        deleteLetter();
    } else if (isLetter(key)) {
        addLetter(key);
    }
});
```

## Cancel the browser’s default action

In the lesson's `<input>` example, `event.preventDefault()` cancels the default action of a cancelable `keydown` event. For instance, it can stop `4` from appearing in the field. Applying it to every non-letter key can also block deletion with `Backspace`.

Word Masters writes its tiles through `textContent`, so skipping the write is enough for ignored keys. If you use a form and need to cancel its default submission, handle that in the `submit` event.

## Quiz review

- **How do you approach a large programming problem?** Break it into smaller tasks you can try independently.
- **What does the regular expression do here?** It tests input against a pattern for a single English letter.
- **What do `^` and `$` indicate?** The start and end of the input. The character class between them matches one letter.
- **What does `event.preventDefault()` do?** It cancels the browser’s default action for a cancelable event. For example, it can stop a digit from being typed into a field.
- **Why handle `Enter` and `Backspace` separately?** The game uses them to submit the guess and remove the last letter.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/isletter-function/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)
- [MDN input boundary assertions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion)
- [MDN Event.preventDefault()](https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault)
