# 57 Word Game Project Overview

Course time 10:00:29–10:03:14 · [Watch lesson](https://master.dev/courses/web-development-v3/word-game-project-overview/)

I built Word Masters for the course project. The player has six valid guesses to find the daily five-letter word. [My Word Masters project](https://github.com/hakanmtn/web-development-learning/tree/main/word-masters)

## How I built the game

I used HTML for the board and status message, CSS for the grid and feedback colors, and JavaScript for keyboard input, game rules, and API requests. Brian Holt’s example uses roughly 50 lines of HTML, 75 of CSS, and 125 of JavaScript. Those numbers helped me understand the scope of the assignment. I used my own layout for the board.

| Part | How my version works |
| --- | --- |
| Board and input | I set up six rows of five tiles. Letter keys fill the current row, `Backspace` removes the last letter, and `Enter` submits a full row. |
| Daily word | I call `GET /word-of-the-day` at startup and wait for the secret word before accepting guesses. |
| Game rules | I mark exact matches green first. For each yellow match, I remove one copy of that letter from the remaining letters. Unmatched tiles turn gray. The game ends after a correct guess or six valid attempts. |
| Dictionary check | I send the completed guess to `POST /validate-word`. If `validWord` is `false`, I highlight the row and keep it open for editing without using up an attempt. |

## What I learned about the API calls

I need the daily word as soon as the game opens so there’s something to compare guesses with. The lesson suggests adding the dictionary check after the basic game loop works. That lets me test row progression and colors with any five-letter entry while I’m building the core logic.

In my finished version, I show “Checking word...” and pause keyboard input while validation is pending. If the request fails, I keep the guess on the board so I can press `Enter` again to retry.

## Quiz review

- **Which API request comes first?** I use `GET /word-of-the-day` to retrieve the secret word.
- **When does the lesson suggest adding dictionary validation?** After the core game loop works, with `POST /validate-word`.
- **Why does AJAX add complexity?** I have to account for response timing, what the player sees while waiting, and what happens if a request fails.
- **What did I use for the three parts of the game?** HTML for structure, CSS for presentation, and JavaScript for behavior.
- **How can I spot unnecessary complexity?** If a simple feature takes a lot of code, I look for repeated logic or code that handles several jobs at once.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/word-game-project-overview/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)
