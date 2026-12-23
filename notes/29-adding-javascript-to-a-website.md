# 29 Adding JavaScript to a Website

Course time 04:59:43–05:06:54 · [Watch lesson](https://master.dev/courses/web-development-v3/adding-javascript-to-a-website/)

Brian continues with the `index.html` and `experiments.js` files from the previous lesson. He explains where to put resource tags, how to rerun a changed script, and how to find the source of a console message.

## Put the stylesheet in the head

A `<link rel="stylesheet" href="style.css">` in `<head>` lets the browser discover CSS early. HTML parsing can continue while the stylesheet loads. The initial paint can wait for an applicable stylesheet to be ready.

FOUC stands for Flash of Unstyled Content. Visitors briefly see the unstyled page before the CSS changes its appearance. Loading the main stylesheet early reduces that risk.

## Place the classic script after the content

For the lesson’s classic external script, with neither `async` nor `defer`, the HTML parser pauses when it reaches the tag. The browser runs the script once it is ready, then resumes parsing. Putting the tag just before `</body>` lets the browser parse the content before that pause.

```html
<body>
  <h1>JS Experiments</h1>
  <script src="./experiments.js"></script>
</body>
```

## Predict, save, and reload

Brian moves the rent calculation into `experiments.js`. With a monthly amount of `500`, expect `6000` in the Console. Change the amount to `600`, save the file in VS Code, and reload the open `index.html` page. The script runs again and logs `7200`.

On a Mac, use `⌘S` to save and `⌘R` to reload. Before reloading, predict what the script will log and compare that with what the Console shows.

```js
const monthlyRent = 600;
const yearlyRent = monthlyRent * 12;
console.log(yearlyRent); // 7200
```

## Hello World and the source of a log

Hello World is the traditional first program in a new language. Brian adds `console.log("Hello World");` below the rent calculation. Reloading the page logs `7200` followed by `Hello World`.

A link such as `experiments.js:7:9` next to a console message identifies the file, line, and column. Click it to open the location of the code that logged the message.

## Quiz review

- **What does FOUC mean?** Flash of Unstyled Content. Visitors briefly see the page before its styles apply.
- **How does the browser handle CSS and a classic script?** HTML parsing can continue while CSS loads, but the first paint can wait. A classic external script without `async` or `defer` pauses parsing until it is ready and has run.
- **Why put the script at the end of `<body>`?** It lets the browser parse the page content before it reaches the parser-blocking script.
- **How do I see a JavaScript change in the browser?** Save the file in the editor, reload the HTML page, and check the Console output.
- **Why is CSS usually linked in `<head>`?** The browser can discover the stylesheet early and prepare it for the first paint, reducing the risk of FOUC.
- **What is the traditional first program in a new language?** Hello World. The lesson logs the message with `console.log()`.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/adding-javascript-to-a-website/)
- [MDN on browser parsing](https://developer.mozilla.org/en-US/docs/Glossary/Parse)
