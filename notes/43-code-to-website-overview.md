# 43 Code to Website Overview

Course time 07:25:48–07:33:41 · [Watch lesson](https://master.dev/courses/web-development-v3/code-to-website-overview/)

I create a web page in an editor and deploy the files to a hosting service. The visitor’s browser requests the page URL and processes the HTML it receives to build the page.

## Write and deploy the site

Save the HTML, CSS, and JavaScript files in an editor such as VS Code. Hosting examples from the lesson include GitHub Pages, Netlify, AWS, DigitalOcean, and Azure. Opening a document with `file:///` reads it directly from the local file system.

## How the browser processes HTML

For a successful page request, the server sends the HTML document. The browser uses `<!doctype html>` for standards mode, `<meta charset>` for encoding, the viewport tag for viewport settings, and `<title>` for the tab title. While parsing HTML, it builds the page structure and discovers linked resources.

## How CSS and JavaScript load

`<link>` points to a CSS file. A classic external `<script>` without `async` or `defer` pauses HTML parsing until the browser has loaded and executed the script. With `defer`, the browser can download the script while parsing HTML and run it after parsing is complete.

```html
<link rel="stylesheet" href="style.css">
<script src="experiments.js"></script>
```

## Inspect requests in the Network tab

Open the Network tab in DevTools and reload the page. I can inspect the recorded requests for the document, CSS, JavaScript, and any third-party resources, along with their status codes and timings. The browser can request some resources in parallel.

## Quiz review

- **How does code become a live web page?** Write and deploy the files. The browser then requests the HTML and linked resources.
- **What is the main document in a successful page response?** HTML. The browser discovers linked resources as it parses the document.
- **When does a classic external script pause HTML parsing?** Without `async` and `defer`, it pauses parsing until the script loads and runs.
- **What can I see in the Network tab?** The main document and resource requests, their status codes, and timings.
- **Which hosting services were mentioned?** GitHub Pages, Netlify, AWS, DigitalOcean, and Azure.
- **Where does a document opened with `file:///` come from?** The local computer’s file system.

## Sources

- [Course video](https://master.dev/courses/web-development-v3/code-to-website-overview/)
- [MDN script](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script)
- [Chrome DevTools Network](https://developer.chrome.com/docs/devtools/network/)
