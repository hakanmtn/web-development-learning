# 10 HTML Project

Course time 01:55:41–02:01:25

## [A personal blog with two pages](https://master.dev/courses/web-development-v3/html-project/?t=13)

My blog project uses the document structure from lesson 09 for both pages, combining headings, paragraphs, lists, and links.

| File | Project requirements |
| --- | --- |
| `index.html` | Blog name, short introduction, a link to `about.html`, and at least five posts. All five can live on this page. |
| `about.html` | Blog name, a few paragraphs about the author, a list of recent jobs, education, or accomplishments, and a return link to `index.html`. |

With both files in the same folder, the browser resolves `href="about.html"` and `href="index.html"` relative to the currently opened page. Each file has its own `<title>` for the tab and an `<h1>` for the visible page heading.

## [What each post needs](https://master.dev/courses/web-development-v3/html-project/?t=35)

Each post needs a title, an author, a publication date, and body text. The course treats images and multiple paragraphs as extras. An image in the same folder can be referenced by its filename in `src`. An informative image needs descriptive `alt` text. [Course reference — HTML Project](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/html-project)

An `<article>` groups one self-contained post. An `<h2>` fits beneath the blog's `<h1>`, and `<time datetime="…">` lets the date have both a human-readable label and a machine-readable value.

```html
<article>
  <h2>Making ticket statuses easier to read</h2>
  <p>By the support team · <time datetime="2026-12-05">5 December 2026</time></p>
  <p>We added a label to show which tickets are waiting for a reply.</p>
</article>
```

## [Placeholder text in VS Code](https://master.dev/courses/web-development-v3/html-project/?t=65)

In HTML files, Emmet's `lorem40` and `lorem10` generate 40 or 10 words. The abbreviation contains no space. I can accept the Emmet suggestion or enable `emmet.triggerExpansionOnTab` for direct expansion with Tab. [Emmet — Lorem Ipsum generator](https://docs.emmet.io/abbreviations/lorem-ipsum/) · [VS Code — Emmet](https://code.visualstudio.com/docs/languages/emmet)

## [Page source and Markdown](https://master.dev/courses/web-development-v3/html-project/?t=229)

**View Page Source** in the browser's context menu shows the HTML the browser received. **Inspect** shows the current DOM, which can include changes made after the page loaded.

Markdown is a lightweight markup syntax often used for posts and documentation. A tool such as Jekyll or Hugo can convert a line like `## Open tickets` into an HTML heading. This project is practice in writing HTML directly.

## Lesson quiz review

| Topic | What to remember |
| --- | --- |
| Blog pages | `index.html` shows the posts. `about.html` introduces the blog and its author. |
| Post requirements | Title, author, publication date, and body text. |
| Lorem Ipsum | `lorem40` expands to 40 words of placeholder text in an HTML file. |
| Read the original HTML | **View Page Source**. |
| Markdown | Lightweight markup that a tool can convert to HTML. |
