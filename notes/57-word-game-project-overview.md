# 57 Word Game Project Overview

Course time 10:00:29–10:03:14 · [Watch lesson](https://master.dev/courses/web-development-v3/word-game-project-overview/)

In the final project, Word Masters, the player has up to six valid guesses to find the daily five-letter word. Try your own approach first, then compare it with the course solution.

## What HTML, CSS, and JavaScript do

HTML provides the heading, status message, and guess tiles. CSS arranges the tiles and styles their feedback colors. JavaScript handles keyboard input, game rules, and API requests.

Brian Holt’s example uses roughly 50 lines of HTML, 75 of CSS, and 125 of JavaScript. Those counts give a sense of the project’s scope. You can apply the same rules with a different design.

## Build the game in stages

| Stage | What to build |
| --- | --- |
| Board and input | Create six rows of five tiles. Handle typing, deleting with `Backspace`, and submitting five letters with `Enter`. |
| Daily word | Call `GET /word-of-the-day` at startup. Wait for the secret word before comparing guesses. |
| Game rules | Add win and loss states. Mark green matches first, then use the remaining letter counts for yellow. Unmatched tiles stay gray. |
| Dictionary check | Add `POST /validate-word` once the core game works. If `validWord` is `false`, show a message and leave the current row editable. |

## What should happen while a request is pending?

In the first prototype, use five-letter entries without a dictionary check to test colors and row progression. Once validation is in place, show a pending state. If the request fails, preserve the guess so the player can retry on the same row.

## Quiz review

- **Which API request comes first?** `GET /word-of-the-day`, which retrieves the secret word.
- **When should you add dictionary validation?** Once the core game works, add `POST /validate-word`.
- **Why does AJAX add complexity?** You have to handle response timing, pending states, and network errors.
- **What are the three core technologies?** HTML for structure, CSS for presentation, and JavaScript for interaction.
- **How can you spot unnecessary complexity?** If a simple feature takes a lot of code, check for repetition and unclear responsibilities.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/word-game-project-overview/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)
