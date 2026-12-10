# 16 Pseudo-classes

Course time 02:56:57–03:03:48

## [Why pseudo-classes are useful](https://master.dev/courses/web-development-v3/pseudo-classes/?t=14)

A regular class selector such as `.blog-link` matches an element because its HTML contains that class. A pseudo-class adds a condition that the browser can evaluate, such as whether the pointer is over the element or whether the element is the first among its siblings. Pseudo-classes start with a single colon.

For example, `.blog-link:hover` matches a link with the class `blog-link` while it is being hovered. As the pointer enters and leaves, the browser reevaluates the match automatically. This allows simple visual feedback without JavaScript or changes to HTML class attributes.

## [Make an element react to the pointer](https://master.dev/courses/web-development-v3/pseudo-classes/?t=20)

Brian demonstrates a square that changes its color and dimensions on hover. Try the same idea with a link from the blog:

**HTML**

```html
<a class="blog-link" href="about.html">About Me</a>
```

**CSS**

```css
.blog-link {
  display: inline-block;
  padding: 8px 16px;
  background-color: #0f766e;
  color: white;
}

.blog-link:hover {
  background-color: #134e4a;
  text-decoration: underline;
}

.blog-link:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 3px;
}

.blog-link:active {
  background-color: #172554;
}
```

- At rest, the link has a teal background and white text.
- Move the mouse over it. The background darkens and the text is underlined.
- Press Tab to reach it. The focus ring shows where keyboard input will go.
- Press and hold it with the mouse. The active color appears during activation. Releasing the link normally navigates to the About page.

The original CSS rule supplies the shared properties. The hover rule adds an extra condition and has specificity `(0, 2, 0)`, because a class selector and `:hover` each contribute to the class column. The winning `background-color` can change with the state.

## [Think about the audience](https://master.dev/courses/web-development-v3/pseudo-classes/?t=72)

A desktop user can hover before clicking. Touchscreen browsers may never match `:hover`, may emulate it on a tap, or may retain it after a tap. A decorative color change is fine even when some visitors never see it. Essential navigation and controls must also work with touch and keyboard input. Keep the About link visible and usable at rest. Use `:focus-visible` to keep keyboard focus apparent.

Changing width and height during hover, as in the course demonstration, can push surrounding content around. Background and text colors can change while the link keeps the same dimensions.

## [Select elements by their position](https://master.dev/courses/web-development-v3/pseudo-classes/?t=166)

Pseudo-classes also let the browser match an element based on the HTML structure.

**HTML**

```html
<ul class="post-list">
  <li class="post-item">A walk with the dogs</li>
  <li class="post-item">A weekend in Munich</li>
  <li class="post-item">Learning CSS</li>
</ul>
```

**CSS**

```css
.post-item {
  color: #334155;
  padding: 10px 0;
  border-bottom: 1px solid #cbd5e1;
}

.post-item:first-child {
  color: #0f766e;
  font-weight: bold;
}

.post-item:last-child {
  border-bottom: none;
}
```

| List item | Result |
| --- | --- |
| A walk with the dogs | Teal, bold, bottom border |
| A weekend in Munich | Default color, bottom border |
| Learning CSS | Default color, no bottom border |

Add another `li` at the beginning. The new first item receives the highlight automatically. Add a fourth item at the end. The border returns to the previous last item and is removed from the new last item. The selector follows the current structure, so it continues to work when the content changes.

`:first-child` means first element among siblings. For instance, in a `div` with an `h2` followed by two `p` elements, `p:first-child` matches neither paragraph because the heading is first. `p:first-of-type` matches the first paragraph there. `:last-child` follows the same sibling-position principle from the end.

## [Other conditions](https://master.dev/courses/web-development-v3/pseudo-classes/?t=351)

| Pseudo-class | What the browser checks |
| --- | --- |
| `:hover` | The pointing device is over the element |
| `:active` | The element is being activated |
| `:focus` | The element has focus, for example an input selected for typing |
| `:focus-visible` | The element has focus and the browser determines that a visible indication is appropriate |
| `:visited` | The link points to a previously visited destination, subject to browser privacy restrictions |
| `:first-child` | The element is first among its element siblings |
| `:last-child` | The element is last among its element siblings |
| `:nth-child(2n)` | Its sibling position is even |

## Lesson quiz review

1. **What is a pseudo-class?** A selector condition written with a single colon, such as `:hover`.
2. **Why is hover unsuitable as the only way to operate a website?** Touchscreen users may not have reliable hover interactions. Keyboard users also need a way to reach the controls.
3. **What does `:first-child` select?** An element in first position among its element siblings, provided the rest of the selector matches.
4. **How can `:last-child` improve a layout?** Remove the last bottom border so dividers appear between items, or adjust the final item's spacing.
5. **Give three examples of pseudo-classes.** `:hover`, `:active`, and `:focus`.

Try swapping the first and last items, then insert another list item. Before checking the browser, predict which item will receive the highlight and which one will lose its border.

[Course notes — Pseudoclasses and Pseudoelements](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/pseudoclasses-and-pseudoelements) · [MDN — Pseudo-classes](https://developer.mozilla.org/en-US/docs/Web/CSS/Pseudo-classes)
