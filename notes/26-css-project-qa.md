# 26 CSS Project Q&A

Course time 04:35:16–04:40:09 · [Watch lesson](https://master.dev/courses/web-development-v3/css-project-q-a/)

In the last lesson of the CSS section, Brian revisits the HTML choices in Coffee Masters. The questions focus on how elements describe the purpose of the content and how an external stylesheet connects to the page.

## Marking up prose and groups

I use `<p>` for a paragraph of prose and `<div>` when I need a generic wrapper. The lesson uses a `<div class="item-quantity">` for short values like `1x`. My version uses `<span class="unit">` for the same value and a `<div class="name-group">` to group a label and its input. Class names help me read and style the markup.

## Linking an external stylesheet

I add `<link rel="stylesheet" href="style.css">` inside `<head>`. `rel` describes the resource as a stylesheet. In my project, `href="style.css"` points to the file in the same folder as `index.html`.

## Choosing an element for the brand bar

`<header>` groups introductory content for a page or section. `<nav>` marks a region for major navigation links. Screen reader users can jump directly to that region. Brian agrees that `<header>` better describes the Coffee Masters bar, which contains a logo and title. My version already groups the logo and `<h1>` in a `<header>`.

## Where HTML and CSS are used

Brian gives examples such as styling WordPress sites and designing directly in the browser with HTML and CSS. Frontend development also uses these skills to build and style page structure.

## Quiz review

- **What is the difference between `<nav>` and `<header>`?** `<nav>` groups navigation links. `<header>` groups introductory content. For a brand bar with just a logo and a page title, the quiz answer is `<header>`.
- **What are two uses for a `<div>`?** It can group multiple elements or hold a short value such as `1x` for styling. It is a generic element, so its use depends on the surrounding content.
- **How do I link an external stylesheet?** Put `<link rel="stylesheet" href="style.css">` in `<head>`. `href` points to the file.
- **Which roles can involve a lot of HTML and CSS?** WordPress site maintenance focused on styling, web design in the browser, and frontend work focused on page layout and appearance.
- **What matters when choosing elements for screen reader users?** Choose elements that reflect the purpose of the content. For example, `<main>` marks the main content, `<nav>` marks navigation links, and `<h1>` marks the main heading.
- **When is `<p>` the better fit?** Use `<p>` when the content forms a paragraph of prose, whether it contains one sentence or several related sentences.

## Sources

- [Course Q&A](https://master.dev/courses/web-development-v3/css-project-q-a/)
- [My Coffee Masters HTML](../coffee-masters/index.html)
