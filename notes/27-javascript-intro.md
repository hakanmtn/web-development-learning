# 27 JavaScript Intro

Course time 04:40:10–04:45:03 · [Watch lesson](https://master.dev/courses/web-development-v3/javascript-intro/)

The JavaScript section starts with the basics for learners who are new to programming. Brian opens with how code communicates a solution. The written lesson illustrates the idea with a yearly rent calculation.

## Writing for the next reader

A program gives the computer instructions. The same code explains the solution to me and whoever opens the file next. High-level languages like JavaScript hide many processor-specific details, which makes the program easier to read and change.

## Code golf and readability

Code golf is a game in which the goal is to solve a problem using as few characters as possible. Tiny names and dense expressions can hide the steps of the solution. Brian prioritizes a clear flow in code that people will maintain.

## Making code easier to maintain

I want names that tell me what each value represents, code that makes each step visible, and comments that explain decisions when the reason needs context. If performance becomes a problem, I can measure where the time is going.

## Written lesson example

`const monthlyRent = 500` gives the monthly rent a name. Both `monthlyRent` and `yearlyRent` use camelCase, with a lowercase first word and capital initials for the following words. The statements run in order in this example. The `*` operator multiplies and `console.log()` writes the result to the DevTools Console.

```js
const monthlyRent = 500;
const yearlyRent = monthlyRent * 12;
console.log(yearlyRent);
```

Save the JavaScript as `experiments.js`. Add the following line before `</body>` in an `index.html` file in the same folder. Open `index.html` in the browser and look for `6000` in the Console.

```html
<script src="./experiments.js"></script>
```

## Quiz review

- **What is the purpose of writing code in this lesson?** Express a solution as instructions the computer can run and people can understand later.
- **Why can overly clever code be hard to maintain?** A reader has to untangle the logic before finding a bug or making a change.
- **What is code golf?** It is a game about writing a working solution with as few characters as possible. Code that a team maintains needs a structure its readers can understand and change.
- **How does the lesson prioritize readability and performance?** Start with a solution people can follow. If measurements show a real performance issue, improve the relevant part.
- **What habits make code easier to maintain over time?** Use descriptive names, make each step explicit, and document decisions that need context.
- **Why choose a high-level language like JavaScript?** It abstracts away many processor-specific details, so people can understand and modify the solution more easily.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/javascript-intro/)
- [Brian Holt’s written lesson and rent example](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/javascript/intro)
