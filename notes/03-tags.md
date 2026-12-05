# 03 Tags

HTML markup describes the structure and meaning of page content. The browser reads the markup and builds a document tree from it. [Video lesson](https://master.dev/courses/web-development-v3/tags/)

## Tags, elements, and attributes

```html
<h1>Support Tickets</h1>
<p>Open the <a href="index.php">ticket list</a>.</p>
```

- In the first line, `<h1>` and `</h1>` are the opening and closing tags. Together with the text they mark up, they make up the heading element.
- The `a` element is nested inside the paragraph. `href="index.php"` is an attribute on its opening tag. It gives the link its destination.
- Use `h1` for the main heading, `h2` for sections, and `p` for paragraphs. Heading levels communicate the hierarchy of the content. CSS can change their appearance.

## Nest elements in the right order

In the paragraph above, close the inner `a` element first, then close the enclosing `p` element. Indentation can make that relationship easier to see.

## Void elements

An HTML element such as `input` or `img` has only a start tag and cannot enclose content. The trailing slash in `<input />` is optional in HTML. The element is void because of its type. [MDN: Void element](https://developer.mozilla.org/en-US/docs/Glossary/Void_element)

## Quiz review

- **HTML** stands for **HyperText Markup Language**. It describes the meaning and structure of content.
- **Tags mark the boundaries of an element.** In `<p>Ready to learn.</p>`, `<p>` is the opening tag and `</p>` is the closing tag. A void element such as `input` only has an opening tag.
- **Heading levels run from `h1` through `h6`.** Choose a level based on how the topic fits into the page. A `p` element groups related sentences into a paragraph. CSS can change how either element looks.
- **Close nested elements from the inside out.** In `<p>Read the <strong>instructions</strong>.</p>`, the emphasis ends with `</strong>` and the paragraph ends with `</p>`.

## Course references

- [Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/tags)
- [Types of Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/types-of-tags)
