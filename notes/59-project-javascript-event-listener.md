# 59 Project JavaScript: Event Listener

Course time 10:18:52–10:29:12 · [Watch lesson](https://master.dev/courses/web-development-v3/project-javascript-event-listener/)

In this lesson, Brian Holt selects the DOM elements and sets up the keyboard listener. The listener decides which function to call for each key. The game logic inside those functions comes in later lessons.

## Selecting the DOM elements

`document.querySelectorAll(".scoreboard-letter")` returns the 30 tiles in document order as a `NodeList`. That makes `letters[0]` the first tile. `document.querySelector(".info-bar")` selects the first matching element, which holds the loading indicator.

## Registering the listener in init

Brian registers the listener in `async function init()` and calls `init()` at the end of the file. The `async` keyword lets him use `await` inside that function later. The listener watches for `keydown` on `document` and reads the key from `event.key`. It sees letters as well as `Enter` and `Backspace`. The deprecated `keypress` event misses keys such as `Backspace`.

The name `handleKeyPress` is optional. Seeing it in a stack trace can make it easier to find the listener that threw an error.

## Routing keys to functions

`Enter` goes to `commit()`, `Backspace` goes to `backspace()`, and letters go to `addLetter()`. `toUpperCase()` normalizes letters to one case. The functions in this small example only log to the console, so the routing can be checked on its own.

```js
function commit() { console.log("commit"); }
function backspace() { console.log("backspace"); }
function addLetter(letter) { console.log(letter); }

async function init() {
    document.addEventListener("keydown", function handleKeyPress(event) {
        const key = event.key;
        if (key === "Enter") {
            commit();
        } else if (key === "Backspace") {
            backspace();
        } else if (/^[a-z]$/i.test(key)) {
            addLetter(key.toUpperCase());
        }
    });
}

init();
```

## Ignored keys and early returns

Key comparisons use the exact spelling, such as `"Enter"`. Holding a key can fire repeated `keydown` events.

Digits, spaces, and arrow keys match none of the branches. An `else` block containing only a comment leaves execution alone. `return` ends the function at that point and skips any later statements. This listener reaches the end naturally because there is no work after the branches.

## Quiz review

- **What selects all the letter tiles?** `document.querySelectorAll(".scoreboard-letter")`.
- **Why does the listener use `keydown`?** It catches letters and keys such as `Enter` and `Backspace`.
- **What is `event.key` when Enter is pressed?** `"Enter"`, with a capital `E`.
- **Why name the listener callback?** Its name can identify the function in a stack trace.
- **What does the listener delegate?** Submitting, deleting, and adding a letter go to separate functions.
- **Why convert letters to uppercase?** Keeping letters in one case makes comparisons consistent.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/project-javascript-event-listener/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)
- [MDN keydown](https://developer.mozilla.org/en-US/docs/Web/API/Element/keydown_event)
- [MDN KeyboardEvent.key](https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/key)

## My Word Masters project

In my version, I select the tiles with `.box` and listen for `keydown` on `document`. I use `event.key` to distinguish `Backspace`, `Enter`, and letters.

[Word Masters](https://github.com/hakanmtn/web-development-learning/tree/main/word-masters) · [JavaScript](https://github.com/hakanmtn/web-development-learning/blob/main/word-masters/script.js)
