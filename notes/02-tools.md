# 02 Tools

Brian Holt introduces the tools used in the workshop and explains the roles of HTML, CSS, and JavaScript. [Course lesson](https://master.dev/courses/web-development-v3/tools/)

## Editor, browser, and reference material

- **VS Code** is where the instructor writes and edits code. Using the same editor makes it easier to follow the demonstrations.
- **Chrome or Firefox** opens the page. Browser DevTools let me inspect the rendered page and experiment with styles.
- **CodePen** is useful for short examples that combine HTML, CSS, and JavaScript.
- **MDN** is a reference for web platform features. For specific frameworks and libraries, their own documentation is my first reference. [MDN Web Docs](https://developer.mozilla.org/en-US/)

## What each language changes

- **HTML** describes the page's content and structure. An anchor with an `href` already gives the browser a link it can follow.
- **CSS** describes how the page looks and how its elements are laid out. One rule can apply the same style to several headings.
- **JavaScript** runs logic in the browser. It is useful when the page needs to react to an event, such as a click that changes what is displayed.

A page can use HTML and CSS for content and navigation. The course adds JavaScript after introducing structure and styles.

## A small experiment in the browser

VS Code is where my source files live. The browser interprets them and builds a representation of the page. DevTools lets me examine that representation. As a quick test I can write a local HTML file with a heading and a style rule, open it in the browser, then temporarily change the color in the Styles panel. The browser preview changes immediately; a change made only through DevTools normally disappears after reload.

```html
<h1>Support Tickets</h1>
<style>
  h1 { color: teal; }
</style>
```

A permanent style change belongs in the source file. CodePen is another useful place for short isolated examples, while my repo holds practice code that I want to keep.

## The role of JavaScript

A link with a destination already navigates to another page. When I need the ticket list to filter itself after a click or an input change, I need behavior that responds to those events. CSS can also respond to certain visual states, as I will see in lesson 16. The useful distinction for my projects is the element's meaning, the styling I assign to it, and the logic that reacts to an action. Separating these responsibilities helps me reuse styles on different pages.

**Practice.** Change the heading color once in DevTools and once in the saved file. After a reload, the saved value takes effect.

## Quiz review

- **HTML** stands for **HyperText Markup Language**. Hypertext connects documents through links. Markup labels content so the browser knows the role of each element.
- **The car analogy** compares HTML to the car's basic parts and structure. On a page, headings, paragraphs, and links provide that structure.
- **CSS** stands for **Cascading Style Sheets**. It controls presentation, including color, spacing, and layout.
- **JavaScript** adds programmable behavior. For example, a click handler can filter the rendered ticket list in the browser. A regular HTML link already has built-in navigation.
- **Browser support** makes JavaScript the standard scripting language for web pages. Browsers can also run compiled WebAssembly modules alongside JavaScript. [MDN WebAssembly overview](https://developer.mozilla.org/en-US/docs/WebAssembly)
