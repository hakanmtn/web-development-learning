# 03 Tags

HTML markup describes the structure and meaning of page content. The browser reads the markup and builds a document tree from it. [Video lesson](https://master.dev/courses/web-development-v3/tags/)

## Tags, elements, and attributes

```html
<h1>Support Tickets</h1>
<p>Open the <a href="index.php">ticket list</a>.</p>
```

- In the first line, `<h1>` and `</h1>` are the opening and closing tags. Together with the text they mark up, they make up the heading element.
- The `a` element is nested inside the paragraph. `href="index.php"` is an attribute on its opening tag. It gives the link its destination.
- `h1` marks the main heading, `h2` marks sections, and `p` marks paragraphs. Heading levels communicate the hierarchy of the content. CSS can change their appearance.

## Nesting order

In the paragraph above, the inner `a` element closes first, followed by the enclosing `p` element. Indentation can make that relationship easier to see.

## Void elements

An HTML element such as `input` or `img` has only a start tag and cannot enclose content. The trailing slash in `<input />` is optional in HTML. The element is void because of its type. [MDN: Void element](https://developer.mozilla.org/en-US/docs/Glossary/Void_element)

## Reading HTML as a tree

This is the first connection between nested HTML and the DOM. Every element has a relationship to surrounding elements. Here the section is the parent of the heading and paragraph; the anchor is a child of the paragraph. The opening tag starts an element, the closing tag ends it, and the href is information on the anchor's opening tag. Indentation shows the nesting to me when reading the source, while the tags determine the structure the browser constructs.

```html
<section>
  <h2>Open tickets</h2>
  <p>See the <a href="tickets.html">ticket list</a>.</p>
</section>
```

Expected result: a section heading and a paragraph with a link. The closing anchor tag belongs inside the paragraph before the paragraph closes. A browser may attempt to repair malformed HTML, so a page appearing on screen does not establish that the original markup is valid.

## Meaning and presentation

Heading levels form an outline of topics. A blog name fits h1, a blog-post section h2, and each post title h3. The browser's default heading sizes are convenient, but those sizes can be changed with CSS. Using a heading solely because of its default font size can produce a misleading outline for someone navigating with a screen reader. Void elements such as img, input, and br do not wrap other content.

**Practice.** Add a second paragraph and inspect the section's children. The heading and two paragraphs will be siblings.

## Quiz review

- **HTML** stands for **HyperText Markup Language**. It describes the meaning and structure of content.
- **Tags mark the boundaries of an element.** In `<p>Ready to learn.</p>`, `<p>` is the opening tag and `</p>` is the closing tag. A void element such as `input` only has an opening tag.
- **Heading levels run from `h1` through `h6`.** The level depends on how the topic fits into the page. A `p` element groups related sentences into a paragraph. CSS can change how either element looks.
- **Nested elements close from the inside out.** In `<p>Read the <strong>instructions</strong>.</p>`, the emphasis ends with `</strong>` and the paragraph ends with `</p>`.

## Course references

- [Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/tags)
- [Types of Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/types-of-tags)
