# 54 Word Game Project Demo

Course time 09:34:32–09:44:55 · [Watch lesson](https://master.dev/courses/web-development-v3/word-game-project-demo/)

This lesson uses the Word Masters demo to show how user input, letter feedback, and server responses fit together in a word guessing game.

## The goal and the six-guess limit

The player has up to six valid guesses to find a secret five-letter English word. Each accepted guess fills one row. A correct guess ends the round in a win. If the sixth valid guess is also wrong, the game reveals the answer. The course demo uses keyboard input.

## What the colors mean

| Color | Meaning |
| --- | --- |
| Green | The letter is in the correct position. |
| Yellow | An unmatched occurrence of the letter is available in another position. |
| Gray | There is no remaining occurrence to match this letter. |

## Count repeated letters

Exact matches are counted first. Yellow clues use the occurrences left in the target. For target `STONE` and guess `STEEL`, `S` and `T` are green, the first `E` is yellow, and the second `E` and `L` are gray. The target contains just one `E`.

An exact match also uses up one occurrence. For target `CRANE` and guess `EERIE`, the final `E` is green. There are no remaining occurrences for the first two `E`s.

## An invalid guess

When the player submits a guess that is absent from the dictionary, the demo briefly flashes the active row's border red. The player can correct the guess on the same row and keep the attempt.

## While an API request is pending

A loading indicator tells the player a request is still in progress, especially on a slow connection. On startup the demo waits for the daily word, and on submission it waits for the server to validate the guess.

## The course's two API endpoints

The lesson uses two endpoints on `https://words.dev-apis.com`. One retrieves the secret word. The other checks the player's guess.

| Request | Input | Response fields |
| --- | --- | --- |
| `GET /word-of-the-day` | The default request has no body. | `word` is the secret word, and `puzzleNumber` identifies the puzzle. |
| `POST /validate-word` | A JSON body with a `word` field, such as `{"word":"steel"}`. | `word` echoes the guess. `validWord` is `true` or `false`. |

The lesson describes the default word changing daily at midnight. The video also demonstrates `random=1` for a random word and `puzzle=...` to select a puzzle by number.

## Quiz review

- **How many guesses does the player get?** Six valid guesses to find the five-letter word.
- **What do green, yellow, and gray mean?** Green is an exact match, yellow is a match elsewhere, and gray means no occurrence remains to match.
- **What if the target has one `E` and the guess has two?** At most one can match. An exact match takes priority.
- **What happens to an invalid guess?** The row briefly flashes red and the attempt is preserved.
- **When does the daily word change?** According to the lesson, at midnight each day.
- **What does the loading indicator tell the player?** The app is still waiting for a server response.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/word-game-project-demo/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)
