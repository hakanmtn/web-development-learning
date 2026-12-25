# 44 The DOM

Course time 07:33:42–07:48:48 · [Watch lesson](https://master.dev/courses/web-development-v3/the-dom/)

DOM stands for Document Object Model. The browser represents the document as a tree of nodes. In JavaScript, I can use `document` to find elements and change their content, classes, and styles.

## Select one element and change its style

`document.querySelector(".red-square")` returns the first element matching the class selector, or `null` when there is no match. The script runs after the square’s markup, so the element is available to select.

```html
<style>
  .red-square { background-color: crimson; width: 100px; height: 100px; }
</style>
<div class="red-square"></div>

<script>
  const square = document.querySelector(".red-square");
  square.style.backgroundColor = "limegreen";
  square.style.width = "300px";
</script>
```

The square turns green and grows to 300 pixels wide. `style` sets inline styles. With dot notation, `background-color` becomes `backgroundColor` and `margin-top` becomes `marginTop`.

## Look up a class by name

`document.getElementsByClassName("red-square")` takes a bare class name. It returns a live `HTMLCollection` that updates as the DOM changes. I can read its first element with `[0]`.

## Add and remove classes

`classList` exposes the element’s classes. `add()` and `remove()` take names without a leading dot. I can keep a theme’s styling rules in CSS and apply a class from JavaScript.

```js
// Continuing with square from the first example.
square.classList.add("featured");
square.classList.remove("featured");
```

## Add and remove nodes

`document.createElement()` creates an element. `append()` inserts it into the page, and `remove()` takes it out of the tree. In the DevTools console, `$0` refers to the most recently selected element in the Elements panel.

## Change multiple elements

`querySelectorAll()` returns matches in a static `NodeList`. The list does not gain new matches from later DOM changes. Here the selector limits the matches to `.js-target` elements inside `#demo`.

```html
<ul id="demo">
  <li class="js-target">One</li>
  <li>Two</li>
  <li class="js-target">Three</li>
</ul>

<script>
  const items = document.querySelectorAll("#demo .js-target");
  for (let i = 0; i < items.length; i++) {
    items[i].textContent = "Modified by JavaScript";
  }
</script>
```

The first and third entries change and the middle entry stays `Two`. The lesson uses `innerText`. This example uses `textContent` to set plain text. `innerHTML` parses its input as markup.

## Quiz review

- **What does DOM stand for, and what is it for?** Document Object Model. It represents the document as a tree that programs can read and modify.
- **How do I get the first match or all matches for a CSS selector?** `querySelector()` returns the first match or `null`. `querySelectorAll()` returns all matches in a static `NodeList`.
- **How do I write CSS property names on `style`?** With dot notation, use `backgroundColor` for `background-color` and `marginTop` for `margin-top`.
- **How do I change an element’s classes?** Use `classList.add("featured")` to add the class and `classList.remove("featured")` to remove it.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/the-dom/)
- [The DOM](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/putting-it-all-together/the-dom)
- [MDN querySelectorAll()](https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll)
- [MDN classList](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList)
