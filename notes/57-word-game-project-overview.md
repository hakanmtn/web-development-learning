# 57 Word Game Project Overview

Course time 10:00:29–10:03:14 · [Watch lesson](https://master.dev/courses/web-development-v3/word-game-project-overview/)

In the final project, Word Masters, the player has up to six valid guesses to find the daily five-letter word. Brian suggests trying the project independently before looking at his solution.

## What HTML, CSS, and JavaScript do

HTML provides the heading, status message, and guess tiles. CSS arranges the tiles and styles their feedback colors. JavaScript handles keyboard input, game rules, and API requests.

Brian Holt’s example uses roughly 50 lines of HTML, 75 of CSS, and 125 of JavaScript. Those counts gave me a sense of the project’s scope. I took the game rules as a starting point for my own design.

## Building the game in stages

| Stage | What it covers |
| --- | --- |
| Board and input | Six rows of five tiles, letter input, deletion with `Backspace`, and submission of a complete guess with `Enter`. |
| Daily word | At startup, `GET /word-of-the-day` loads the secret word used to score guesses. |
| Game rules | Win and loss states, green matches first, then yellow matches based on remaining letter counts. Unmatched tiles stay gray. |
| Dictionary check | `POST /validate-word` comes after the core game loop. If `validWord` is `false`, the game shows a message and leaves the current row editable. |

## What should happen while a request is pending?

The first prototype can accept any five-letter entry while the colors and row progression are being tested. Once validation is in place, the game needs a waiting state. If the request fails, the guess stays on the board so the player can retry on the same row.

## Quiz review

- **Which API request comes first?** `GET /word-of-the-day`, which retrieves the secret word.
- **When does the lesson add dictionary validation?** After the core game works, using `POST /validate-word`.
- **Why does AJAX add complexity?** The game has to handle response timing, pending states, and network errors.
- **What are the three core technologies?** HTML for structure, CSS for presentation, and JavaScript for interaction.
- **What can indicate unnecessary complexity?** A simple feature that takes a lot of code can be a sign of repetition or unclear responsibilities.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/word-game-project-overview/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)

## My Word Masters project

I used HTML for the board and status message, CSS for the grid and feedback colors, and JavaScript for input, scoring, and API requests. [View my Word Masters project](https://github.com/hakanmtn/web-development-learning/tree/main/word-masters)

| Part | How my version works |
| --- | --- |
| Board and input | I set up six rows of five tiles. Letter keys fill the current row, `Backspace` removes the last letter, and `Enter` submits a full row. |
| Daily word | I call `GET /word-of-the-day` at startup and wait for the secret word before accepting guesses. |
| Game rules | I mark exact matches green first. For each yellow match, I remove one copy of that letter from the remaining letters. Unmatched tiles turn gray. The game ends after a correct guess or six valid attempts. |
| Dictionary check | I send the completed guess to `POST /validate-word`. If `validWord` is `false`, I highlight the row and keep it open for editing without using up an attempt. |

In my finished version, I show “Checking word...” and pause keyboard input while validation is pending. If the request fails, I keep the guess on the board so I can press `Enter` again to retry.
