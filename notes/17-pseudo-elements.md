# 17 Pseudo-elements

Course time 03:03:49–03:09:18 · [Watch lesson](https://master.dev/courses/web-development-v3/pseudo-elements/)

## Pseudo-class vs. pseudo-element

In the previous lesson, I used a pseudo-class to select an existing HTML element when a condition was true. A pseudo-element lets me style a particular part of an element or generate visual content around its existing content.

| Selector | Meaning |
| --- | --- |
| `.chapter:hover` | Select the chapter while the pointer is over it |
| `.chapter::before` | Generate content at the beginning of the chapter |
| `.chapter::after` | Generate content at the end of the chapter |
| `p::first-letter` | Style the first letter of a paragraph |

The distinction also matters for specificity: `.chapter:hover` has specificity `(0, 2, 0)`, whereas `.chapter::after` has `(0, 1, 1)`. A pseudo-class contributes to the class column in these examples, and a pseudo-element contributes to the type column.

## Adding a decorative end mark

Brian's example is a book with a decorative symbol (a fleuron) at the end of each chapter. I could apply the same idea to every article in my blog.

**HTML**

```html
<article class="chapter">
  <h2>A weekend in Munich</h2>
  <p>A few notes from my trip.</p>
</article>
<article class="chapter">
  <h2>Learning CSS</h2>
  <p>Today I learned about pseudo-elements.</p>
</article>
```

**CSS**

```css
.chapter::after {
  content: "❦";
  display: block;
  text-align: center;
  color: #0f766e;
  font-size: 28px;
  margin-top: 12px;
}
```

The browser generates the symbol after the contents of each article, inside the article rather than as its next sibling. The symbol is not a new HTML node that I wrote in the document. With `display: block`, it gets its own line, so `text-align: center` centers it. Each new article with the same class gets the decoration automatically.

## Using ::before and the content property

I can also add a small decorative line before a heading. Brian shows the same general technique with a label at the top of a demo result box.

```css
.chapter h2::before {
  content: "";
  display: inline-block;
  width: 6px;
  height: 1em;
  background-color: #0f766e;
  margin-right: 8px;
}
```

The empty string still generates the pseudo-element, which allows the background and dimensions to create a visible bar. Without a valid generating `content` value, `::before` and `::after` will not render. Text, symbols and images can be generated with `content`, but it does not parse HTML tags into real elements. Other pseudo-elements, such as `::first-letter`, do not require this property.

I'll keep decorations in CSS and meaningful text (such as an actual "Result" heading, form label or status message) in HTML, where it can be read even without CSS and by assistive technologies. CSS can be useful for printed layouts too, including books and newspapers.

## One colon or two?

Modern CSS uses one colon for pseudo-classes and two for pseudo-elements. Older stylesheets can contain `:before`, `:after`, `:first-letter` or `:first-line`; browsers still accept these older forms to avoid breaking existing websites. For new styles I will use `::before` and `::after`. That makes it easy to distinguish the two concepts when reading selectors.

## Selecting items by position with :nth-child()

This is a pseudo-class, not a pseudo-element. It matches an element based on its position among its parent's element children, starting at 1. Text nodes and spaces between tags do not count.

```html
<ul class="post-list">
  <li>HTML basics</li>
  <li>CSS rules</li>
  <li>Specificity</li>
  <li>Pseudo-elements</li>
</ul>
```

```css
.post-list li:nth-child(2n) {
  background-color: #e2e8f0;
}
```

Only the second and fourth list items get the background color. This is useful for alternating rows, also called zebra striping. If I insert a list item at the beginning, the highlighted positions change automatically.

| Selector | Matching positions |
| --- | --- |
| `:nth-child(2)` | 2 only |
| `:nth-child(2n)` or `:nth-child(even)` | 2, 4, 6, ... |
| `:nth-child(2n-1)` or `:nth-child(odd)` | 1, 3, 5, ... |
| `:nth-child(3n)` | 3, 6, 9, ... |
| `:nth-child(-n+2)` | 1 and 2 |

The browser evaluates `An+B` for non-negative integer values of `n`; only positive positions can match. For `2n-1`, the first valid position is 1, then 3, then 5. With `-n+2`, the positive positions are 2 and 1. This counts all element siblings, not just siblings matching the `li` part of the selector. In a mixed group of tags, `:nth-of-type()` is useful when I want to count only elements of the same type.

**Practice.** Change `2n` to `odd`, add a fifth list item, and predict which backgrounds change. Then remove the `content` declaration from the chapter rule and check what happens to the fleuron using DevTools.

## Lesson quiz review

- **Which two pseudo-elements are highlighted in the lesson?** `::before` and `::after`.
- **How do I distinguish pseudo-classes from pseudo-elements?** A single colon (`:`) for pseudo-classes; a double colon (`::`) for pseudo-elements in modern syntax.
- **What does `content` do?** It supplies generated content, such as text, symbols or an image. For `::before` and `::after`, an empty string is enough to generate a decorative box.
- **What does `:nth-child(2n)` select?** Even-numbered element children, starting with the second. `2n-1` selects odd-numbered positions.
- **Why is the old single-colon syntax still accepted?** Backward compatibility with existing websites for the original pseudo-elements.

[Course notes — Pseudoclasses and Pseudoelements](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/css/pseudoclasses-and-pseudoelements) · [MDN — Pseudo-elements](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/Pseudo-elements) · [MDN — :nth-child()](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/:nth-child)
