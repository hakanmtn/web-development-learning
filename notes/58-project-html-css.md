# 58 Project HTML & CSS

Course time 10:03:15–10:18:51 · [Watch lesson](https://master.dev/courses/web-development-v3/project-html-css/)

Brian Holt walks through the HTML structure, the five-column board, and the CSS classes that reflect changes in the game state.

## HTML structure and Emmet

The lesson links `style.css` with `<link>` and loads JavaScript with `<script>`. In VS Code, Emmet expands abbreviations such as `link:css` into HTML. An abbreviation such as `div.tile*30` generates 30 tiles with the same class.

In Brian’s markup, the heading sits in a `header`, and `.info-bar` holds the loading indicator. The 30 tiles in `.scoreboard` have IDs from `letter-0` to `letter-29`. Five tiles make up each guess.

## Box sizing and font fallback

With `box-sizing: border-box`, the declared size includes padding and borders. The browser tries the families in the `font-family` list in order. A system font stack can work without a font download, and a generic family such as `sans-serif` provides a final fallback.

## Five columns with CSS Grid

The tiles share a single container. The grid places the next tile on a new row after filling five columns. For this board, `repeat(5, 1fr)` is shorthand for five `1fr` tracks. `gap` sets the spacing, and `place-items: center` centers the letter inside each tile.

```css
.board {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
}

.tile {
    display: grid;
    place-items: center;
}
```

## State classes and animations

In the lesson, `.correct`, `.close`, and `.wrong` set the guess colors. `.invalid` flashes the border, `.spiral` rotates the loading indicator, and `.winner` animates the heading color. JavaScript adds or removes classes, and the color and animation rules live in CSS.

## What happens to the layout when the spinner is hidden?

`visibility: hidden` hides the spinner and keeps its space, so the board stays in place after loading. `display: none` removes the layout box. The HTML element remains in the DOM in both cases.

## Working on one part of the interface

My takeaway from the Q&A was to work on the HTML and CSS for one small part, such as the header. That keeps my attention on the same piece when switching files.

## Quiz review

- **How do I define five equal columns?** With `grid-template-columns: repeat(5, 1fr)` for this board. `gap` controls the spacing.
- **Why list several font families?** The browser picks the first suitable one. System fonts can be used without a download.
- **What does Emmet speed up?** Expanding abbreviations into HTML markup or CSS declarations.
- **Why toggle classes for game states?** JavaScript manages state, and CSS defines how each state looks.
- **How do `visibility: hidden` and `display: none` differ?** The first preserves layout space. The second removes the layout box. The element stays in the DOM.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/project-html-css/)
- [Word game project notes](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/talking-to-servers/project)
- [VS Code Emmet](https://code.visualstudio.com/docs/languages/emmet)
- [MDN visibility](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/visibility)

## My Word Masters project

My board has 30 `.box` elements inside `.boxes`. I used `repeat(5, 1fr)` for the five columns and `aspect-ratio: 1` to make the tiles square. I used `#status` with `role="status"` for the status messages. The `.correct`, `.yellow`, and `.absent` classes color the tiles, and `.box.invalid` turns the border red.

[Word Masters](https://github.com/hakanmtn/web-development-learning/tree/main/word-masters) · [HTML](https://github.com/hakanmtn/web-development-learning/blob/main/word-masters/index.html) · [CSS](https://github.com/hakanmtn/web-development-learning/blob/main/word-masters/style.css)
