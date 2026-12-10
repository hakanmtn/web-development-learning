# 09 Head & Meta Tags

Course time 01:40:27–01:55:40

## [Basic HTML document structure](https://master.dev/courses/web-development-v3/head-meta-tags/?t=113)

`index.html` is the conventional name for a static site's home page. A server configured to use it as the directory index can serve it when a visitor opens `/` or a directory URL such as `/support/`.

An HTML file starts with `<!DOCTYPE html>`. This modern HTML declaration tells the browser to render in standards mode. Without it, the browser may use quirks mode, which applies legacy layout behavior. The root `<html>` element wraps `<head>` and `<body>`. Its `lang` attribute declares the document language, which helps screen readers choose the pronunciation. [MDN — Doctype](https://developer.mozilla.org/en-US/docs/Glossary/Doctype)

## [What belongs in the head](https://master.dev/courses/web-development-v3/head-meta-tags/?t=283)

| Markup | What the browser does with it |
| --- | --- |
| `<head>` | Reads document metadata, such as the title and encoding. |
| `<meta charset="UTF-8">` | Decodes the file as UTF-8. The file must be saved in UTF-8, with the declaration early in the head, so characters such as `ş`, `ı`, and emoji are read correctly. |
| `<meta name="viewport" content="width=device-width, initial-scale=1">` | Sets the mobile layout viewport to the device width and sets the initial zoom to 1×. Responsive CSS can then adapt the layout to that width. |
| `<title>` | Sets the document title shown in the browser tab. Search engines can also use it when choosing a title for a result. |
| `<body>` | Holds the page content, including the visible `<h1>` and links. |

## [Support home page and a second file](https://master.dev/courses/web-development-v3/head-meta-tags/?t=768)

Example for `index.html`. The tab shows “Support Tickets” and the page heading says “Open tickets.”

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Support Tickets</title>
  </head>
  <body>
    <h1>Open tickets</h1>
    <a href="about.html">About this service</a>
  </body>
</html>
```

With `about.html` in the same folder, the browser resolves the link to that file. The second page has its own `<title>` and a return link with `href="index.html"`. The lesson also shows how to generate the starter markup in VS Code with the Emmet abbreviation `html:5`.

## The document head configures browser behavior

I can think of head as the document's metadata and configuration. The title appears in the browser tab, charset tells the browser how to decode bytes into characters, and the viewport declaration gives the page a sensible layout width on mobile devices. UTF-8 is particularly useful if I add Turkish text to my blog, with characters such as ğ, ü and ı. The language attribute describes the content language for accessibility and language-sensitive browser behavior.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hakan’s Blog | About</title>
</head>
<body>
  <h1>About Me</h1>
  <a href="index.html">Home</a>
</body>
</html>
```

The tab title and the visible h1 are distinct. The browser interprets the head declarations and renders the body content. The viewport is a starting point for responsive CSS; the CSS still needs to adapt the layout.

## Working with two local files

I can generate the initial structure in VS Code with Emmet's html:5 abbreviation in HTML mode. My index.html and about.html files can live together in the blog directory. When opening the homepage through a local HTTP server, the browser uses the directory index convention if the server supports it, then follows the relative links to the About page and back. Testing both directions helps me catch a mistaken file name or path.

**Practice.** Change the title and h1 independently, then reload. I can verify which text belongs to the tab and which is rendered in the page.

## Lesson quiz review

| Topic | What to remember |
| --- | --- |
| DOCTYPE | The modern declaration activates standards mode. |
| Document structure | `head` holds metadata and `body` holds page content. |
| UTF-8 | The charset declaration specifies how to decode characters. |
| Viewport | Sets the layout viewport width and initial zoom on mobile. |
| Title | Names the document in the browser tab and can inform search results. |
| Home page filename | `index.html` is the usual convention. |

[Course reference — Head and Meta Tags](https://btholt.github.io/complete-intro-to-web-dev-v3/lessons/html/head-and-meta-tags)
